// Liga o app ao servidor: lugares, conta, comentários, pontos, favoritos e ambiente.
// Se o servidor não responder, tudo continua funcionando só com dados locais.

var fotosColeta = {
  "mcz-cu-130": {
    "source": "https://restaurantguru.com.br/Oushe-Burguer-Maceio",
    "images": [
      "assets/places/mcz-cu-130-rg-1.jpg",
      "assets/places/mcz-cu-130-rg-2.jpg"
    ]
  },
  "mcz-cu-131": {
    "source": "https://restaurantguru.com.br/Tempero-do-Chef-Maceio-2",
    "images": [
      "assets/places/mcz-cu-131-rg-1.jpg",
      "assets/places/mcz-cu-131-rg-2.jpg",
      "assets/places/mcz-cu-131-rg-3.jpg"
    ]
  },
  "mcz-cu-132": {
    "source": "https://restaurantguru.com.br/Domburgueria-Maceio",
    "images": [
      "assets/places/mcz-cu-132-rg-1.jpg",
      "assets/places/mcz-cu-132-rg-2.jpg",
      "assets/places/mcz-cu-132-rg-3.jpg"
    ]
  },
  "mcz-cu-133": {
    "source": "https://restaurantguru.com.br/Pizzaria-Piratas-do-Picui-Maceio-2",
    "images": [
      "assets/places/mcz-cu-133-rg-1.jpg",
      "assets/places/mcz-cu-133-rg-2.jpg",
      "assets/places/mcz-cu-133-rg-3.jpg"
    ]
  },
  "mcz-cu-134": {
    "source": "https://restaurantguru.com.br/Bistro-Ipe-da-Mata-Maceio",
    "images": [
      "assets/places/mcz-cu-134-rg-1.jpg",
      "assets/places/mcz-cu-134-rg-2.jpg",
      "assets/places/mcz-cu-134-rg-3.jpg"
    ]
  },
  "mcz-cu-135": {
    "source": "https://restaurantguru.com.br/Vasconcelos-Cake-Maceio",
    "images": [
      "assets/places/mcz-cu-135-rg-1.jpg",
      "assets/places/mcz-cu-135-rg-2.jpg",
      "assets/places/mcz-cu-135-rg-3.jpg"
    ]
  },
  "mcz-cu-136": {
    "source": "https://restaurantguru.com.br/Kika-Cake-Confeitaria-e-Cafe-Maceio",
    "images": [
      "assets/places/mcz-cu-136-rg-1.jpg",
      "assets/places/mcz-cu-136-rg-2.jpg",
      "assets/places/mcz-cu-136-rg-3.jpg"
    ]
  },
  "mcz-cu-137": {
    "source": "https://restaurantguru.com.br/Pao-da-Arte-Maceio",
    "images": [
      "assets/places/mcz-cu-137-rg-1.jpg",
      "assets/places/mcz-cu-137-rg-2.jpg",
      "assets/places/mcz-cu-137-rg-3.jpg"
    ]
  }
};
function mapPlace(r) {
  var local = (typeof DATA !== 'undefined' ? DATA : []).filter(function (d) { return d.id === r.id; })[0] || {};
  // Coordenadas, crianças e pets: vale o servidor; se ele não tiver o dado, usa o cadastro local (js/data.js).
  var num = function (a, b) { return typeof a === 'number' ? a : (typeof b === 'number' ? b : null); };
  var p = { id: r.id, n: r.name, g: r.category, c: r.category_source || r.category, r: r.region, e: r.address, d: r.description || '',
    t: r.phone || local.t || null, pr: local.pr || null, tags: local.tags || null, gp: local.gp || 0, fa: local.fa || null, ev: r.evidence, pub: !!r.published, f: r.source_url, m: r.maps_url, lat: num(r.lat, local.lat), lng: num(r.lng, local.lng),
    selo: local.selo || null, logo: local.logo || null, ig: local.ig || null, foto: r.photo_url || local.foto || null, fs: r.photo_source || local.fs || null, h: (function(x){if(typeof x==="string"){try{x=JSON.parse(x)}catch(e){x=null}}return Array.isArray(x)&&x.length?x:null})(r.hours) || local.h || null, mo: local.mo || r.moments || null, dif: local.dif || r.differentials || null, fc: local.fc || [], fotos: local.fotos || null, obs: local.obs || '' };
  ['kid', 'pet'].forEach(function (k) {
    var v = typeof r[k] === 'boolean' ? r[k] : local[k];
    if (typeof v === 'boolean') p[k] = v;
  });
  var galeria = fotosColeta[r.id];
  if (galeria && !p.foto && !(p.fotos && p.fotos.length)) {
    p.fotos = galeria.images.slice(); p.foto = p.fotos[0]; p.fs = galeria.source; p.fonteColeta = galeria.source;
  }
  return p;
}

