// Denunciar e bloquear: botões no post de outra pessoa, folha de motivos, bloqueio com filtro e desbloqueio.
// Uso: PW=... CHANNEL=chrome BASE=http://localhost:8127 node tests/denunciar-bloquear.js
const { abrir, relator, BASE } = require('./_lib');

(async () => {
  const ok = relator('denunciar e bloquear');
  const { browser, page, erros } = await abrir({ largura: 390 });
  await page.goto(BASE + '/#/comunidade');
  await page.waitForTimeout(800);
  // Simula conta logada e servidor ligado, sem rede: stubs registram as chamadas.
  await page.evaluate(() => {
    window.__calls = [];
    S2.on = true;
    API.user = () => ({ id: 'eu', email: 'eu@teste.com' });
    API.report = (id, motivo) => { __calls.push(['report', id, motivo]); return Promise.resolve(); };
    API.block = uid => { __calls.push(['block', uid]); return Promise.resolve(); };
    API.unblock = uid => { __calls.push(['unblock', uid]); return Promise.resolve(); };
    S2.blocked = {};
    S2.feed = [
      { id: 'c1', sv: true, text: 'Comentário de outra pessoa', kind: 'Dica', place: null, status: 'aprovado', t: Date.now(), mine: false, who: 'Membro', uid: 'outro' },
      { id: 'c2', sv: true, text: 'Meu comentário', kind: 'Dica', place: null, status: 'aprovado', t: Date.now(), mine: true, who: 'Membro', uid: 'eu' }
    ];
    syncComments = () => { S2.feed = S2.feed.filter(c => !S2.blocked[c.uid]); renderFeed(); return Promise.resolve(); };
    renderFeed();
  });
  const posts = await page.$$('#feed .cm-post');
  ok(posts.length === 2, 'feed mostra os 2 posts');
  ok(await page.$('#feed [data-report="c1"]') && await page.$('#feed [data-block="outro"]'), 'post de outra pessoa tem Denunciar e Bloquear');
  ok(!(await page.$('#feed [data-report="c2"]')) && !(await page.$('#feed [data-block="eu"]')), 'meu post não tem Denunciar nem Bloquear');

  await page.click('#feed [data-report="c1"]');
  await page.waitForTimeout(300);
  const motivos = await page.$$('#infoBody [data-rep]');
  ok(motivos.length === 4, 'folha de denúncia tem 4 motivos', motivos.length);
  await page.click('#infoBody [data-rep="spam"]');
  await page.waitForTimeout(300);
  const calls = await page.evaluate(() => __calls);
  ok(calls.some(c => c[0] === 'report' && c[1] === 'c1' && c[2] === 'spam'), 'denúncia enviada com o comentário e o motivo certos', JSON.stringify(calls));

  await page.click('#feed [data-block="outro"]');
  await page.waitForTimeout(300);
  ok(!!(await page.$('#infoBody [data-doblock]')), 'folha de bloqueio abre com botão Bloquear');
  await page.click('#infoBody [data-doblock]');
  await page.waitForTimeout(400);
  const c2 = await page.evaluate(() => __calls);
  ok(c2.some(c => c[0] === 'block' && c[1] === 'outro'), 'bloqueio chamado para o autor certo', JSON.stringify(c2));

  await page.evaluate(() => { S2.blocked = { outro: 1 }; openSheet('blocked'); });
  await page.waitForTimeout(200);
  ok(!!(await page.$('#infoBody [data-unblock="outro"]')), 'lista de bloqueados mostra Desbloquear');
  ok(erros.length === 0, 'sem erro de JavaScript', erros.join(' | '));
  await browser.close();
  process.exit(ok.falhas() ? 1 : 0);
})();
