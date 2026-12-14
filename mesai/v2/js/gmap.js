// Mapa do Mesaí: MapLibre + OpenFreeMap (gratuito, sem chave, uso comercial liberado, dados © OpenStreetMap).
// Mantém a mesma interface de antes (GMAPS.on/render/mini) para o resto do app.
var GMAPS = (function () {
  var LOAD = null, MAP = null, MINI = null, PINS = [], EU = null, POP = null;
  var BASE = 'https://tiles.openfreemap.org/styles/';
  function dark() { return document.documentElement.getAttribute('data-theme') === 'dark'; }
  function styleUrl() { return BASE + (dark() ? 'dark' : 'positron'); }
  function on() { return !window.__mesaiMapFail; }

  function load() {
    if (window.maplibregl) return Promise.resolve();
    if (LOAD) return LOAD;
    LOAD = new Promise(function (ok, no) {
      var c = document.createElement('link'); c.rel = 'stylesheet'; c.href = 'vendor/maplibre/maplibre-gl.css'; document.head.appendChild(c);
      var s = document.createElement('script'); s.src = 'vendor/maplibre/maplibre-gl.js'; s.async = true;
      s.onload = function () { window.maplibregl ? ok() : no(new Error('maplibre')); };
      s.onerror = function () { LOAD = null; no(new Error('maplibre')); };
      document.head.appendChild(s);
    });
    return LOAD;
  }

  function novo(el, o) {
    var m = new maplibregl.Map(Object.assign({
      container: el, style: styleUrl(), center: [-35.75, -9.555], zoom: 14, minZoom: 11, maxZoom: 19,
      attributionControl: { compact: true, customAttribution: '© OpenStreetMap · OpenFreeMap' },
      dragRotate: false, pitchWithRotate: false, touchPitch: false, cooperativeGestures: false
    }, o || {}));
    m.touchZoomRotate && m.touchZoomRotate.disableRotation();
    m.__tema = dark();
    return m;
  }
  function pin(html, cls, z, onTap) {
    var w = document.createElement('div'); w.className = 'mlpin'; w.style.zIndex = z || 1;
    var b = document.createElement('button'); b.type = 'button'; b.className = 'gpin ' + cls; b.innerHTML = html; w.appendChild(b);
    if (onTap) b.addEventListener('click', function (e) { e.stopPropagation(); onTap(); });
    return w;
  }
  // Se o tema mudar com o mapa aberto, troca o estilo.
  function syncTema(m) { if (m && m.__tema !== dark()) { m.__tema = dark(); m.setStyle(styleUrl()); } }

  // groups: [{ll:[lat,lng], pinHtml, pinCls, z, popup}], me: {lat,lng} ou null, focus: lista de [lat,lng]
  function render(el, groups, me, focus) {
    return load().then(function () {
      if (!MAP || MAP.getContainer() !== el) {
        if (MAP) try { MAP.remove(); } catch (e) {}
        MAP = novo(el);
        MAP.addControl(new maplibregl.NavigationControl({ showCompass: false }), 'top-right');
        MAP.on('error', function (e) { if (e && e.error && /style|Failed to fetch/i.test(String(e.error.message))) window.__mesaiMapErr = true; });
      } else syncTema(MAP);
      if (POP) { POP.remove(); POP = null; }
      PINS.forEach(function (p) { p.remove(); }); PINS = [];
      groups.forEach(function (g) {
        var ll = [g.ll[1], g.ll[0]];
        var mk = new maplibregl.Marker({ element: pin(g.pinHtml, g.pinCls, g.z, function () {
          if (POP) POP.remove();
          POP = new maplibregl.Popup({ offset: 46, maxWidth: '290px', closeButton: true }).setLngLat(ll).setHTML(g.popup).addTo(MAP);
        }), anchor: 'bottom' }).setLngLat(ll).addTo(MAP);
        PINS.push(mk);
      });
      if (EU) { EU.remove(); EU = null; }
      if (me) { var d = document.createElement('div'); d.className = 'mlme'; d.title = 'Você está aqui'; EU = new maplibregl.Marker({ element: d }).setLngLat([me.lng, me.lat]).addTo(MAP); }
      var pts = focus && focus.length ? focus : groups.map(function (g) { return g.ll; });
      if (pts.length === 1) MAP.jumpTo({ center: [pts[0][1], pts[0][0]], zoom: 16 });
      else if (pts.length) {
        var b = new maplibregl.LngLatBounds();
        pts.forEach(function (l) { b.extend([l[1], l[0]]); });
        MAP.fitBounds(b, { padding: { top: 70, left: 40, right: 60, bottom: 40 }, maxZoom: 17, duration: 0 });
      }
      setTimeout(function () { MAP && MAP.resize(); }, 60);
    });
  }

  // Mapa pequeno da tela do lugar
  function mini(el, p, pinHtml, pinCls) {
    return load().then(function () {
      if (MINI) try { MINI.remove(); } catch (e) {}
      MINI = novo(el, { center: [p.lng, p.lat], zoom: 16, interactive: false });
      new maplibregl.Marker({ element: pin(pinHtml, pinCls, 1), anchor: 'bottom' }).setLngLat([p.lng, p.lat]).addTo(MINI);
    });
  }

  return { on: on, load: load, render: render, mini: mini };
})();