function mapComment(r) {
  var u = API.user();
  return { id: r.id, sv: true, text: r.body, kind: r.kind, place: r.place_id, status: r.status, flags: r.flags || [],
    t: Date.parse(r.created_at), mine: !!(u && r.user_id === u.id), who: 'Membro', uid: r.user_id, photo: r.photo_url || '' };
}

function syncComments() {
  var jobs = [API.comments()];
  if (API.user()) { jobs.push(API.myComments()); jobs.push(S2.admin ? API.pending() : Promise.resolve([])); jobs.push(API.blocks().catch(function () { return []; })); }
  return Promise.all(jobs).then(function (r) {
    var seen = {}, all = [];
    r[0].concat(r[1] || []).forEach(function (c) { if (!seen[c.id]) { seen[c.id] = 1; all.push(c); } });
    all.sort(function (a, b) { return Date.parse(b.created_at) - Date.parse(a.created_at); });
    S2.blocked = {}; (r[3] || []).forEach(function (b) { S2.blocked[b.blocked_id] = 1; });
    S2.feed = all.filter(function (c) { return !S2.blocked[c.user_id]; }).map(mapComment);
    S2.pend = (r[2] || []).map(mapComment);
    renderFeed(); renderMod();
    var ids = {}; S2.feed.concat(S2.pend).forEach(function (c) { if (c.uid) ids[c.uid] = 1; });
    var list = Object.keys(ids); if (!list.length) return;
    return API.usernames(list).then(function (rows) {
      var m = {}; (rows || []).forEach(function (x) { m[x.id] = x.username; });
      S2.feed.concat(S2.pend).forEach(function (c) { if (m[c.uid]) c.who = '@' + m[c.uid]; });
      renderFeed(); renderMod();
    }).catch(function () {});
  });
}

function syncAmbience() {
  return API.ambience().then(function (rows) {
    var out = {}, mine = {}, u = API.user();
    rows.forEach(function (m) {
      out[m.place_id] = out[m.place_id] || {};
      out[m.place_id][m.tag] = (out[m.place_id][m.tag] || 0) + 1;
      if (u && m.user_id === u.id) { mine[m.place_id] = (mine[m.place_id] || []).concat(m.tag); }
    });
    S2.amb = out;
    if (u) { amb = mine; }
  });
}

function syncMe() {
  if (!API.user()) { S2.admin = false; S2.points = 0; S2.name = null; return Promise.resolve(); }
  return Promise.all([API.profile(), API.isAdmin(), API.saved()]).then(function (r) {
    S2.points = (r[0] && r[0].points) || 0; if (window.renderPoints) renderPoints();
    S2.name = r[0] && r[0].display_name; S2.username = (r[0] && r[0].username) || null;
    S2.avatar = (r[0] && r[0].avatar_url) || null;
    S2.admin = !!r[1]; var pg = document.getElementById('pendGroup'); if (pg) pg.hidden = !S2.admin;
    var server = r[2].map(function (x) { return x.place_id; });
    /* Salvos separados por conta: só os do visitante sobem para a conta; os de outra conta são descartados. */
    var uid = (API.user() || {}).id, owner = null; try { owner = localStorage.getItem('mesai-saved-owner'); } catch (x) {}
    if (owner && owner !== uid) saved.clear();
    else if (!owner) saved.forEach(function (id) { if (server.indexOf(id) < 0) { API.save(id).catch(function () {}); } });
    server.forEach(function (id) { saved.add(id); });
    try { localStorage.setItem('mesai-saved-owner', uid); localStorage.setItem('mesai-saved', JSON.stringify(Array.from(saved))); } catch (x) {}
  });
}

