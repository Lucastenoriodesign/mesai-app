// Testa as ofertas das lojas (destaque patrocinado e cupom) e a tela do painel, com servidor SIMULADO.
// Uso: (na pasta mesai/v2) python3 -m http.server 8127 &  depois  BASE=http://localhost:8127 NODE_PATH=$(npm root -g) node tests/ofertas.js
const { chromium, devices } = require(process.env.PW || 'playwright');
const BASE = process.env.BASE || 'http://localhost:8127', FOTOS = process.env.FOTOS;
const cors = { 'access-control-allow-origin': '*', 'access-control-allow-headers': '*', 'access-control-allow-methods': '*', 'content-type': 'application/json' };
const err = [], ok = (c, m) => { if (!c) err.push('FALHA: ' + m); };
const AGORA = new Date('2026-12-23T22:00:00Z'); // quarta, 19h em Maceió
async function app(b, tema, logado) {
  const c = await b.newContext({ ...devices['Pixel 5'], viewport: { width: 360, height: 780 }, serviceWorkers: 'block' });
  const p = await c.newPage(); p.setDefaultTimeout(8000); await p.clock.setFixedTime(AGORA);
  p.on('pageerror', x => err.push('erro de página (' + tema + '): ' + x.message));
  const s = { r: { ligado: false, ofertas: [] }, meu: null, falha: null, n: {} };
  await p.addInitScript(([tema, logado]) => {
    const g = (k, v) => localStorage.setItem(k, v);
    if (sessionStorage.getItem('t')) return; sessionStorage.setItem('t', '1');
    g('mesai-onboarded', 'true'); g('mesai-loc', 'later'); g('mesai-loc-later', String(Date.now())); g('mesai-theme', JSON.stringify(tema));
    if (logado) g('mesai-session', JSON.stringify({ access_token: 'tok', refresh_token: 'r', expires_at: Date.now() + 9e6, user: { id: 'u-ana', email: 'ana@exemplo.invalid' } }));
  }, [tema, logado]);
  await p.route(u => /supabase\.co/.test(u.hostname), r => {
    if (r.request().method() === 'OPTIONS') return r.fulfill({ status: 204, headers: cors });
    const u = new URL(r.request().url()).pathname, nome = u.split('/').pop(); s.n[nome] = (s.n[nome] || 0) + 1;
    const J = (o, st = 200) => r.fulfill({ status: st, headers: cors, body: JSON.stringify(o) });
    if (nome === 'ofertas_ativas') return J({ ...s.r, ofertas: s.r.ofertas.map((o, i) => i ? o : { ...o, meu: logado ? s.meu : null }) });
    if (nome === 'cupom_pegar') { if (s.falha === 'rede') return r.abort(); if (s.falha) return J({ message: s.falha }, 400); s.meu = s.meu || { codigo: 'MESA 4821', usado_em: null }; return J(s.meu); }
    if (nome === 'cupom_usar') { const ja = !!s.meu.usado_em; s.meu = { codigo: 'MESA 4821', usado_em: s.meu.usado_em || AGORA.toISOString() }; return J({ ...s.meu, ja_usado: ja }); }
    J([]);
  });
  await p.goto(BASE + '/'); await p.waitForTimeout(1800);
  await p.evaluate(() => { const x = document.getElementById('wlX'); if (x) x.click(); });
  await p.evaluate(t => document.documentElement.dataset.theme = t, tema); await p.waitForTimeout(400);
  const foto = n => FOTOS ? p.screenshot({ path: `${FOTOS}/of-${tema}-${n}.png` }) : null;
  const corta = onde => p.evaluate(() => [...document.querySelectorAll('.oft-h :is(b,small,i),.oft-strip :is(span,em),.oft-d :is(b,small,span),.oft-cp :is(b,span,strong,small),.oft-s span,.oft-r')].filter(x => { const r = x.getBoundingClientRect(), q = x.closest('.oft-tk,.oft-strip,.oft-cp,#infoBody').getBoundingClientRect(); return r.width && (r.right > q.right + 1 || r.bottom > q.bottom + 1 || x.scrollWidth > x.clientWidth + 1 && getComputedStyle(x).display !== 'inline'); }).map(x => (x.className || x.tagName) + ' "' + x.innerText.slice(0, 20) + '"')).then(l => ok(!l.length, onde + ': texto cortado em ' + l.join(', ')));
  const pizza = () => p.evaluate(() => { resetSearch(); S.cat = 'Pizzarias'; renderSearch(); go('buscar'); window.scrollTo(0, 0); });
  return { p, s, foto, corta, pizza, c };
}
async function fluxo(b, tema) {
  const { p, s, foto, corta, pizza, c } = await app(b, tema, true);
  // 1. Chave desligada: nada muda em nenhuma tela
  await pizza(); const ids = await p.evaluate(() => [...document.querySelectorAll('#list .cw [data-open]')].map(x => x.dataset.open));
  const lugar = await p.evaluate(l => l.filter(i => openNow(byId(i)) === true).pop(), ids);
  ok(lugar && lugar !== ids[0], 'preciso de uma pizzaria aberta que não seja a primeira da lista');
  await p.evaluate(i => openDetail(i), lugar); await p.waitForTimeout(300);
  ok(await p.evaluate(() => !document.querySelector('[class*="oft-"]') && !/Patrocinado/.test(document.body.innerText)), 'com a chave desligada nada pode aparecer');
  ok(s.n.ofertas_ativas === 1, 'deveria consultar as ofertas uma vez só');
  await p.evaluate(() => { closeOverlays(); go('inicio'); });
  // 2. Ligada
  const base = { id: '11111111-1111-4111-8111-111111111111', lugar, destaque: true, titulo: 'Sobremesa grátis', condicao: 'na compra de 1 pizza grande', fim: '2026-12-23', dias: [3, 4], ate: '22:00', acabou: false, meu: null };
  s.r = { ligado: true, ofertas: [base] };
  await p.evaluate(() => OFERTAS.busca()); await p.waitForTimeout(300);
  ok(await p.locator('.oft-h').count() === 1, 'o cupom deveria aparecer no Início');
  await p.evaluate(() => { const x = document.querySelector('.oft-sec'); scrollTo(0, x.getBoundingClientRect().top + scrollY - 250); }); await p.waitForTimeout(300); await foto(0); await corta('início');
  await p.click('[data-oftinfo]'); ok(await p.evaluate(() => /paga para aparecer/.test(document.getElementById('infoBody').innerText)), 'a etiqueta deveria explicar o que é'); await p.click('[data-oftx]');
  await pizza(); await p.waitForTimeout(300); await foto(1); await corta('busca');
  const lst = await p.evaluate(() => [...document.querySelectorAll('#list .cw .place')].map(x => x.dataset.open));
  ok(lst[0] === lugar && lst.length === ids.length && new Set(lst).size === lst.length, 'o destaque deveria ser o primeiro, sem repetir nem sumir lugar');
  ok(await p.locator('#list .oft-tag').count() === 1, 'só um patrocinado por lista, com etiqueta');
  await p.evaluate(() => { S.q = 'pizza'; renderSearch(); }); ok(await p.locator('#list .oft-card').count() === 0, 'busca por texto não leva destaque');
  await pizza(); await p.click('#list .oft-card .place'); await p.waitForTimeout(700); await foto(2); await corta('página do lugar');
  // 3. Sem internet, esgotado, pegar, confirmar, usar
  s.falha = 'rede'; await p.click('.oft-d'); await p.waitForTimeout(400);
  ok(await p.evaluate(() => !document.getElementById('infoOverlay').classList.contains('open') && /internet/.test(document.getElementById('toast').innerText)), 'sem internet deveria avisar e fechar a folha');
  s.falha = null; await p.click('.oft-d'); await p.waitForTimeout(400); await foto(3); await corta('cupom');
  ok(await p.evaluate(() => /MESA 4821/.test(document.getElementById('infoBody').innerText) && /quarta, quinta/.test(document.getElementById('infoBody').innerText)), 'o cupom deveria mostrar código e dias');
  await p.click('#infoOverlay .close'); await p.waitForTimeout(200);
  ok(await p.evaluate(() => document.getElementById('detailOverlay').classList.contains('open') && !document.getElementById('infoOverlay').classList.contains('open')), 'fechar o cupom deveria voltar para o lugar');
  await p.click('.oft-d'); await p.click('[data-oftc]'); await foto(4); await p.click('[data-oftn]'); ok(!s.n.cupom_usar, '"Ainda não" não pode gastar o cupom');
  await p.click('[data-oftc]'); await p.click('[data-oftusa]'); await p.waitForTimeout(400); await foto(5); await corta('cupom usado');
  ok(s.n.cupom_usar === 1 && await p.evaluate(() => /Cupom usado/.test(document.getElementById('infoHead').innerText) && /19:00/.test(document.getElementById('infoBody').innerText) && !document.querySelector('[data-oftc],[data-oftusa]')), 'depois de usar, mostra a hora e não deixa usar de novo');
  await p.click('[data-oftx]'); ok(await p.evaluate(() => /Usado/.test(document.querySelector('.oft-d').innerText)), 'a página do lugar deveria mostrar Usado');
  await p.evaluate(() => { closeOverlays(); go('inicio'); renderSections(); }); ok(await p.locator('.oft-h').count() === 0, 'cupom usado sai do Início');
  // 4. Acabou, fechado, fora da hora e chave desligada de novo
  s.meu = null; s.r.ofertas = [{ ...base, acabou: true }]; await p.evaluate(() => OFERTAS.busca()); await p.waitForTimeout(200); ok(await p.locator('.oft-h').count() === 0, 'cupom esgotado não aparece');
  s.r.ofertas = [{ ...base, ate: '18:00' }]; await p.evaluate(() => OFERTAS.busca()); await pizza(); await p.waitForTimeout(200); ok(await p.locator('.oft-card,.oft-h').count() === 0, 'fora do horário não aparece');
  s.r.ofertas = [base]; await p.evaluate(() => OFERTAS.busca()); await p.waitForTimeout(200); await p.evaluate(i => { byId(i).h = [{ d: [0], a: '10:00', f: '11:00' }]; renderSearch(); }, lugar); ok(await p.locator('.oft-card').count() === 0, 'lugar fechado não ganha destaque');
  s.r = { ligado: false, ofertas: [] }; await p.evaluate(() => OFERTAS.busca()); await p.waitForTimeout(200); ok(await p.evaluate(() => !document.querySelector('.oft-card,.oft-h,.oft-strip')), 'desligar deveria limpar as telas');
  await c.close();
}
async function visitante(b) {
  const { p, s, c } = await app(b, 'light', false); await p.evaluate(() => localStorage.removeItem('mesai-teste-sem-login'));
  const lugar = await p.evaluate(() => pubPlaces().filter(x => openNow(x) === true)[0].id);
  s.r = { ligado: true, ofertas: [{ id: '22222222-2222-4222-8222-222222222222', lugar, destaque: false, titulo: 'Café grátis', condicao: 'no pão na chapa', fim: '2026-12-30', dias: null, ate: null, acabou: false }] };
  await p.evaluate(() => OFERTAS.busca()); await p.waitForTimeout(300); await p.click('.oft-h'); await p.waitForTimeout(500);
  ok(!s.n.cupom_pegar && await p.evaluate(() => /cupom/i.test(document.body.innerText) && !!document.getElementById('wlX')), 'visitante deveria ver o convite para criar conta, sem gastar cupom');
  await c.close();
}
async function painel(b, tema, w) {
  const c = await b.newContext({ viewport: { width: w, height: 900 }, colorScheme: tema }), p = await c.newPage(); p.setDefaultTimeout(8000);
  p.on('pageerror', x => err.push('erro no painel: ' + x.message)); const req = []; let on = false, L = [];
  await p.addInitScript(t => { sessionStorage.setItem('mesai-painel', JSON.stringify({ access_token: 'x' })); localStorage.setItem('mesai-painel-tema', t); }, tema);
  await p.route(u => /supabase\.co/.test(u.hostname), r => {
    if (r.request().method() === 'OPTIONS') return r.fulfill({ status: 204, headers: cors });
    const J = o => r.fulfill({ status: 200, headers: cors, body: JSON.stringify(o) });
    if (!/painel_ofertas/.test(r.request().url())) return J({ por_dia: [], lugares: [], buscas: [] });
    const q = r.request().postDataJSON().p; req.push(q);
    if (q.acao === 'chave') on = q.ligado; if (q.acao === 'ativa') L[0].ativa = q.ativa;
    if (q.acao === 'salvar') L = [{ ...q, id: 'a1', nome: 'Loja <b>Teste</b>', ativa: false, dias: q.dias.length === 7 ? null : q.dias, viram: 1240, abriram: 96, contato: 31, pegaram: 18, usaram: 7 }];
    J({ ligado: on, ofertas: L.map(o => ({ ...o, no_ar: on && o.ativa })) });
  });
  await p.goto(BASE + '/painel.html'); await p.waitForTimeout(600);
  await p.evaluate(() => document.querySelector('nav [data-page="ofertas"]').click()); await p.waitForSelector('#offerForm');
  ok(await p.evaluate(() => /desligadas/.test(document.querySelector('.of-key').innerText)), 'painel deveria abrir com as ofertas desligadas');
  ok(!(await p.isVisible('#offerCancel')), 'Cancelar edição só aparece ao editar');
  await p.selectOption('[name=lugar]', { index: 1 }); await p.fill('[name=autorizado_por]', 'Ana, gerente'); await p.fill('[name=titulo]', 'Sobremesa grátis'); await p.fill('[name=fim]', '2099-01-30');
  await p.click('#offerForm [type=submit]'); ok(!req.some(q => q.acao === 'salvar'), 'sem condição não deveria salvar');
  await p.fill('[name=condicao]', 'na compra de 1 pizza grande'); await p.uncheck('[name=dias][value="0"]'); await p.click('#offerForm [type=submit]'); await p.waitForSelector('.of-row');
  const sv = req.find(q => q.acao === 'salvar'); ok(sv && sv.dias.length === 6 && sv.destaque === true && sv.lugar, 'salvar mandou os dados errados');
  ok(await p.evaluate(() => /Pausada/.test(document.querySelector('.of-st').innerText) && !document.querySelector('.of-row strong b')), 'oferta nova nasce pausada e o nome é tratado como texto');
  await p.click('[data-of=ativa]'); await p.waitForTimeout(200); ok(await p.evaluate(() => /chave desligada/.test(document.querySelector('.of-st').innerText)), 'ativa com a chave desligada deveria avisar');
  p.once('dialog', d => d.dismiss()); await p.click('#offerKey'); ok(!req.some(q => q.acao === 'chave'), 'cancelar o aviso não pode ligar');
  if (FOTOS) await p.screenshot({ path: `${FOTOS}/of-painel-${tema}.png`, fullPage: true });
  p.once('dialog', d => d.accept()); await p.click('#offerKey'); await p.waitForTimeout(200); ok(on && await p.evaluate(() => /No ar agora/.test(document.querySelector('.of-st').innerText)), 'confirmar deveria ligar');
  await p.click('[data-of=editar]'); ok(await p.inputValue('[name=titulo]') === 'Sobremesa grátis' && !(await p.isChecked('[name=dias][value="0"]')), 'editar deveria trazer os dados');
  ok(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), 'painel com rolagem lateral em ' + w);
  await c.close();
}
(async () => {
  const b = await chromium.launch({ channel: process.env.CHANNEL || undefined });
  await Promise.all([fluxo(b, 'light'), fluxo(b, 'dark'), visitante(b), painel(b, 'light', 1280), painel(b, 'dark', 390)].map(x => x.catch(e => err.push('FALHA: ' + String(e.message).slice(0, 300)))));
  await b.close(); console.log(err.length ? err.join('\n') : 'OK: ofertas, cupom e painel'); process.exit(err.length ? 1 : 0);
})();
