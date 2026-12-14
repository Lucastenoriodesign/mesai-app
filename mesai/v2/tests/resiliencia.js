// Regressão da auditoria de resiliência (mesai/qa-resiliencia.md). Servidor 100% simulado, dados fictícios.
const { chromium, devices } = require(process.env.PW || 'playwright');
const { relator, BASE, cors } = require('./_lib');
const r = relator('resiliencia');

(async () => {
  const b = await chromium.launch({ channel: process.env.CHANNEL || undefined });
  const ctx = await b.newContext({ ...devices['iPhone 13'], serviceWorkers: 'block' });
  const p = await ctx.newPage();
  const erros = []; p.on('pageerror', e => erros.push(e.message));
  let renovacoes = 0, comentarioFalha = true, comentarios = 0;
  await ctx.route(u => /supabase\.co/.test(u.hostname), async route => {
    const u = new URL(route.request().url()), m = route.request().method();
    if (m === 'OPTIONS') return route.fulfill({ status: 204, headers: cors });
    if (u.pathname === '/auth/v1/token') {
      renovacoes++; await new Promise(z => setTimeout(z, 300));
      return route.fulfill({ status: 200, headers: cors, body: JSON.stringify({ access_token: 'novo', refresh_token: 'rt2', expires_in: 3600, user: { id: 'u-teste', email: 'teste@exemplo.com' } }) });
    }
    if (u.pathname === '/rest/v1/comments' && m === 'POST') {
      comentarios++;
      if (comentarioFalha) return route.abort('internetdisconnected');
      return route.fulfill({ status: 201, headers: cors, body: '' });
    }
    if (u.pathname === '/rest/v1/profiles') return route.fulfill({ status: 200, headers: cors, body: JSON.stringify([{ display_name: 'Teste', points: 0, avatar_url: null }]) });
    if (u.pathname === '/rest/v1/places') return route.abort();
    return route.fulfill({ status: 200, headers: cors, body: '[]' });
  });
  // Sessão fictícia já vencida: várias chamadas ao abrir devem gerar UMA renovação e manter o login
  await p.addInitScript(() => {
    if (sessionStorage.getItem('t-init')) return; sessionStorage.setItem('t-init', '1');
    localStorage.setItem('mesai-onboarded', 'true'); localStorage.setItem('mesai-teste-sem-login', '1');
    localStorage.setItem('mesai-session', JSON.stringify({ access_token: 'velho', refresh_token: 'rt1', expires_at: Date.now() - 1000, user: { id: 'u-teste', email: 'teste@exemplo.com' } }));
  });
  await p.goto(BASE + '/');
  await p.waitForTimeout(2500);
  const sess = await p.evaluate(() => JSON.parse(localStorage.getItem('mesai-session') || 'null'));
  r(renovacoes === 1, 'sessão vencida: uma única renovação para todas as chamadas', 'renovações: ' + renovacoes);
  r(sess && sess.access_token === 'novo', 'sessão continua ativa depois da renovação');

  // Anti-spam não bloqueia nova tentativa depois de falha
  const libera = await p.evaluate(() => { spamOk('post', 'teste de rede'); spamUndo('post', 'teste de rede'); return JSON.parse(localStorage.getItem('mesai-rl-post') || '[]').length; });
  r(libera === 0, 'falha de envio desfaz o bloqueio de "já enviou isso"');

  // Rascunho do comentário sobrevive ao recarregar
  await p.evaluate(() => { const t = document.getElementById('postText'); t.value = 'rascunho fictício'; t.dispatchEvent(new Event('input', { bubbles: true })); });
  await p.reload(); await p.waitForTimeout(1500);
  const rasc = await p.evaluate(() => document.getElementById('postText').value);
  r(rasc === 'rascunho fictício', 'rascunho do comentário volta depois de recarregar', rasc);

  // Nenhum segredo em rascunho
  const segredos = await p.evaluate(() => Object.keys(sessionStorage).filter(k => k.indexOf('mesai-draft-') === 0 && /zap|mail|senha|pass/i.test(k)));
  r(segredos.length === 0, 'rascunhos não guardam contato, e-mail nem senha');

  r(erros.length === 0, 'sem erro de JavaScript', erros.join(' | '));
  await b.close();
  process.exit(r.falhas() ? 1 : 0);
})();