function syncAll() {
  return syncMe().then(function () { return Promise.all([syncComments(), syncAmbience()]); }).then(function () { renderAll(); });
}

// Entrar, criar conta e sair
function authMode(box, mode) {
  if (mode === true) mode = 'up'; else if (mode === false) mode = 'in';
  var up = mode === 'up', rec = mode === 'rec';
  box.dataset.mode = mode;
  box.querySelector('.af-name').hidden = !up;
  box.querySelector('.af-confirm').hidden = !up;
  box.querySelector('.af-terms').hidden = !up;
  box.querySelector('.af-row').hidden = up || rec;
  box.querySelector('[name=password]').closest('.af').hidden = rec;
  box.querySelector('.auth-or').hidden = rec; box.querySelector('.soc-row').hidden = rec; var pm = box.querySelector('.pw-meter'); if (pm) pm.hidden = !up;
  $('authFoot').hidden = !up;
  bioShow(box);
  box.querySelector('[name=password]').autocomplete = up ? 'new-password' : 'current-password';
  $('authTitle').textContent = up ? 'Criar sua conta' : rec ? 'Recuperar senha' : 'Bem-vindo de volta';
  $('authSub').textContent = up ? 'Leva menos de um minuto. Você já sai com seus favoritos e comentários guardados na nuvem.' : rec ? 'Digite seu e-mail e enviamos um link para você criar uma nova senha.' : 'Entre para salvar lugares e participar da comunidade.';
  $('authGo').textContent = up ? 'Criar conta' : rec ? 'Enviar link' : 'Entrar';
    $('authSwitch').parentNode.firstChild.nodeValue = up ? 'Já tem uma conta? ' : rec ? 'Lembrou a senha? ' : 'Não tem conta? ';
  $('authSwitch').textContent = up || rec ? 'Entrar' : 'Criar conta';
  $('authMsg').textContent = ''; $('authMsg').classList.remove('ok');
}
function authDone(box, on) {
  ['.auth-card', '.auth-switch', '.auth-help', '.auth-foot'].forEach(function (q) { var el = box.querySelector(q); if (el) el.hidden = on || (q === '.auth-foot' && box.dataset.mode !== 'up'); });
  box.querySelector('.auth-done').hidden = !on;
}
document.addEventListener('submit', function (e) {
  if (e.target.id !== 'authForm') return;
  e.preventDefault();
  var box = e.target.closest('.auth'), signup = box.dataset.mode === 'up', msg = $('authMsg');
  var f = new FormData(e.target), email = String(f.get('email') || '').trim(), pass = String(f.get('password') || ''), name = String(f.get('name') || '').trim();
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) { msg.textContent = 'Confira o e-mail: parece incompleto.'; return; }
  if (box.dataset.mode === 'rec') {
    var g = $('authGo'); g.disabled = true; g.classList.add('busy'); msg.classList.remove('ok'); msg.textContent = 'Aguarde...';
    API.recover(email).then(function () {
      msg.classList.add('ok'); msg.textContent = 'Se este e-mail tiver conta, enviamos um link para criar a nova senha. Confira também a caixa de spam.';
    }).catch(function (err) {
      msg.textContent = /rate|limit|seconds|too many/i.test(err.message) ? 'Muitos pedidos seguidos. Tente de novo em alguns minutos.' : 'Não foi possível agora: ' + err.message;
    }).then(function () { g.disabled = false; g.classList.remove('busy'); });
    return;
  }
  if (pass.length < 6) { msg.textContent = 'A senha precisa ter pelo menos 6 caracteres.'; return; }
  if (signup) {
    if (pass !== String(f.get('password2') || '')) { msg.textContent = 'As senhas não são iguais.'; return; }
    if (!f.get('terms')) { msg.textContent = 'Confirme que tem 13 anos ou mais e aceita os Termos e a Política de Privacidade.'; return; }
  }
  var go = $('authGo'); go.disabled = true; go.classList.add('busy');
  msg.textContent = 'Aguarde...';
  var p = signup ? API.signUp(email, pass, name) : API.signIn(email, pass).then(function () { return { session: true }; });
  p.then(function (r) {
    if (!r.session) {
      $('authSent').textContent = email;
      authDone(box, true);
      return;
    }
    if (!signup) { bioAfterLogin(email); try { if (f.get('remember')) localStorage.removeItem('mesai-forget'); else localStorage.setItem('mesai-forget', '1'); } catch (x) {} }
    return syncAll().then(function () { closeOverlays(); if (typeof authScreenClose === 'function') authScreenClose(); if (typeof mzWelcome === 'function') mzWelcome(name || S2.name || ''); else toast('Conectado'); });
  }).catch(function (err) {
    msg.textContent = /Invalid login/i.test(err.message) ? 'E-mail ou senha incorretos.' : /registered|already/i.test(err.message) ? 'Este e-mail já tem conta. Toque em Faça login.' : 'Não foi possível agora: ' + err.message;
  }).then(function () { go.disabled = false; go.classList.remove('busy'); });
});
document.addEventListener('click', function (e) {
  var t = e.target.closest('button'); if (!t) return;
  if (t.id === 'authApple') { if (MESAI_CONFIG.appleLogin) location.href = API.googleUrl().replace('provider=google', 'provider=apple'); else toast('Entrar com a Apple chega em breve'); return; }
  if (t.id === 'authGoogle') { if (MESAI_CONFIG.googleLogin) location.href = API.googleUrl(); else toast('Login com o Google chega em breve'); return; }
  if (t.id === 'authForgot') { authMode(t.closest('.auth'), 'rec'); var em = $('authForm').querySelector('[name=email]'); if (em) em.focus(); return; }
  if (t.id === 'authSwitch') { var bx = t.closest('.auth'); authMode(bx, bx.dataset.mode === 'in' ? 'up' : 'in'); }
  if (t.id === 'authBack') {
    var b2 = t.closest('.auth'); authMode(b2, false); authDone(b2, false);
  }
  if (t.dataset.eye !== undefined) {
    var inp = t.parentNode.querySelector('input'), show = inp.type === 'password';
    inp.type = show ? 'text' : 'password';
    t.setAttribute('aria-pressed', show); t.setAttribute('aria-label', show ? 'Ocultar senha' : 'Mostrar senha');
    t.classList.toggle('on', show);
  }
  if (t.dataset.export !== undefined) {
    t.disabled = true; var lb = t.textContent; t.textContent = 'Preparando…';
    API.exportMine().then(function (d) {
      var a = document.createElement('a');
      a.href = URL.createObjectURL(new Blob([JSON.stringify(d, null, 2)], { type: 'application/json' }));
      a.download = 'meus-dados-mesai.json'; document.body.appendChild(a); a.click(); a.remove();
      toast('Arquivo com seus dados baixado');
    }, function () { toast('Não deu para gerar agora. Tente de novo.'); }).then(function () { t.disabled = false; t.textContent = lb; });
    return;
  }
  if (t.dataset.delacct !== undefined) {
    if (!confirm('Excluir sua conta para sempre? Seu perfil, foto, comentários, check-ins, pontos e favoritos serão apagados e não dá para desfazer.')) return;
    t.disabled = true; t.textContent = 'Excluindo…';
    API.deleteAccount().then(function () {
      S2.admin = false; S2.points = 0; S2.name = null;
      saved.clear(); ['mesai-saved','mesai-saved-owner','mesai-profile','mesai-checkins','mesai-posts','mesai-amb'].forEach(function (k) { try { localStorage.removeItem(k); } catch (e) {} });
      return syncComments();
    }).then(function () { renderAll(); closeOverlays(); toast('Sua conta foi excluída'); })
      .catch(function (err) {
        t.disabled = false; t.textContent = 'Excluir minha conta';
        toast(/owner_account/.test(String(err && (err.message || err))) ? 'Conta de dona(o) do app não pode ser excluída por aqui.' : 'Não consegui excluir agora. Tente de novo em instantes.');
      });
  }
  if (t.dataset.auth === 'out') {
    var bs = bioSaved(), uu = API.user(); API.signOut(!!(bs && uu && bs.email === uu.email)).then(function () { S2.admin = false; S2.points = 0; S2.name = null; saved.clear(); ['mesai-saved','mesai-saved-owner','mesai-checkins','mesai-profile'].forEach(function (k) { try { localStorage.removeItem(k); } catch (e) {} }); return syncComments(); }).then(function () { renderAll(); closeOverlays(); toast('Você saiu'); });
  }
});

