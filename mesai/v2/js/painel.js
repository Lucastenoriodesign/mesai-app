// Painel do dono: lê admin_metrics (só funciona para a conta em `admins`).
(function () {
  var C = MESAI_CONFIG, main = document.getElementById('main'), dias = 7;
  var nomes = {}; (window.DATA || []).forEach(function (p) { nomes[p.id] = p.n; });
  var EV = { app_open: 'Aberturas do app', place_view: 'Lugares abertos', directions: 'Cliques em "Como chegar"', call: 'Cliques em ligar', save: 'Lugares salvos', search: 'Buscas com resultado', search_empty: 'Buscas sem resultado', category: 'Toques em categoria', bairro: 'Trocas de bairro', signup: 'Cadastros iniciados', trial_start: 'Testes grátis iniciados', social: 'Cliques em redes sociais', screen: 'Telas vistas' };
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return '&#' + c.charCodeAt(0) + ';'; }); }
  function sess() { try { return JSON.parse(sessionStorage.getItem('mesai-painel')); } catch (e) { return null; } }
  function n(v) { return v == null ? '—' : Number(v).toLocaleString('pt-BR'); }
  function barras(lista, max) { return lista.map(function (r) { var w = max ? Math.max(2, Math.round(r[1] / max * 100)) : 0; return '<li><span class="pn-l">' + esc(r[0]) + '</span><span class="pn-b"><i style="width:' + w + '%"></i></span><b>' + n(r[1]) + '</b></li>'; }).join(''); }
  function obj(o) { return Object.keys(o || {}).map(function (k) { return [k, o[k]]; }).sort(function (a, b) { return b[1] - a[1]; }); }
  function card(t, v, s) { return '<div class="pn-k"><span>' + t + '</span><b>' + v + '</b>' + (s ? '<small>' + s + '</small>' : '') + '</div>'; }
  function render(m) {
    var pd = m.por_dia || [], mx = Math.max.apply(null, pd.map(function (d) { return d.aparelhos; }).concat([1]));
    var lug = (m.lugares || []).map(function (l) { return '<tr><td>' + esc(nomes[l.id] || l.id) + '</td><td>' + n(l.views) + '</td><td>' + n(l.rota) + '</td><td>' + n(l.ligar) + '</td><td>' + n(l.salvos) + '</td></tr>'; }).join('');
    var bus = (m.buscas || []).map(function (b) { return '<tr><td>' + esc(b.termo) + '</td><td>' + n(b.n) + '</td><td>' + (b.vazias ? '<em>' + n(b.vazias) + ' sem resultado</em>' : '') + '</td></tr>'; }).join('');
    var ev = obj(m.por_evento).filter(function (r) { return r[0] !== 'screen'; }).map(function (r) { return [EV[r[0]] || r[0], r[1]]; });
    var cat = obj(m.categorias), tel = obj(m.telas), nps = m.nps || {};
    main.innerHTML =
      '<section class="pn-kpis">' +
        card('Pessoas no período', n(m.aparelhos), 'aparelhos diferentes') +
        card('Hoje', n(m.aparelhos_hoje), 'aparelhos') +
        card('Novos', n(m.novos), 'primeira vez no período') +
        card('Contas criadas', n(m.contas_novas), n(m.contas_total) + ' no total') +
        card('Voltam no dia seguinte', m.retorno_d1 == null ? '—' : m.retorno_d1 + '%', 'retenção D1') +
        card('Voltam após 7 dias', m.retorno_d7 == null ? '—' : m.retorno_d7 + '%', 'retenção D7') +
        card('NPS', nps.nps == null ? '—' : nps.nps, nps.n ? n(nps.n) + ' respostas · média ' + nps.media : 'sem respostas') +
        card('Ações registradas', n(m.eventos), '') +
      '</section>' +
      '<section class="pn-c"><h2>Pessoas por dia</h2>' + (pd.length ? '<div class="pn-col">' + pd.map(function (d) { var h = Math.max(3, Math.round(d.aparelhos / mx * 100)); return '<div title="' + d.dia + ': ' + d.aparelhos + ' pessoas, ' + d.eventos + ' ações"><i style="height:' + h + '%"></i><b>' + d.aparelhos + '</b><span>' + d.dia.slice(8) + '/' + d.dia.slice(5, 7) + '</span></div>'; }).join('') + '</div>' : '<p class="pn-msg">Ainda sem dados neste período.</p>') + '</section>' +
      '<section class="pn-c"><h2>Lugares mais procurados</h2>' + (lug ? '<div class="pn-tw"><table><thead><tr><th>Lugar</th><th>Abertos</th><th>Como chegar</th><th>Ligar</th><th>Salvos</th></tr></thead><tbody>' + lug + '</tbody></table></div>' : '<p class="pn-msg">Ainda sem dados.</p>') + '</section>' +
      '<div class="pn-2">' +
        '<section class="pn-c"><h2>O que as pessoas fazem</h2><ul class="pn-bars">' + (barras(ev, ev[0] && ev[0][1]) || '<p class="pn-msg">Ainda sem dados.</p>') + '</ul></section>' +
        '<section class="pn-c"><h2>Buscas</h2>' + (bus ? '<div class="pn-tw"><table><thead><tr><th>Termo</th><th>Vezes</th><th></th></tr></thead><tbody>' + bus + '</tbody></table></div>' : '<p class="pn-msg">Ainda sem buscas.</p>') + '</section>' +
        '<section class="pn-c"><h2>Categorias tocadas</h2><ul class="pn-bars">' + (barras(cat, cat[0] && cat[0][1]) || '<p class="pn-msg">Ainda sem dados.</p>') + '</ul></section>' +
        '<section class="pn-c"><h2>Telas mais vistas</h2><ul class="pn-bars">' + (barras(tel, tel[0] && tel[0][1]) || '<p class="pn-msg">Ainda sem dados.</p>') + '</ul></section>' +
      '</div>' +
      '<p class="pn-foot">Dados anônimos de uso: cada aparelho conta como uma pessoa. Não registramos nome, e-mail nem localização.</p>';
  }
  function carregar() {
    var s = sess();
    if (!s || !s.access_token) { login(); return; }
    main.innerHTML = '<p class="pn-msg">Carregando…</p>';
    fetch(C.supabaseUrl + '/rest/v1/rpc/admin_metrics', { method: 'POST', headers: { apikey: C.supabaseKey, Authorization: 'Bearer ' + s.access_token, 'Content-Type': 'application/json' }, body: JSON.stringify({ days: dias }) })
      .then(function (r) { return r.json().then(function (j) { if (!r.ok) throw new Error(r.status === 401 ? 'login' : (j && j.message) || 'erro'); return j; }); })
      .then(render, function (e) { main.innerHTML = '<p class="pn-msg">' + (e.message === 'login' ? (sessionStorage.removeItem('mesai-painel'), 'Sua sessão expirou. Recarregue a página e entre de novo.') : /permiss/.test(e.message) ? 'Esta conta não é a conta de dono do Mesaí.' : 'Não consegui carregar os dados agora. Tente de novo.') + '</p>'; });
  }
  function login(msg) {
    main.innerHTML = '<form class="pn-login" id="lf"><h1>Painel</h1><p>Acesso restrito.</p>' + (msg ? '<p class="pn-err">' + esc(msg) + '</p>' : '') + '<input type="email" name="e" placeholder="E-mail" autocomplete="username" required><input type="password" name="p" placeholder="Senha" autocomplete="current-password" required><button>Entrar</button></form>';
    document.getElementById('lf').onsubmit = function (ev) {
      ev.preventDefault(); var f = ev.target, b = f.querySelector('button'); b.disabled = true; b.textContent = 'Entrando…';
      fetch(C.supabaseUrl + '/auth/v1/token?grant_type=password', { method: 'POST', headers: { apikey: C.supabaseKey, 'Content-Type': 'application/json' }, body: JSON.stringify({ email: f.e.value.trim(), password: f.p.value }) })
        .then(function (r) { return r.json().then(function (j) { if (!r.ok || !j.access_token) throw 0; sessionStorage.setItem('mesai-painel', JSON.stringify({ access_token: j.access_token })); carregar(); }); })
        .catch(function () { login('E-mail ou senha incorretos.'); });
    };
  }
  document.getElementById('per').addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return; dias = +b.dataset.d;
    [].forEach.call(this.children, function (x) { x.classList.toggle('on', x === b); }); carregar();
  });
  carregar();
})();
