// Regressão da auditoria Android 1.2: teste grátis só com aceite, horário após meia-noite,
// link por lugar, "Surpreenda-me" sem resultado e região de Antares/Tabuleiro.
// Uso: (na pasta mesai/v2) python3 -m http.server 8124 &  depois  BASE=http://localhost:8124 NODE_PATH=$(npm root -g) node tests/auditoria-1-2.js
const { chromium, devices } = require(process.env.PW || 'playwright');
const BASE = process.env.BASE || 'http://localhost:8124';
(async () => {
  const b = await chromium.launch({ channel: process.env.CHANNEL || undefined });
  const ctx = await b.newContext({ ...devices['iPhone 13'], serviceWorkers: 'block' });
  await ctx.route(u => /supabase\.co/.test(u.hostname), r => r.abort());
  const p = await ctx.newPage();
  const err = []; p.on('pageerror', x => err.push('erro de página: ' + x.message));
  const ok = (c, m) => { if (!c) err.push('FALHA: ' + m); else console.log('  OK    ', m); };

  // A1: abrir e recusar a oferta não começa o teste
  await p.goto(BASE + '/'); await p.waitForTimeout(1200);
  await p.evaluate(() => onbClose());
  let r = await p.evaluate(() => ({ s: localStorage.getItem('mesai-trial-ok'), d: trialLeft() }));
  ok(r.s === null && r.d === 0, 'recusar a oferta não inicia os 7 dias');
  await p.evaluate(() => { trialBegin(); });
  r = await p.evaluate(() => ({ d: trialLeft(), t: trialEndText() }));
  ok(r.d === 7, 'aceitar libera 7 dias');
  r = await p.evaluate(() => { trialStart = Date.now() - 7 * 86400000 + 1000; const a = trialLeft(); trialStart = Date.now() - 7 * 86400000; return [a, trialLeft()]; });
  ok(r[0] === 1 && r[1] === 0, 'expira exatamente em 168 h');
  const txt = await p.content();
  ok(!/Dia 8|cancele antes|Cancele quando quiser\.<\/p><\/div><div class="of3-pane/i.test(txt), 'oferta sem promessa de cobrança automática');

  // A4: turno que passa da meia-noite (relógio de Maceió simulado)
  r = await p.evaluate(() => {
    const D = Date; const at = iso => { window.Date = class extends D { constructor(...a) { return a.length ? new D(...a) : new D(iso); } static now() { return new D(iso).getTime(); } }; };
    const p1 = { h: [{ d: [0], a: '18:00', f: '00:30' }] }; // domingo 18h–00h30
    const out = [];
    at('2026-12-14T00:15:00-03:00'); out.push(openNow(p1)); // segunda 00h15 → aberto pelo turno de domingo
    at('2026-12-15T00:15:00-03:00'); out.push(openNow(p1)); // terça 00h15 → fechado
    at('2026-12-13T20:59:00-03:00'); out.push(today());
    window.Date = D; return out;
  });
  ok(r[0] === true, 'aberto na madrugada pelo turno do dia anterior');
  ok(r[1] === false, 'fechado na madrugada sem turno na véspera');
  ok(r[2] === '2026-12-13', 'dia do check-in segue o fuso de Maceió');

  // B1: compartilhar manda o link da ficha
  r = await p.evaluate(async () => { let u = null; NATIVE.share = o => { u = o.url; return Promise.resolve(); }; const bt = document.createElement('button'); bt.dataset.share = 'mcz-cu-012'; document.body.appendChild(bt); bt.click(); await new Promise(z => setTimeout(z, 50)); return u; });
  ok(/\?lugar=mcz-cu-012$/.test(r || ''), 'link compartilhado aponta para a ficha (' + r + ')');
  const p2 = await ctx.newPage(); await p2.goto(BASE + '/?lugar=mcz-cu-012'); await p2.waitForTimeout(1500);
  ok(await p2.evaluate(() => /Eduburger/.test(document.body.innerText)), 'link abre a ficha do lugar');

  // A4: Surpreenda-me sem candidatos não abre lugar qualquer
  r = await p.evaluate(() => { closeOverlays(); S.q = 'zzzz-nada'; const bt = document.createElement('button'); bt.dataset.surprise = ''; document.body.appendChild(bt); let aberto = false; const o = openDetail; openDetail = () => { aberto = true; }; bt.click(); openDetail = o; S.q = ''; return aberto; });
  ok(r === false, 'Surpreenda-me sem resultado não abre lugar aleatório');

  // A4: região
  r = await p.evaluate(() => [region({ r: 'Antares' }), region({ r: 'Tabuleiro do Martins' })]);
  ok(r[0] === 'Antares e Tabuleiro' && r[1] === 'Antares e Tabuleiro', 'Antares e Tabuleiro não viram Cidade Universitária');

  await b.close();
  if (err.length) { console.log(err.join('\n')); process.exit(1); }
  console.log('auditoria-1-2: tudo certo');
})();
