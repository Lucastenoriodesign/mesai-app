// Cliente mínimo do Supabase (REST + login por e-mail), sem bibliotecas.
// Se o servidor não responder, o app continua funcionando só com dados locais (S2.on = false).
var TERMS_VERSION = '2026-12-12';
  var S2 = { on: false, admin: false, points: 0, feed: [], pend: [], amb: {}, name: null };

var API = (function () {
  var URL = MESAI_CONFIG.supabaseUrl, KEY = MESAI_CONFIG.supabaseKey;
  var session = null;
  try { session = JSON.parse(localStorage.getItem('mesai-session')); } catch (e) {}
  // "Lembrar login" desmarcado: a sessão vale só até fechar o app (sessionStorage some ao fechar)
  try {
    if (localStorage.getItem('mesai-forget') && !sessionStorage.getItem('mesai-live')) { session = null; localStorage.removeItem('mesai-session'); }
    sessionStorage.setItem('mesai-live', '1');
  } catch (e) {}

  function saveSession(s) {
    session = s;
    try { if (s) localStorage.setItem('mesai-session', JSON.stringify(s)); else localStorage.removeItem('mesai-session'); } catch (e) {}
  }
  function backUrl() { return location.origin + location.pathname; }
  function normSession(r) {
    if (!r || !r.access_token) return null;
    return { access_token: r.access_token, refresh_token: r.refresh_token, expires_at: Date.now() + (r.expires_in || 3600) * 1000, user: { id: r.user && r.user.id, email: r.user && r.user.email } };
  }
  // Fotos da Comunidade no armazenamento (cada pessoa só alcança a própria pasta)
  function apagaFotos(l) { l = l.filter(Boolean); return l.length ? http('/storage/v1/object/comment-photos', { method: 'DELETE', body: { prefixes: l } }) : Promise.resolve(); }
  function apagaMinhasFotos() {
    var uid = session.user.id;
    return http('/storage/v1/object/list/comment-photos', { method: 'POST', body: { prefix: uid, limit: 100 } }).then(function (r) {
      if (!r || !r.length) return;
      return apagaFotos(r.map(function (o) { return uid + '/' + o.name; })).then(function (d) { if (r.length === 100 && d && d.length) return apagaMinhasFotos(); });
    });
  }
  function http(path, opts, retry) {
    opts = opts || {};
    // Renova antes de vencer (menos de 60 s), uma vez só para todas as chamadas
    if (!retry && session && session.refresh_token && session.expires_at && session.expires_at - Date.now() < 60000 && path.indexOf('/auth/v1/token') !== 0) {
      return refresh().then(function () { return http(path, opts, true); }, function () { return http(path, opts, true); });
    }
    var ctl = typeof AbortController !== 'undefined' ? new AbortController() : null;
    var timer = ctl ? setTimeout(function () { ctl.abort(); }, 9000) : null;
    var h = { apikey: KEY, 'Content-Type': 'application/json', Authorization: 'Bearer ' + ((session && session.access_token) || KEY) };
    if (opts.prefer) h.Prefer = opts.prefer;
    return fetch(URL + path, { method: opts.method || 'GET', headers: h, body: opts.body ? JSON.stringify(opts.body) : undefined, signal: ctl ? ctl.signal : undefined })
      .then(function (res) {
        if (timer) clearTimeout(timer);
        if (res.status === 401 && session && session.refresh_token && !retry) {
          return refresh().then(function () { return http(path, opts, true); });
        }
        return res.text().then(function (t) {
          var j = null; try { j = t ? JSON.parse(t) : null; } catch (e) {}
          if (!res.ok) { var err = new Error((j && (j.message || j.msg || j.error_description)) || ('HTTP ' + res.status)); err.status = res.status; err.body = j; throw err; }
          return j;
        });
      }, function (e) { if (timer) clearTimeout(timer); throw e; });
  }
  // Uma renovação por vez: chamadas paralelas esperam a mesma. Só desloga se o servidor recusar o token
  // (queda de rede não tira a pessoa da conta).
  var refreshing = null;
  function refresh() {
    if (refreshing) return refreshing;
    var rt = session && session.refresh_token;
    refreshing = fetch(URL + '/auth/v1/token?grant_type=refresh_token', { method: 'POST', headers: { apikey: KEY, 'Content-Type': 'application/json' }, body: JSON.stringify({ refresh_token: rt }) })
      .then(function (r) {
        return r.json().catch(function () { return {}; }).then(function (j) {
          if (!r.ok) { if (r.status === 400 || r.status === 401) saveSession(null); var e = new Error('sessão expirou'); e.status = r.status; throw e; }
          saveSession(normSession(j));
        });
      });
    refreshing.then(function () { refreshing = null; }, function () { refreshing = null; });
    return refreshing;
  }

  return {
    user: function () { return session && session.user; },
    // login por e-mail
    signUp: function (email, password, name) {
      return http('/auth/v1/signup', { method: 'POST', body: { email: email, password: password, data: { display_name: name || '', terms_version: TERMS_VERSION, terms_accepted_at: new Date().toISOString() } } })
        .then(function (r) { var s = normSession(r); if (s) saveSession(s); return { session: !!s }; });
    },
    signIn: function (email, password) {
      return http('/auth/v1/token?grant_type=password', { method: 'POST', body: { email: email, password: password } })
        .then(function (r) { saveSession(normSession(r)); });
    },
    // Entrar com código de 6 dígitos no e-mail (cria a conta se ainda não existir)
    sendCode: function (email) {
      return http('/auth/v1/otp', { method: 'POST', body: { email: email, create_user: true, data: { terms_version: TERMS_VERSION, terms_accepted_at: new Date().toISOString() } } }).then(function () { return true; });
    },
    verifyCode: function (email, token) {
      return http('/auth/v1/verify', { method: 'POST', body: { type: 'email', email: email, token: token } })
        .then(function (r) { var s = normSession(r); if (!s) throw new Error('sem sessão'); saveSession(s); });
    },
    // Recuperar senha: manda o e-mail; o link volta ao app com #access_token=...&type=recovery
    recover: function (email) {
      return http('/auth/v1/recover?redirect_to=' + encodeURIComponent(backUrl()), { method: 'POST', body: { email: email } }).then(function () { return true; });
    },
    // Login com Google (só vale com o provedor ligado no Supabase)
    googleUrl: function () { var nat = window.NATIVE && NATIVE.isNative; return URL + '/auth/v1/authorize?provider=google&redirect_to=' + encodeURIComponent(nat ? 'com.mesaiapp.app://login' : backUrl()); },
    // Lê a volta de um link (recuperar senha ou Google): guarda a sessão e diz o tipo
    fromHash: function (hash) {
      var q = {}; String(hash || '').replace(/^#/, '').split('&').forEach(function (kv) { var i = kv.indexOf('='); if (i > 0) q[decodeURIComponent(kv.slice(0, i))] = decodeURIComponent(kv.slice(i + 1).replace(/\+/g, ' ')); });
      if (q.error_description || q.error) return Promise.reject(new Error(q.error_description || q.error));
      if (!q.access_token) return Promise.reject(new Error('sem sessão'));
      saveSession({ access_token: q.access_token, refresh_token: q.refresh_token, expires_at: Date.now() + (Number(q.expires_in) || 3600) * 1000, user: {} });
      return http('/auth/v1/user').then(function (u) {
        var md = u.user_metadata || {}; session.user = { id: u.id, email: u.email, name: md.full_name || md.name || '' }; saveSession(session);
        return { type: q.type === 'recovery' ? 'recovery' : 'login' };
      }).catch(function (e) { saveSession(null); throw e; });
    },
    setPassword: function (password) { return http('/auth/v1/user', { method: 'PUT', body: { password: password } }); },
    deleteAccount: function () {
      var path = session.user.id + '/avatar.jpg';
      // Primeiro as fotos (perfil e Comunidade); a conta só é apagada se as fotos saíram.
      return fetch(URL + '/storage/v1/object/avatars/' + path, { method: 'DELETE', headers: { apikey: KEY, Authorization: 'Bearer ' + session.access_token } })
        .catch(function () {})
        .then(apagaMinhasFotos)
        .then(function () { return http('/rest/v1/rpc/delete_my_account', { method: 'POST', body: {} }); })
        .then(function () { saveSession(null); });
    },
    // Biometria: ao sair, a sessão fica guardada e só volta depois da digital/Face ID
    resume: function (s) { saveSession(s); return refresh(); },
    signOut: function (keep) {
      if (keep && session) { try { localStorage.setItem('mesai-bio-sess', JSON.stringify(session)); } catch (e) {} saveSession(null); return Promise.resolve(); }
      var p = session ? http('/auth/v1/logout', { method: 'POST' }).catch(function () {}) : Promise.resolve();
      return p.then(function () { saveSession(null); });
    },
    // dados
    places: function () { return http('/rest/v1/places?select=*&order=name.asc'); },
    usernames: function (ids) { return http('/rest/v1/rpc/usernames', { method: 'POST', body: { ids: ids } }); },
    comments: function () { return http('/rest/v1/comments?select=*&status=eq.aprovado&order=created_at.desc&limit=60'); },
    myComments: function () { return http('/rest/v1/comments?select=*&user_id=eq.' + session.user.id + '&order=created_at.desc&limit=60'); },
    pending: function () { return http('/rest/v1/comments?select=*&status=eq.pendente&order=created_at.asc&limit=100'); },
    addComment: function (c) { return http('/rest/v1/comments', { method: 'POST', body: { place_id: c.place_id || null, kind: c.kind, body: c.body, flags: c.flags || [], photo_url: c.photo_url || null }, prefer: 'return=minimal' }); },
    setStatus: function (id, status) { return http('/rest/v1/comments?id=eq.' + encodeURIComponent(id), { method: 'PATCH', body: { status: status, reviewed_at: new Date().toISOString() }, prefer: 'return=minimal' }); },
    // Apaga a foto do post antes do texto; se a foto não sair, o post fica e a pessoa pode tentar de novo.
    delComment: function (id) {
      var q = '/rest/v1/comments?id=eq.' + encodeURIComponent(id);
      return http(q + '&select=photo_url').then(function (r) { var u = r && r[0] && r[0].photo_url; return u ? apagaFotos([u.split('/comment-photos/')[1]]) : null; })
        .then(function () { return http(q, { method: 'DELETE' }); });
    },
    delCommentPhoto: function (url) { return apagaFotos([String(url).split('/comment-photos/')[1]]); },
    setEmailOpt: function (on) { return http('/rest/v1/profiles?id=eq.' + session.user.id, { method: 'PATCH', body: { email_opt: !!on, email_opt_at: new Date().toISOString() }, prefer: 'return=minimal' }); },
    setUsername: function (u) {
      return http('/rest/v1/rpc/username_available', { method: 'POST', body: { u: u } }).then(function (ok) {
        if (ok === false) throw new Error('username_taken');
        return http('/rest/v1/profiles?id=eq.' + session.user.id, { method: 'PATCH', body: { username: u, display_name: undefined }, prefer: 'return=minimal' });
      });
    },
    profile: function () { return http('/rest/v1/profiles?select=display_name,points,avatar_url,username&id=eq.' + session.user.id).then(function (r) { return r && r[0]; }); },
    // Ofertas das lojas (js/ofertas.js): o servidor devolve vazio enquanto a chave do painel estiver desligada
    ofertas: function () { return http('/rest/v1/rpc/ofertas_ativas', { method: 'POST', body: {} }); },
    cupomPegar: function (id) { return http('/rest/v1/rpc/cupom_pegar', { method: 'POST', body: { p_oferta: id } }); },
    cupomUsar: function (id) { return http('/rest/v1/rpc/cupom_usar', { method: 'POST', body: { p_oferta: id } }); },
    dailyStatus: function () { return http('/rest/v1/rpc/daily_status', { method: 'POST', body: {} }); },
    dailyCheckin: function () { return http('/rest/v1/rpc/daily_checkin', { method: 'POST', body: {} }); },
    uploadCommentPhoto: function (blob) {
      var path = session.user.id + '/' + Date.now() + '-' + Math.random().toString(36).slice(2, 8) + '.jpg';
      var ctl = typeof AbortController !== 'undefined' ? new AbortController() : null, tm = ctl ? setTimeout(function () { ctl.abort(); }, 45000) : null;
      return fetch(URL + '/storage/v1/object/comment-photos/' + path, { signal: ctl ? ctl.signal : undefined, method: 'POST', headers: { apikey: KEY, Authorization: 'Bearer ' + session.access_token, 'Content-Type': 'image/jpeg' }, body: blob })
        .then(function (r) { if (tm) clearTimeout(tm); if (!r.ok) throw new Error('upload falhou'); return URL + '/storage/v1/object/public/comment-photos/' + path; });
    },
    uploadAvatar: function (file) {
      var path = session.user.id + '/avatar.jpg';
      var ctl = typeof AbortController !== 'undefined' ? new AbortController() : null, tm = ctl ? setTimeout(function () { ctl.abort(); }, 30000) : null;
      return fetch(URL + '/storage/v1/object/avatars/' + path, { signal: ctl ? ctl.signal : undefined, method: 'POST', headers: { apikey: KEY, Authorization: 'Bearer ' + session.access_token, 'Content-Type': (/^image\/(jpeg|png|webp)$/.test(file.type) ? file.type : 'image/jpeg'), 'x-upsert': 'true' }, body: file })
        .then(function (r) { if (tm) clearTimeout(tm); if (!r.ok) throw new Error('upload falhou'); var url = URL + '/storage/v1/object/public/avatars/' + path + '?v=' + Date.now();
          return http('/rest/v1/profiles?id=eq.' + session.user.id, { method: 'PATCH', body: { avatar_url: url }, prefer: 'return=minimal' }).then(function () { return url; }); });
    },
    ownerClaim: function (c) { c.user_id = session.user.id; return http('/rest/v1/owner_claims', { method: 'POST', body: c, prefer: 'return=minimal' }); },
    isAdmin: function () { return http('/rest/v1/admins?select=user_id').then(function (r) { return !!(r && r.length); }); },
    checkin: function (placeId) { return http('/rest/v1/checkins', { method: 'POST', body: { user_id: session.user.id, place_id: placeId }, prefer: 'return=minimal' }); },
    saved: function () { return http('/rest/v1/saved_places?select=place_id'); },
    save: function (placeId) { return http('/rest/v1/saved_places', { method: 'POST', body: { user_id: session.user.id, place_id: placeId }, prefer: 'resolution=ignore-duplicates,return=minimal' }); },
    unsave: function (placeId) { return http('/rest/v1/saved_places?place_id=eq.' + encodeURIComponent(placeId), { method: 'DELETE' }); },
    ambience: function () { return http('/rest/v1/ambience_marks?select=place_id,tag,user_id'); },
    mark: function (placeId, tag) { return http('/rest/v1/ambience_marks', { method: 'POST', body: { user_id: session.user.id, place_id: placeId, tag: tag }, prefer: 'resolution=ignore-duplicates,return=minimal' }); },
    unmark: function (placeId, tag) { return http('/rest/v1/ambience_marks?place_id=eq.' + encodeURIComponent(placeId) + '&tag=eq.' + encodeURIComponent(tag), { method: 'DELETE' }); },
    nps: function (score, comment) { return http('/rest/v1/nps_responses', { method: 'POST', body: { score: score, comment: comment || null }, prefer: 'return=minimal' }); },
    suggest: function (s) { return http('/rest/v1/suggestions', { method: 'POST', body: { user_id: session.user.id, name: s.name, category: s.category, about: s.about || null }, prefer: 'return=minimal' }); },
    report: function (commentId, reason) { return http('/rest/v1/content_reports', { method: 'POST', body: { reporter_id: session.user.id, comment_id: commentId, reason: reason }, prefer: 'return=minimal' }); },
    exportMine: function () {
      var uid = session.user.id, q = {
        perfil: '/rest/v1/profiles?select=*&id=eq.' + uid,
        comentarios: '/rest/v1/comments?select=*&user_id=eq.' + uid,
        checkins: '/rest/v1/checkins?select=*&user_id=eq.' + uid,
        salvos: '/rest/v1/saved_places?select=*&user_id=eq.' + uid,
        marcacoes_de_ambiente: '/rest/v1/ambience_marks?select=*&user_id=eq.' + uid,
        sugestoes: '/rest/v1/suggestions?select=*&user_id=eq.' + uid,
        denuncias_feitas: '/rest/v1/content_reports?select=*&reporter_id=eq.' + uid,
        bloqueios: '/rest/v1/user_blocks?select=*&blocker_id=eq.' + uid,
        avaliacoes_do_app: '/rest/v1/nps_responses?select=*&user_id=eq.' + uid
      }, out = { gerado_em: new Date().toISOString(), conta: { id: uid, email: session.user.email, criada_em: session.user.created_at, termos: session.user.user_metadata || {} } };
      q.cupons = '/rest/v1/rpc/meus_cupons';
      return Promise.all(Object.keys(q).map(function (k) {
        return http(q[k], k === 'cupons' ? { method: 'POST', body: {} } : undefined).then(function (r) { out[k] = r; }, function () { out[k] = 'não foi possível ler agora'; });
      })).then(function () { return out; });
    },
    blocks: function () { return http('/rest/v1/user_blocks?select=blocked_id'); },
    block: function (uid) { return http('/rest/v1/user_blocks', { method: 'POST', body: { blocker_id: session.user.id, blocked_id: uid }, prefer: 'resolution=ignore-duplicates,return=minimal' }); },
    unblock: function (uid) { return http('/rest/v1/user_blocks?blocked_id=eq.' + encodeURIComponent(uid), { method: 'DELETE' }); }
  };
})();