// Início: tenta o servidor; se falhar, segue no modo local
(function () {
  if (typeof API === 'undefined' || !MESAI_CONFIG.supabaseUrl) return;
  API.places().then(function (rows) {
    if (!rows || !rows.length) throw new Error('sem lugares');
    BASE = rows.map(mapPlace);
    places = BASE.concat(sugg);
    S2.on = true;
    LOADING = false;
    document.body.classList.add('srv-on'); // esconde avisos que só valem no modo local
    return syncAll().then(function () { try { checkNewPlaces(); renderAll(); } catch (e) {} });
  }).catch(function () { S2.on = false; document.body.classList.remove('srv-on'); if (LOADING) { LOADING = false; renderAll(); } });
})();


// Volta de um link do e-mail (recuperar senha) ou do Google: #access_token=...
function passScreenOpen() {
  var el = $('passScreen'); if (!el) { el = document.createElement('div'); el.id = 'passScreen'; el.className = 'authscreen pass'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true'); el.setAttribute('aria-label', 'Criar nova senha'); document.body.appendChild(el); }
  el.innerHTML = '<div class="as-top"><img src="assets/mesai-logo.png" alt="Mesaí"></div><div class="auth"><div class="auth-card"><h2 class="auth-title">Criar nova senha</h2><p class="auth-sub">Escolha uma senha nova para a sua conta.</p><form class="form authform" id="passForm" novalidate>'
    + authField('p1', 'Nova senha', 'lock', 'password', 'minlength="6" autocomplete="new-password" placeholder="mínimo 6 caracteres"', true)
    + authField('p2', 'Confirme a nova senha', 'lock', 'password', 'autocomplete="new-password" placeholder="Digite a senha de novo"', true)
    + '<p class="af-msg" id="passMsg" role="status" aria-live="polite"></p><button class="btn block authgo" type="submit" id="passGo">Salvar nova senha</button></form></div></div>';
  el.hidden = false; el.scrollTop = 0;
}
document.addEventListener('submit', function (e) {
  if (e.target.id !== 'passForm') return;
  e.preventDefault();
  var f = new FormData(e.target), a = String(f.get('p1') || ''), b = String(f.get('p2') || ''), msg = $('passMsg'), go = $('passGo');
  if (a.length < 6) { msg.textContent = 'A senha precisa ter pelo menos 6 caracteres.'; return; }
  if (a !== b) { msg.textContent = 'As senhas não são iguais.'; return; }
  go.disabled = true; go.classList.add('busy'); msg.textContent = 'Aguarde...';
  API.setPassword(a).then(function () {
    var el = $('passScreen'); el.hidden = true; el.innerHTML = '';
    return syncAll().then(function () { closeOverlays(); toast('Senha alterada. Você está conectado.'); });
  }).catch(function (err) {
    msg.textContent = /same|different/i.test(err.message) ? 'Escolha uma senha diferente da anterior.' : 'Não foi possível agora: ' + err.message;
    go.disabled = false; go.classList.remove('busy');
  });
});
window.authFromHash = function (h, clean) {
  clean = clean || function () {};
  return API.fromHash(h).then(function (r) {
    clean();
    if (r.type === 'recovery') { $('authScreen').hidden = true; $('authScreen').innerHTML = ''; passScreenOpen(); }
    else { if (window.wlClose) wlClose(); syncAll().then(function () { if (typeof authScreenClose === 'function') authScreenClose(); var u = API.user() || {}; var nm = (window.S2 && S2.name) || u.name || ''; if (typeof mzWelcome === 'function') mzWelcome(String(nm).split(' ')[0]); else toast('Conectado'); }); }
  }).catch(function () { clean(); toast('Link inválido ou expirado. Peça um novo.'); });
};
(function () {
  var h = location.hash;
  if (typeof API === 'undefined' || !/(^#|&)(access_token|error_description|error)=/.test(h)) return;
  authFromHash(h, function () { try { history.replaceState(null, '', location.pathname + location.search); } catch (e) {} });
})();

// Entrar com biometria (digital ou Face ID do próprio aparelho, via WebAuthn).
// Liga depois de um login com e-mail e senha; ao sair, a sessão fica guardada e só volta com a biometria.
function bioSaved() { try { return JSON.parse(localStorage.getItem('mesai-bio')); } catch (e) { return null; } }
function bioApi() { return !!(window.PublicKeyCredential && PublicKeyCredential.isUserVerifyingPlatformAuthenticatorAvailable && navigator.credentials); }
function bioRnd(n) { var a = new Uint8Array(n); crypto.getRandomValues(a); return a; }
function bioB64(buf) { return btoa(String.fromCharCode.apply(null, new Uint8Array(buf))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); }
function bioUn64(t) { t = t.replace(/-/g, '+').replace(/_/g, '/'); while (t.length % 4) t += '='; var b = atob(t), a = new Uint8Array(b.length); for (var i = 0; i < b.length; i++) a[i] = b.charCodeAt(i); return a; }
function bioShow(box) {
  var b = box.querySelector('#authBio'); if (!b) return; b.hidden = true;
  if (box.dataset.mode !== 'in' || !bioApi()) return;
  PublicKeyCredential.isUserVerifyingPlatformAuthenticatorAvailable().then(function (y) { if (y && box.dataset.mode === 'in') b.hidden = false; }).catch(function () {});
}
function bioAfterLogin(email) {
  var cur = bioSaved();
  if (cur && cur.email !== email) { try { localStorage.removeItem('mesai-bio'); localStorage.removeItem('mesai-bio-sess'); } catch (e) {} cur = null; }
  var want = false; try { want = !!localStorage.getItem('mesai-bio-want'); } catch (e) {}
  if (cur || !want || !bioApi()) return;
  try { localStorage.removeItem('mesai-bio-want'); } catch (e) {}
  navigator.credentials.create({ publicKey: {
    challenge: bioRnd(32), rp: { name: 'Mesaí' }, user: { id: bioRnd(16), name: email, displayName: email },
    pubKeyCredParams: [{ type: 'public-key', alg: -7 }, { type: 'public-key', alg: -257 }],
    authenticatorSelection: { authenticatorAttachment: 'platform', userVerification: 'required', residentKey: 'discouraged' }, timeout: 60000
  } }).then(function (c) {
    localStorage.setItem('mesai-bio', JSON.stringify({ id: bioB64(c.rawId), email: email }));
    toast('Pronto: da próxima vez, entre com a biometria');
  }).catch(function () {});
}
document.addEventListener('click', function (e) {
  if (!e.target.closest('#authBio')) return;
  var saved = bioSaved(), keep = null; try { keep = JSON.parse(localStorage.getItem('mesai-bio-sess')); } catch (x) {}
  if (!saved || !keep || !keep.refresh_token) {
    try { localStorage.setItem('mesai-bio-want', '1'); } catch (x) {}
    toast('Entre com e-mail e senha uma vez. Depois a biometria fica ligada.');
    var em = $('authForm') && $('authForm').querySelector('[name=email]'); if (em) em.focus();
    return;
  }
  navigator.credentials.get({ publicKey: { challenge: bioRnd(32), allowCredentials: [{ type: 'public-key', id: bioUn64(saved.id) }], userVerification: 'required', timeout: 60000 } })
    .then(function () { return API.resume(keep); })
    .then(function () { try { localStorage.removeItem('mesai-bio-sess'); } catch (x) {} return syncAll(); })
    .then(function () { closeOverlays(); if (typeof authScreenClose === 'function') authScreenClose(); toast('Conectado'); })
    .catch(function (err) {
      if (err && err.name === 'NotAllowedError') return;
      try { localStorage.removeItem('mesai-bio-sess'); localStorage.setItem('mesai-bio-want', '1'); } catch (x) {}
      toast('A sessão expirou. Entre com e-mail e senha para ligar a biometria de novo.');
    });
});

document.addEventListener('input', function (e) {
  if (e.target.name !== 'password' || !e.target.closest('#authForm')) return;
  var m = e.target.closest('.auth').querySelector('.pw-meter'); if (!m || m.hidden) return;
  var v = e.target.value, s = (v.length >= 6) + (v.length >= 10) + (/[0-9]/.test(v) && /[a-zA-Z]/.test(v));
  m.dataset.s = v ? s : 0; m.querySelector('span').textContent = v ? ['Fraca', 'Fraca', 'Boa', 'Forte'][s] : '';
});
