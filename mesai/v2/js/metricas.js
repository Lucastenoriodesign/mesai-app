// Métricas de uso anônimas (sem nome, e-mail ou localização). Enviadas em lote para app_events.
(function () {
  if (!window.MESAI_CONFIG || !MESAI_CONFIG.supabaseUrl) return;
  var dev; try { dev = localStorage.getItem('mesai-dev'); if (!dev) { dev = 'd' + Date.now().toString(36) + Math.random().toString(36).slice(2, 10); localStorage.setItem('mesai-dev', dev); } } catch (e) { dev = 'dsemarmaz' + Math.random().toString(36).slice(2, 8); }
  var fila = [], t = null, ultimo = {};
  function token() { try { var s = JSON.parse(localStorage.getItem('mesai-session')); return s && s.access_token; } catch (e) { return null; } }
  function enviar() {
    t = null; if (!fila.length || /localhost|127\.0\.0\.1/.test(location.hostname) && !/[?&]metricas=1/.test(location.search)) { fila = []; return; }
    var lote = fila.splice(0, 50);
    fetch(MESAI_CONFIG.supabaseUrl + '/rest/v1/app_events', { method: 'POST', keepalive: true, headers: { apikey: MESAI_CONFIG.supabaseKey, Authorization: 'Bearer ' + (token() || MESAI_CONFIG.supabaseKey), 'Content-Type': 'application/json', Prefer: 'return=minimal' }, body: JSON.stringify(lote) }).catch(function () {});
  }
  function track(name, place, label) {
    var k = name + '|' + (place || '') + '|' + (label || ''), now = Date.now();
    if (ultimo[k] && now - ultimo[k] < 3000) return; ultimo[k] = now;
    fila.push({ device_id: dev, name: name, place_id: place ? String(place).slice(0, 40) : null, label: label ? String(label).slice(0, 80) : null });
    if (!t) t = setTimeout(enviar, 4000);
  }
  window.mTrack = track;
  document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'hidden') enviar(); });
  track('app_open');
  function tela() { if (/access_token|error=|=/.test(location.hash)) return; var v = (location.hash || '').replace(/^#\/?/, '') || 'inicio'; track('screen', null, v.split('/')[0].slice(0, 30)); }
  addEventListener('hashchange', tela); tela();
  function envolver(nome, fn) { var o = window[nome]; if (typeof o !== 'function') return; window[nome] = function () { try { fn.apply(null, arguments); } catch (e) {} return o.apply(this, arguments); }; }
  var atual = null;
  envolver('openDetail', function (id) { atual = id; track('place_view', id); });
  envolver('toggleSave', function (id) { try { if (!saved.has(id)) track('save', id); } catch (e) {} });
  envolver('trialBegin', function () { try { if (!trialStart) track('trial_start'); } catch (e) {} });
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a,button'); if (!a) return;
    var h = a.getAttribute('href') || '', d = a.dataset || {};
    if (/google\.com\/maps\/dir/.test(h)) track('directions', atual);
    else if (/^tel:/.test(h)) track('call', atual);
    else if (/instagram\.com|wa\.me|whatsapp/.test(h)) track('social', atual);
    if (d.hcat !== undefined) track('category', null, d.hcat || 'todos');
    else if (d.cat !== undefined) track('category', null, d.cat || 'todos');
    if (d.bairro) track('bairro', null, d.bairro);
  }, true);
  try { var su = API.signUp; API.signUp = function () { track('signup'); return su.apply(API, arguments); }; } catch (e) {}
  var bt = null;
  document.addEventListener('input', function (e) {
    if (!e.target || (e.target.id !== 'searchInput' && e.target.id !== 'homeInput')) return;
    clearTimeout(bt); var q = e.target.value.trim().toLowerCase();
    if (q.length < 3) return;
    bt = setTimeout(function () { var n = 1; try { var o = S.q; S.q = q; n = pubPlaces().filter(match).length; S.q = o; } catch (e) {} track(n ? 'search' : 'search_empty', null, q); }, 1500);
  });
})();
