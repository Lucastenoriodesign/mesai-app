// Tela de entrada (decisão do Lucas em 14/12/2026): aparece depois da abertura para quem não tem conta,
// com X para fechar. Ao abrir um lugar, salvar, comentar ou fazer check-in sem conta, ela volta (pedirConta).
// Caminho principal: código de 6 dígitos no e-mail.
(function () {
  function $(id) { return document.getElementById(id); }
  function escH(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  var EMAIL = '', timer = null, DEPOIS = null, MOTIVO = '';
  var MAIL = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>';
  var GOOGLE = '<svg viewBox="0 0 24 24" width="20" height="20"><path fill="#4285F4" d="M22.6 12.2c0-.8-.1-1.4-.2-2H12v3.9h6c-.1 1-.8 2.5-2.3 3.5v2.8h3.7c2.1-2 3.2-4.9 3.2-8.2z"/><path fill="#34A853" d="M12 23c3 0 5.6-1 7.4-2.7l-3.7-2.8c-1 .7-2.3 1.1-3.7 1.1-2.9 0-5.3-1.9-6.2-4.5H2v2.9C3.8 20.5 7.6 23 12 23z"/><path fill="#FBBC05" d="M5.8 14.1c-.2-.7-.4-1.4-.4-2.1s.1-1.4.4-2.1V7H2C1.3 8.5.9 10.2.9 12s.4 3.5 1.1 5l3.8-2.9z"/><path fill="#EA4335" d="M12 5.4c1.6 0 3.1.6 4.2 1.7l3.2-3.2C17.6 2.1 15 1 12 1 7.6 1 3.8 3.5 2 7l3.8 2.9C6.7 7.3 9.1 5.4 12 5.4z"/></svg>';
  function logged() { try { return !!(window.API && API.user() && API.user().id); } catch (e) { return false; } }
  function foot() { return '<p class="wl-legal">Ao continuar, você confirma ter 13 anos ou mais e aceita os <a href="termos.html" target="_blank" rel="noopener">Termos de uso</a> e a <a href="privacidade.html" target="_blank" rel="noopener">Política de privacidade</a>.</p>'; }

  function shell(inner, sheet) {
    var s = $('wlScreen');
    if (!s) { s = document.createElement('div'); s.id = 'wlScreen'; s.className = 'wl'; s.setAttribute('role', 'dialog'); s.setAttribute('aria-label', 'Entrar no Mesaí'); document.body.appendChild(s); }
    s.classList.toggle('wl-sheet-on', !!sheet);
    s.innerHTML = '<img class="wl-bg" src="assets/boas-vindas.jpg" alt="" draggable="false"><div class="wl-shade"></div>' + inner;
    document.documentElement.classList.add('wl-lock');
    return s;
  }
  function start() {
    var PHONE = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="7" y="2" width="10" height="20" rx="2"/><path d="M11 18h2"/></svg>';
    shell('<div class="wl-top"><img class="wl-logo" src="assets/mesai-logo-branco.png" alt="Mesaí"></div>' +
      '<button type="button" class="wl-x" id="wlX" aria-label="Fechar">×</button>' +
      '<div class="wl-card wl-main"><span class="wl-grip"></span>' +
      '<h2>' + (MOTIVO ? escH(MOTIVO) : 'Boas-vindas ao Mesaí') + '</h2>' +
      '<p>' + (MOTIVO ? 'Leva menos de um minuto e é grátis.' : 'Onde comer bem, sentado à mesa. Crie sua conta em segundos.') + '</p>' +
      '<form id="wlFormEmail" novalidate><label class="wl-field">' + MAIL + '<input id="wlMail" type="email" inputmode="email" autocomplete="email" placeholder="seu@email.com" value="' + escH(EMAIL) + '"></label>' +
      '<p class="wl-msg" id="wlMsg" role="alert"></p><button class="wl-btn wl-red" id="wlSend" type="submit">Cadastrar com e-mail</button></form>' +
      '<div class="wl-or"><span>ou continue com</span></div>' +
      '<div class="wl-duo"><button type="button" class="wl-btn wl-soft" id="wlGoogle">' + GOOGLE + 'Google</button><button type="button" class="wl-btn wl-soft" id="wlPhone">' + PHONE + 'Número</button></div>' +
      '<p class="wl-login">Já tem conta? <button type="button" class="wl-link" id="wlPass">Fazer login</button></p>' +
      '<button type="button" class="wl-guest" id="wlGuest">Explorar sem conta →</button>' + foot() + '</div>', true);
  }
  function emailStep(msg) {
    shell('<div class="wl-card"><button type="button" class="wl-back" id="wlBack" aria-label="Voltar">‹</button><h2>Qual é o seu e-mail?</h2><p>Enviamos um código de 6 dígitos para você entrar. Se ainda não tem conta, ela é criada na hora.</p>' +
      '<form id="wlFormEmail" novalidate><input class="wl-in" id="wlMail" type="email" inputmode="email" autocomplete="email" placeholder="seu@email.com" value="' + escH(EMAIL) + '" required>' +
      '<p class="wl-msg" id="wlMsg" role="alert">' + escH(msg || '') + '</p><button class="wl-btn wl-red" id="wlSend" type="submit">Enviar código</button></form>' + foot() + '</div>', true);
    setTimeout(function () { var i = $('wlMail'); i && i.focus(); }, 350);
  }
  function codeStep() {
    var boxes = ''; for (var i = 0; i < 6; i++) boxes += '<input class="wl-d" inputmode="numeric" autocomplete="' + (i ? 'off' : 'one-time-code') + '" maxlength="' + (i ? 1 : 6) + '" aria-label="Dígito ' + (i + 1) + '">';
    shell('<div class="wl-card"><button type="button" class="wl-back" id="wlBack2" aria-label="Voltar">‹</button><h2>Digite o código</h2><p>Enviamos um código de 6 dígitos para <b>' + escH(EMAIL) + '</b>. Não chegou? Olhe o spam.</p>' +
      '<div class="wl-ds">' + boxes + '</div><p class="wl-msg" id="wlMsg" role="alert"></p>' +
      '<div class="wl-row"><button type="button" class="wl-link" id="wlResend" disabled>Reenviar em 0:60</button><button type="button" class="wl-link" id="wlOther">Usar outro e-mail</button></div></div>', true);
    var ds = [].slice.call(document.querySelectorAll('.wl-d'));
    ds.forEach(function (d, i) {
      d.addEventListener('input', function () {
        var v = d.value.replace(/\D/g, '');
        if (v.length > 1) { v.split('').slice(0, 6).forEach(function (c, k) { if (ds[k]) ds[k].value = c; }); d.value = v.charAt(0); ds[Math.min(5, v.length - 1)].focus(); }
        else { d.value = v; if (v && ds[i + 1]) ds[i + 1].focus(); }
        var all = ds.map(function (x) { return x.value; }).join(''); if (all.length === 6) verify(all, ds);
      });
      d.addEventListener('keydown', function (e) { if (e.key === 'Backspace' && !d.value && ds[i - 1]) ds[i - 1].focus(); });
    });
    setTimeout(function () { ds[0].focus(); }, 350);
    count(60);
  }
  function count(n) {
    clearInterval(timer);
    timer = setInterval(function () {
      var b = $('wlResend'); if (!b) { clearInterval(timer); return; }
      n--; if (n <= 0) { clearInterval(timer); b.disabled = false; b.textContent = 'Reenviar código'; return; }
      b.textContent = 'Reenviar em 0:' + (n < 10 ? '0' : '') + n;
    }, 1000);
  }
  function errText(e) {
    var m = String(e && e.message || '');
    if (/rate|limit|seconds|too many|security purposes/i.test(m)) return 'Muitos pedidos seguidos. Espere um minuto e tente de novo.';
    if (/expired|invalid|token/i.test(m)) return 'Código errado ou vencido. Confira ou peça outro.';
    if (/fetch|network|Failed/i.test(m)) return 'Sem conexão agora. Confira a internet e tente de novo.';
    return 'Não foi possível agora. Tente de novo em instantes.';
  }
  function send(btn) {
    var em = ($('wlMail') ? $('wlMail').value : EMAIL).trim();
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(em)) { if ($('wlMsg')) $('wlMsg').textContent = 'Confira o e-mail: parece incompleto.'; return; }
    EMAIL = em; if (btn) { btn.disabled = true; btn.textContent = 'Enviando…'; }
    API.sendCode(em).then(codeStep).catch(function (e) {
      if ($('wlMsg')) $('wlMsg').textContent = errText(e);
      if (btn) { btn.disabled = false; btn.textContent = $('wlSend') === btn ? (document.querySelector('.wl-main') ? 'Cadastrar com e-mail' : 'Enviar código') : 'Reenviar código'; }
    });
  }
  function verify(code, ds) {
    ds.forEach(function (d) { d.disabled = true; }); $('wlMsg').textContent = 'Conferindo…';
    API.verifyCode(EMAIL, code).then(function () {
      clearInterval(timer); close(); var cb = DEPOIS; DEPOIS = null; if (cb) setTimeout(cb, 400);
      if (typeof syncAll === 'function') syncAll().then(function () { if (typeof mzWelcome === 'function') mzWelcome((window.S2 && S2.name) || ''); }).catch(function () {});
    }).catch(function (e) {
      $('wlMsg').textContent = errText(e); ds.forEach(function (d) { d.disabled = false; d.value = ''; }); ds[0].focus();
    });
  }
  function close() {
    var s = $('wlScreen'); if (!s) return;
    s.classList.add('wl-out'); document.documentElement.classList.remove('wl-lock');
    setTimeout(function () { s.remove(); }, 350);
    try { if (!JSON.parse(localStorage.getItem('mesai-onboarded') || 'false') && typeof onbOpen === 'function') onbOpen(); } catch (e) {}
  }
  document.addEventListener('click', function (e) {
    var t = e.target.closest('#wlScreen button'); if (!t) return;
    if (t.id === 'wlEmail' || t.id === 'wlOther') emailStep();
    else if (t.id === 'wlBack' || t.id === 'wlBack2') start();
    else if (t.id === 'wlX' || t.id === 'wlGuest') { DEPOIS = null; MOTIVO = ''; close(); }
    else if (t.id === 'wlGoogle') { if (window.MESAI_CONFIG && MESAI_CONFIG.googleLogin) { var w = window; try { if (window.top !== window.self && window.top.location.origin === location.origin) w = window.top; } catch (x) {} w.location.href = API.googleUrl(); } else if (typeof toast === 'function') toast('Entrar com o Google chega em breve. Por enquanto, use o e-mail.'); }
    else if (t.id === 'wlPhone') { if (typeof toast === 'function') toast('Entrar com número chega em breve. Por enquanto, use o e-mail.'); }
    else if (t.id === 'wlPass') { var s = $('wlScreen'); if (s) s.remove(); document.documentElement.classList.remove('wl-lock'); if (typeof authScreenOpen === 'function') { authScreenOpen(); var k = $('authSkip'); if (k) { k.textContent = '← Outras formas de entrar'; k.dataset.wl = '1'; } } }
    else if (t.id === 'wlResend') { t.disabled = true; send(t); count(60); }
  });
  document.addEventListener('submit', function (e) { if (e.target.id === 'wlFormEmail') { e.preventDefault(); send($('wlSend')); } });
  // Na tela de senha, "Outras formas de entrar" volta para esta tela (não deixa pular o cadastro).
  document.addEventListener('click', function (e) {
    var k = e.target.closest('#authSkip[data-wl]'); if (!k) return;
    e.stopPropagation(); e.preventDefault();
    var a = $('authScreen'); if (a) { a.hidden = true; a.innerHTML = ''; }
    start();
  }, true);
  window.wlClose = function () { var s = $('wlScreen'); if (s) { s.remove(); document.documentElement.classList.remove('wl-lock'); } };
  window.wlOpen = function () { MOTIVO = ''; DEPOIS = null; start(); };
  // Pede a conta antes de uma ação; depois de entrar, a ação continua sozinha.
  window.pedirConta = function (motivo, depois) { if (!window.wlNeeded()) { if (depois) depois(); return true; } MOTIVO = motivo || 'Crie sua conta para continuar'; DEPOIS = depois || null; start(); return false; };
  // Só nos testes automáticos (localhost) dá para pular esta tela.
  function testeLocal() { try { return /^(localhost|127\.0\.0\.1)$/.test(location.hostname) && localStorage.getItem('mesai-teste-sem-login') === '1'; } catch (e) { return false; } }
  window.wlNeeded = function () { return !logged() && !testeLocal(); };
  // Mostra uma vez por abertura do app; o X fecha e a pessoa navega à vontade.
  if (window.wlNeeded() && !/[?&]lugar=/.test(location.search) && !/(^#|&)access_token=/.test(location.hash)) { var o = $('onb'); if (o) o.hidden = true; start(); }
})();
