// O painel usa somente o login próprio e as funções administrativas do Mesaí.
(function () {
  'use strict';
  const config = window.MESAI_CONFIG;
  const app = document.getElementById('app');
  const places = new Map((window.DATA || []).map(p => [String(p.id), p]));
  const periods = {1:'Hoje', 7:'Últimos 7 dias', 30:'Últimos 30 dias', 3650:'Todo o período'};
  const sections = {
    geral:['Visão geral','grid'], publico:['Público','people'], usuarios:['Usuários','user'],
    lugares:['Estabelecimentos','store'], buscas:['Buscas','search'], interacoes:['Interações','click'],
    ofertas:['Ofertas','ticket']
  };
  const events = {app_open:'Aberturas do app', place_view:'Visualizações de lugares', directions:'Cliques em Como chegar', call:'Cliques em ligar', save:'Lugares salvos', search:'Buscas com resultado', search_empty:'Buscas sem resultado', category:'Toques em categorias', bairro:'Trocas de bairro', signup:'Cadastros iniciados', trial_start:'Testes grátis iniciados', social:'Cliques em redes sociais', oferta_view:'Ofertas vistas', oferta_open:'Ofertas abertas'};
  const icons = {
    grid:'<rect x="3" y="3" width="7" height="7" rx="1.6"/><rect x="14" y="3" width="7" height="7" rx="1.6"/><rect x="3" y="14" width="7" height="7" rx="1.6"/><rect x="14" y="14" width="7" height="7" rx="1.6"/>',
    people:'<circle cx="9" cy="8" r="3.5"/><path d="M2 20v-1a6 5 0 0 1 6-5h2a6 5 0 0 1 6 5v1M16 5a3.5 3.5 0 0 1 0 6.5M18 14a5 5 0 0 1 4 5v1"/>',
    add:'<circle cx="9" cy="8" r="3.5"/><path d="M2 20v-1a6 5 0 0 1 6-5h2a6 5 0 0 1 6 5v1M16 9h6m-3-3v6"/>',
    user:'<circle cx="12" cy="8" r="4"/><path d="M4 21a8 7 0 0 1 16 0"/>',
    check:'<circle cx="9" cy="8" r="3.5"/><path d="M2 20v-1a6 5 0 0 1 6-5h2a6 5 0 0 1 6 5v1M15 10l2 2 5-5"/>',
    store:'<path d="M4 10v10a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1V10M3 8l2-5h14l2 5v1a3 3 0 0 1-6 0 3 3 0 0 1-6 0 3 3 0 0 1-6 0ZM9 9l1-6m5 6-1-6M9 21v-6h6v6"/>',
    click:'<path d="M10 10l11 4.3-4.4 1.8 4.4 4.4-1.7 1.6-4.4-4.5-1.8 4.1ZM10 2v3M2 10h3M4 4l2 2m10-2-2 2M4 16l2-2"/>',
    search:'<circle cx="10.5" cy="10.5" r="7.5"/><path d="M16 16l5 5"/>',
    panel:'<rect x="2.5" y="4" width="19" height="16" rx="3"/><path d="M9 4v16"/>',
    menu:'<path d="M3 6h18M3 12h18M3 18h18"/>', close:'<path d="M6 6l12 12M6 18L18 6"/>',
    down:'<path d="M6 9l6 6 6-6"/>',right:'<path d="M9 6l6 6-6 6"/>',
    exit:'<path d="M10 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h5M10 12h11m-5-5 5 5-5 5"/>',
    calendar:'<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M7 3v4m10-4v4M3 10h18M7 14h1m4 0h1m4 0h.1M7 17h1m4 0h1"/>',
    download:'<path d="M12 3v12m-5-5 5 5 5-5M4 15v4q0 2 2 2h12q2 0 2-2v-4"/>',
    refresh:'<path d="M20 4v6h-6M4 20v-6h6M20 10a8.3 8.3 0 0 0-15.7-1M4 14a8.3 8.3 0 0 0 15.7 1"/>',
    moon:'<path d="M21 14A9 9 0 0 1 10 3a9 9 0 1 0 11 11Z"/>',
    sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1 1m12 12 1 1M5 19l1-1M18 6l1-1"/>',
    info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8v.1"/>',
    shield:'<path d="M12 2l8 3v6q0 7-8 11-8-4-8-11V5ZM9 12l2 2 4-4"/>',
    eye:'<path d="M2 12Q12-5 22 12Q12 29 2 12Z"/><circle cx="12" cy="12" r="3"/>',
    hidden:'<path d="M3 3l18 18M8 5q8-3 14 7l-3 4M5 7l-3 5q6 10 14 7M10 10a3 3 0 0 0 4 4"/>',
    mail:'<rect x="2" y="4" width="20" height="16" rx="3"/><path d="M3 6l9 7 9-7"/>',
    lock:'<rect x="4" y="10" width="16" height="11" rx="3"/><path d="M7 10V7a5 5 0 0 1 10 0v3M12 14v3"/>',
    smile:'<circle cx="12" cy="12" r="9"/><path d="M8 14q4 5 8 0M9 9v.2M15 9v.2"/>',
    graph:'<path d="M3 3v17h18M7 14l4-5 4 3 6-7"/>',
    pie:'<path d="M10 3a9 9 0 1 0 11 11H10ZM14 2v8h8a9 9 0 0 0-8-8Z"/>',
    ticket:'<path d="M3 9V6.5A1.5 1.5 0 0 1 4.5 5h15A1.5 1.5 0 0 1 21 6.5V9a3 3 0 0 0 0 6v2.5a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 17.5V15a3 3 0 0 0 0-6ZM14.5 5v2.5m0 3v3m0 3V19"/>',
    sort:'<path d="M8 4v16m-4-12 4-4 4 4m4 12V4m-4 12 4 4 4-4"/>'
  };
  const icon = (name, size=20) => '<svg width="'+size+'" height="'+size+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+icons[name]+'</svg>';
  const logo = '<img class="logo" src="assets/mesai-logo.png" alt="Mesaí">';
  const cafe = '<div class="cafe" aria-hidden="true"><img src="assets/painel-cafe.svg" alt=""><img src="assets/mesai-logo.png" alt=""></div>';
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => '&#'+c.charCodeAt(0)+';');
  const num = v => v == null || !Number.isFinite(+v) ? '—' : Number(v).toLocaleString('pt-BR',{maximumFractionDigits:1});
  const pct = v => v == null ? '—' : num(v)+'%';
  const pairs = obj => Object.entries(obj || {}).sort((a,b) => b[1]-a[1]);
  const $ = id => document.getElementById(id);
  const label = s => String(s || 'Outros').replace(/_/g,' ').replace(/^./, c => c.toUpperCase());
  const empty = text => '<div class="empty">'+icon('graph',28)+(text || 'Ainda não há dados neste período.')+'</div>';
  const state = {page:'geral', days:7, series:'aparelhos', area:'',order:'intent', desc:true, term:'', missed:false};
  let data, lastUpdate, request = 0;
  const doc = document.documentElement;
  try { doc.dataset.theme = localStorage.getItem('mesai-painel-tema') || ''; } catch {}
  function themeButton() {
    const dark = doc.dataset.theme ? doc.dataset.theme === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches;
    return '<button class="square" data-action="theme" aria-label="Ativar tema '+(dark?'claro':'escuro')+'" title="Alternar tema">'+icon(dark?'sun':'moon')+'</button>';
  }
  function heading(title, page) {
    return '<div class="row heading"><h2>'+title+'</h2>'+(page ? '<button class="link" data-page="'+page+'">'+(page==='buscas'?'Ver todas':'Ver todos')+'</button>' : '')+'</div>';
  }
  function frame() {
    app.innerHTML = `
      <a class="skip" href="#main">Ir para os dados</a>
      <div class="shade" data-action="drawer"></div>
      <aside id="side" aria-label="Navegação do painel">
        <div class="row brand">${logo}<button data-action="drawer" class="square mobile" aria-label="Fechar menu">${icon('close')}</button></div>
        <nav><p class="eyebrow">Análises</p>
        ${Object.entries(sections).map(([key,[name,i]])=>'<button data-page="'+key+'">'+icon(i,21)+name+'</button>').join('')}
        </nav>
        <div class="spacer"></div>
        ${cafe}
        <div class="profile"><span class="avatar">${icon('user')}</span><div><b>Administrador</b><small>Mesaí</small></div><button class="link" data-action="logout">Sair</button>
          </div>
      </aside>
      <div class="workspace">
        <header class="row top"><div class="row trail"><button class="square" id="toggle" aria-label="Alternar menu" aria-controls="side" data-action="drawer">${icon('panel')}${icon('menu')}</button><span>Painel do dono</span>${icon('right',15)}<strong id="current"></strong></div>
          <div class="row tools"><span id="clock" role="status"></span>
          <button data-action="refresh" aria-label="Atualizar dados" title="Atualizar dados" class="square">${icon('refresh',19)}</button>${themeButton()}</div>
        </header>
        <main id="main" tabindex="-1">
          <div class="row intro"><h1 id="title"></h1>
            <div class="row controls">
              <label class="period">${icon('calendar',18)}<select aria-label="Período" id="period">${Object.entries(periods).map(([d,s])=>'<option value="'+d+'" '+(+d===state.days?'selected':'')+'>'+s+'</option>').join('')}</select>${icon('down',16)}</label>
              <button class="primary" id="export" data-action="export">${icon('download',18)}Exportar<span> CSV</span></button>
            </div>
          </div>
          <div id="content"></div>
          <footer>${icon('shield',17)}<span>Tráfego total inclui testes e acessos próprios. Veja as contas reais em Usuários. Cliques não confirmam visitas.</span></footer>
        </main>
      </div>`;
    $('period').onchange = e => { state.days = +e.target.value; load(); };
    setPageTitle();
  }
  function setPageTitle(){
    document.querySelectorAll('nav [data-page]').forEach(el => {
      if(el.dataset.page===state.page) el.setAttribute('aria-current','page'); else el.removeAttribute('aria-current');
    });
    $('current').textContent = $('title').textContent = sections[state.page][0];
    document.querySelector('.intro .controls').style.display=['usuarios','ofertas'].includes(state.page)?'none':'';
    document.title = sections[state.page][0]+' · Mesaí';
  }
  function line(points) {
    // Curva entre observações adjacentes, sem extrapolar os valores de cada dia.
    let d = 'M'+points[0].join(' ');
    for(let i=1;i<points.length;i++){
      const [x,y] = points[i], [px,py] = points[i-1], step=(x-px)/3;
      const slope = j => {
        const a=points[j-1], b=points[j], c=points[j+1];
        if(!a || !c) return (y-py)/(x-px);
        const s=(b[1]-a[1])/(b[0]-a[0]), t=(c[1]-b[1])/(c[0]-b[0]);
        return s*t<=0?0:2*s*t/(s+t);
      };
      d+=' C'+[px+step,py+step*slope(i-1),x-step,y-step*slope(i),x,y].join(' ');
    }
    return d;
  }
  function spark(field) {
    const values = data.por_dia.map(d => Number(d[field]));
    if(values.length<2 || values.some(v=>!Number.isFinite(v)))return '';
    const min=Math.min(...values), gap=Math.max(1,Math.max(...values)-min);
    const points=values.map((v,i)=>[2+i*78/(values.length-1),29-24*(v-min)/gap]);
    const d=line(points), id='fade-'+field;
    return `<svg class="spark" viewBox="0 0 82 36" aria-hidden="true"><defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop stop-color="currentColor" stop-opacity=".23"/><stop offset="1" stop-color="currentColor" stop-opacity="0"/></linearGradient></defs><path fill="url(#${id})" d="${d}V36H2Z"/><path d="${d}" stroke="currentColor" stroke-linecap="round" stroke-width="2" fill="none"/></svg>`;
  }
  function card(color,ic,name,value,sub,info,mini=''){
    return `<article class="card metric ${color}">
      <div class="row"><span class="badge">${icon(ic)}</span><h2>${name}</h2>
      <button type="button" class="hint" aria-label="Sobre ${name}" aria-expanded="false" data-action="hint">${icon('info',16)}<span role="tooltip">${info}</span></button></div>
      <div class="row value"><b class="${num(value).length>7?'compact':''}">${num(value)}</b>${mini}</div><small>${sub}</small></article>`;
  }
  function signals(m) {
    const e=m.por_evento;
    if(!e) return {};
    const routes=Number(e.directions||0), calls=Number(e.call||0);
    const missed=Number(e.search_empty||0), searches=missed+Number(e.search||0);
    return {routes,calls,intent:routes+calls,missed,searches,views:Number(e.place_view||0)};
  }
  function overview(){
    const s=signals(data);
    const top=data.buscas.filter(b=>b.vazias>0).sort((a,b)=>b.vazias-a.vazias).slice(0,3);
    const opportunities=top.map(b=>`<li><span>${esc(b.termo)}</span><b>${num(b.vazias)}</b></li>`).join('');
    const rate=s.views?num(100*s.intent/s.views):'—';
    return `<section class="kpis" aria-label="Resultados do período">
      ${card('red','click','Rotas + ligar',s.intent,num(s.routes)+' rotas · '+num(s.calls)+' em ligar','Cliques, inclusive repetidos. Não confirmam visitas ou chamadas realizadas.')}
      ${card('blue','store','Perfis abertos',s.views,s.views?rate+' cliques a cada 100 aberturas':'Sem base para comparar','Aberturas de perfis, incluindo repetições. A relação entre cliques e aberturas não é conversão individual.')}
      ${card('violet','people','Dispositivos',data.aparelhos,num(data.novos)+' novos','Identificadores distintos do navegador ou app.',spark('aparelhos'))}
      ${card('green','search','Sem resultado',s.missed,s.searches?pct(100*s.missed/s.searches)+' de '+num(s.searches)+' buscas':'Sem buscas registradas','Buscas que retornaram uma lista vazia.')}
    </section>
    <div class="split">${chart()}<section class="card demand">
      <div class="row heading"><h2>O que faltou no catálogo?</h2>${icon('search',20)}</div>
      <p>Termos com mais buscas sem resultado</p>
      ${top.length?'<ul>'+opportunities+'</ul>':empty('Nenhum termo sem resultado na lista.')}
      <button class="link" data-page="buscas" data-missing="1">Investigar buscas ${icon('right',16)}</button>
    </section></div>`;
  }
  function areaPicker(){
    const areas=[...new Set(data.lugares.map(l=>places.get(String(l.id))?.r).filter(Boolean))].sort((a,b)=>a.localeCompare(b,'pt-BR'));
    if(!areas.includes(state.area))state.area='';
    return '<label class="area">Bairro<select id="area" aria-label="Bairro do estabelecimento"><option value="">Todos os bairros</option>'+
      areas.map(a=>'<option '+(state.area===a?'selected':'')+'>'+esc(a)+'</option>').join('')+'</select></label>';
  }
  function comparison(rows,previous,field){
    if(rows.length!==state.days || previous.length!==rows.length || rows.length<2)return null;
    const all=previous.concat(rows);
    if(all.some((d,i)=>typeof d.dia!=='string' || d[field]==null || !Number.isFinite(+d[field]) ||
      (i && Date.parse(d.dia.slice(0,10))-Date.parse(all[i-1].dia.slice(0,10))!==86400000)))return null;
    return previous.map(d=>Number(d[field]));
  }
  function kpis() {
    const m=data, ratio=m.aparelhos?Math.round(100*m.novos/m.aparelhos):null;
    return '<section class="kpis" aria-label="Indicadores do período">'+
      card('red','people','Dispositivos',m.aparelhos,'<strong>'+num(m.aparelhos_hoje)+'</strong> hoje','Contagem de aparelhos diferentes que acessaram o app no período.',spark('aparelhos'))+
      card('violet','add','Novos dispositivos',m.novos,ratio!=null && m.novos!=null?'<strong>'+pct(ratio)+'</strong> do público':'Primeiro acesso','Aparelhos que abriram o Mesaí pela primeira vez no período.')+
      card('blue','click','Eventos no app',m.eventos,m.aparelhos?'<strong>'+num(m.eventos/m.aparelhos)+'</strong> por dispositivo':'Eventos registrados','Todas as interações registradas, incluindo aberturas e telas vistas.',spark('eventos'))+
      card('green','check','Contas criadas',m.contas_novas,'<strong>'+num(m.contas_total)+'</strong> no total','Contas abertas no período, incluindo testes e equipe. Veja a classificação em Usuários.')+'</section>';
  }
  function audience() {
    const p=data.nps || {};
    const retention=(name,v,sub)=>`<article class="card stat"><h2>${name}</h2><b>${pct(v)}</b><small>${v==null?'Sem dados suficientes':sub}</small><div class="track"><i style="width:${Math.max(0,Math.min(+v,100))}%"></i></div></article>`;
    return '<section class="stats">'+retention('Retenção no dia seguinte',data.retorno_d1,'Voltaram 1 dia depois')+retention('Retenção no 7º dia',data.retorno_d7,'Voltaram 7 dias depois')+
      '<article class="card stat"><h2>Satisfação (NPS)</h2><b>'+num(p.nps)+'</b><small>'+(p.n?num(p.n)+' respostas · Média '+num(p.media):'Ainda sem respostas')+'</small><div class="scale">'+(p.nps==null?'':'<i style="left:'+Math.max(0,Math.min(100,(+p.nps+100)/2))+'%"></i>')+'</div></article></section>';
  }
  function chart(){
    const opt=(key,text)=>'<button data-series="'+key+'" aria-pressed="'+(state.series===key)+'">'+text+'</button>';
    return '<section class="card activity"><div class="row heading"><h2>Atividade diária</h2><div class="segment">'+opt('aparelhos','Dispositivos')+opt('eventos','Eventos')+'</div></div><div id="graph"></div></section>';
  }
  const day = d => new Date(String(d).slice(0,10)+'T12:00:00');
  function dateLabel(d, full=false){
    const v=day(d);
    if(!Number.isFinite(v.getTime()))return 'Data indisponível';
    return v.toLocaleDateString('pt-BR',full?{day:'2-digit',month:'short',year:'numeric'}:{day:'2-digit',month:'short'}).replace(/ de /g,' ').replace('.','');
  }
  function drawChart(){
    if(!data)return;
    const el=$('graph'), rows=data.por_dia, field=state.series;
    if(!el) return;
    if(!rows.length){el.innerHTML=empty();return;}
    if(rows.length===1){
      const r=rows[0];
      el.innerHTML='<div class="single"><span>'+dateLabel(r.dia,true)+'</span><b>'+num(r[field])+'</b>'+(field==='eventos'?'Eventos registradas':'Dispositivos')+'</div>';
      return;
    }
    const values=rows.map(d=>Number(d[field])||0);
    const prior=comparison(rows,data.previous,field);
    const max=Math.max(...values,...(prior||[])), magnitude=Math.pow(10,Math.floor(Math.log10(Math.max(1,max/4))));
    const step=Math.max(1,Math.ceil(max/4/magnitude*2)/2*magnitude);
    const cap=Math.ceil(step)*4;
    const xs=rows.map((r,i)=>rows.length===1?50:i*100/(rows.length-1));
    const pts=values.map((v,i)=>[xs[i]*8,200-200*v/cap]);
    const d=line(pts), peak=values.indexOf(max);
    const ticks=Math.min(rows.length,el.clientWidth<440?4:7);
    const indexes=Array.from({length:ticks},(_,i)=>Math.round(i*(rows.length-1)/Math.max(1,ticks-1)));
    const colors='<defs><linearGradient id="area" x1="0" y1="0" x2="0" y2="1"><stop stop-color="currentColor" stop-opacity=".24"/><stop offset="1" stop-color="currentColor" stop-opacity=".015"/></linearGradient></defs>';
    el.innerHTML=`
      <div class="plot ${field==='eventos'?'blue':'red'}" tabindex="0" role="slider" aria-label="Atividade por dia" aria-valuemin="1" aria-valuemax="${rows.length}">
      ${[0,1,2,3,4].map(i=>'<div class="axis" style="bottom:'+i*25+'%"><span>'+num(cap*i/4)+'</span></div>').join('')}
      <svg class="curve" viewBox="0 0 800 200" preserveAspectRatio="none" aria-hidden="true">${colors}
        <path d="${d}V200H0Z" fill="url(#area)"/><path d="${d}" stroke="currentColor" stroke-width="3" vector-effect="non-scaling-stroke" stroke-linecap="round" fill="none"/>
        ${prior?'<path d="'+line(prior.map((v,i)=>[xs[i]*8,200-200*v/cap]))+'" fill="none" stroke="var(--muted)" stroke-width="2" stroke-dasharray="5 5" vector-effect="non-scaling-stroke"/>':''}
      </svg>
      ${indexes.map(i=>'<span class="date" style="left:'+xs[i]+'%">'+dateLabel(rows[i].dia)+'</span>').join('')}
      ${rows.length<=14?pts.map(([x,y])=>'<i class="point" style="left:'+x/8+'%;top:'+y/2+'%"></i>').join(''):''}
      <span class="guide"></span><i class="point selected"></i><span class="callout"></span>
      </div>`;
    const plot=el.querySelector('.plot'), tip=plot.querySelector('.callout');
    let pos=peak;
    if(prior)el.insertAdjacentHTML('beforeend','<small class="comparison">Tracejado: '+dateLabel(data.previous[0].dia)+' a '+dateLabel(data.previous.at(-1).dia)+' · Hoje ainda em andamento</small>');
    function show(i,expanded){
      pos=i;
      const row=rows[i], x=xs[i], y=pts[i][1]/2;
      plot.style.setProperty('--x',x+'%'); plot.style.setProperty('--y',y+'%');
      plot.setAttribute('aria-valuenow',i+1);
      plot.setAttribute('aria-valuetext',dateLabel(row.dia,true)+': '+num(row.aparelhos)+' dispositivos, '+num(row.eventos)+' eventos');
      tip.classList.toggle('expanded',expanded);
      tip.innerHTML=expanded?'<b>'+dateLabel(row.dia,true)+'</b><span>Dispositivos <b>'+num(row.aparelhos)+'</b></span><span>Eventos <b>'+num(row.eventos)+'</b></span>'+(prior?'<span>'+dateLabel(data.previous[i].dia)+' <b>'+num(prior[i])+'</b></span>':''):num(values[i]);
      const half=tip.offsetWidth/2;
      tip.style.left=Math.min(plot.clientWidth-half+14,Math.max(half-14,plot.clientWidth*x/100))+'px';
      tip.style.top=expanded && y<50?'calc(var(--y) + 17px)':'calc(var(--y) - '+(tip.offsetHeight+14)+'px)';
    }
    const hover=e=>{const r=plot.getBoundingClientRect();show(Math.max(0,Math.min(rows.length-1,Math.round((e.clientX-r.left)*(rows.length-1)/r.width))),true);};
    plot.onpointermove=plot.onpointerdown=hover;
    plot.onpointerleave=e=>{if(e.pointerType==='mouse')show(peak,false);};
    plot.onblur=()=>show(peak,false);
    plot.onkeydown=e=>{
      const target={ArrowLeft:pos-1,ArrowRight:pos+1,Home:0,End:rows.length-1}[e.key];
      if(target!=null){e.preventDefault();show(Math.max(0,Math.min(rows.length-1,target)),true);}
    };
    show(peak,false);
  }
  const palette=[1,2,3,4,5].map(n=>'var(--slice'+n+')');
  function donut(){
    const list=pairs(data.categorias).filter(([,v])=>+v>0);
    const total=list.reduce((s,r)=>s+Number(r[1]),0);
    const items=list.length>5?list.slice(0,4).concat([['Outras',list.slice(4).reduce((s,r)=>s+Number(r[1]),0)]]):list;
    let start=0;
    const slices=items.map(([name,v],i)=>{
      const len=v/total*100, gap=items.length>1?Math.min(.8,len*.2):0;
      const mark=`<circle cx="60" cy="60" r="50" pathLength="100" fill="none" stroke="${palette[i]}" stroke-width="17" stroke-dasharray="${len-gap} ${100-len+gap}" stroke-dashoffset="${-start}" data-slice="${i}"/>`;
      start+=len;
      return mark;
    }).join('');
    return '<section class="card distribution"><div class="row heading"><h2>Toques por categoria</h2><button class="link" data-page="lugares" data-categories="1">Ver todas</button></div>'+
      (!total?empty():`<div class="donut">
       <div class="ring"><svg viewBox="0 0 120 120" aria-hidden="true">${slices}</svg><div><b id="sum">${num(total)}</b><small id="unit">Toques</small></div></div>
       <ul class="legend">${items.map(([name,v],i)=>`<li tabindex="0" data-slice="${i}" data-count="${+v}" aria-label="${esc(name)}, ${num(v)} toques"><i style="background:${palette[i]}"></i><span>${esc(label(name))}</span><b>${pct(100*v/total)}</b></li>`).join('')}</ul>
      </div>`)+'</section>';
  }
  function connectDonut(){
    const root=document.querySelector('.donut');
    if(!root) return;
    const total=$('sum').textContent;
    function highlight(id) {
      const el=id==null?null:root.querySelector('li[data-slice="'+id+'"]');
      $('sum').textContent=el?num(el.dataset.count):total;
      root.querySelectorAll('[data-slice]').forEach(s=>s.style.opacity=!el||s.dataset.slice===id?'1':'.42');
    }
    root.querySelectorAll('[data-slice]').forEach(item=>{
      item.onpointerenter=item.onfocus=()=>highlight(item.dataset.slice);
      item.onpointerleave=item.onblur=()=>highlight(null);
    });
  }
  const columns={intent:'Cliques',views:'Perfis',rota:'Rotas',ligar:'Ligar',salvos:'Salvos'};
  function ranking(full){
    const head=Object.entries(columns).map(([key,title])=>`<th scope="col" ${state.order===key?'aria-sort="'+(state.desc?'descending':'ascending')+'"':''}><button data-sort="${key}">${title}${state.order===key?icon('down',14):''}</button></th>`).join('');
    const rows=data.lugares.filter(l=>(!state.area || places.get(String(l.id))?.r===state.area) && match(places.get(String(l.id))?.n || l.id,full)).sort((a,b)=>(a[state.order]-b[state.order])*(state.desc?-1:1));
    const html=rows.slice(0,full?undefined:5).map((l,i)=>{
      const place=places.get(String(l.id)) || {}, name=place.n || l.id;
      const photo=place.logo || place.foto;
      const src=/^assets\/[\w./-]+$/.test(photo)?'<img loading="lazy" src="'+esc(photo)+'" alt="">':'';
      return `<tr><td><div class="place"><span class="index">${i+1}</span><span class="thumb">${icon('store',18)}${src}</span><div><b>${esc(name)}</b><small>${esc(place.r || place.g || '')}</small></div></div></td>${Object.entries(columns).map(([key,title])=>'<td data-label="'+title+'">'+num(l[key])+'</td>').join('')}</tr>`;
    }).join('');
    return html?'<table class="ranking"><thead><tr><th scope="col">Estabelecimento</th>'+head+'</tr></thead><tbody>'+html+'</tbody></table>':empty(state.term?'Nenhum lugar encontrado.':'Ainda não há visitas registradas.');
  }
  function match(s,full){
    const clean=v=>String(v).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
    return !full || clean(s).includes(clean(state.term.trim()));
  }
  function searches(full){
    const rows=data.buscas.filter(b=>match(b.termo,full) && (!full || !state.missed || b.vazias>0)).sort((a,b)=>full && state.missed?b.vazias-a.vazias:b.n-a.n);
    return rows.length?'<table class="searches"><thead><tr><th>Termo</th><th>Buscas</th><th>Sem resultado</th></tr></thead><tbody>'+rows.slice(0,full?undefined:5).map(b=>'<tr><td>'+icon('search',15)+esc(b.termo)+'</td><td>'+num(b.n)+'</td><td>'+(b.vazias?'<span class="miss">'+num(b.vazias)+'</span>':'0')+'</td></tr>').join('')+'</tbody></table>':empty('Nenhuma busca encontrada.');
  }
  function tablePanel(type,full=false){
    const stores=type==='lugares';
    const title=stores?'Desempenho por local':'Buscas frequentes';
    const field='<label class="field">'+icon('search',17)+'<input type="search" aria-label="Filtrar lista" id="filter" placeholder="'+(stores?'Buscar estabelecimento':'Filtrar termos')+'" value="'+esc(state.term)+'"></label>';
    return '<section class="card table-panel">'+(full?'<div class="row filters">'+field+(!stores?'<label><input type="checkbox" id="missed" '+(state.missed?'checked':'')+'> Só buscas sem resultado</label>':'')+'</div>':heading(title,type))+
      (stores?'<div class="scope">'+areaPicker()+'<small>Cliques = rotas + ligar. Filtro só desta tabela.</small></div>':'')+
      '<div id="'+type+'">'+(stores?ranking(full):searches(full))+'</div></section>';
  }
  function bars(title,items,kind='red'){
    return '<section class="card bars '+kind+'">'+heading(title)+(items.length?'<ul>'+items.map(([key,n])=>'<li><div class="row"><span>'+esc(label(key))+'</span><b>'+num(n)+'</b></div><div class="track"><i style="width:'+(items[0][1]?n/items[0][1]*100:0)+'%"></i></div></li>').join('')+'</ul>':empty())+'</section>';
  }
  function interactions(){
    const ev=pairs(data.por_evento).filter(r=>r[0]!=='screen').map(([k,v])=>[Object.hasOwn(events,k)?events[k]:k,v]);
    return '<div class="even">'+bars('Eventos registradas',ev)+bars('Telas mais vistas',pairs(data.telas),'violet')+'</div>';
  }
  function render(){
    setPageTitle();
    const page=state.page;
    const list=()=>tablePanel(page,true);
    $('content').onclick=null;
    const pages={
      geral:()=>overview()+tablePanel('lugares')+audience()+'<div class="split tables">'+tablePanel('buscas')+donut()+'</div>',
      publico:()=>kpis()+chart()+audience(),
      lugares:()=>list()+bars('Todas as categorias',pairs(data.categorias)),
      buscas:list,
      interacoes:()=>chart()+interactions()
    };
    $('content').innerHTML=pages[page]();
    $('export').disabled=false;
    $('clock').textContent='Atualizado às '+lastUpdate.toLocaleTimeString('pt-BR',{hour:'2-digit',minute:'2-digit'});
    drawChart(); connectDonut();
    if($('area'))$('area').onchange=e=>{state.area=e.target.value;$('lugares').innerHTML=ranking(page==='lugares');};
    if($('filter'))$('filter').oninput=e=>{state.term=e.target.value;$(page).innerHTML=page==='lugares'?ranking(true):searches(true);};
    if($('missed'))$('missed').onchange=e=>{state.missed=e.target.checked;$('buscas').innerHTML=searches(true);};
  }
  function exportCSV(){
    const m=data, p=m.nps || {};
    const s=signals(m);
    const rows=[['Período',periods[state.days]],['Rotas + ligar',s.intent],['Perfis abertos',s.views],['Buscas sem resultado',s.missed],['Dispositivos',m.aparelhos],['Hoje',m.aparelhos_hoje],['Novos dispositivos',m.novos],['Eventos',m.eventos],['Contas criadas',m.contas_novas],['Contas no total',m.contas_total],['Retenção D1 (%)',m.retorno_d1],['Retenção D7 (%)',m.retorno_d7],['NPS',p.nps],['Respostas',p.n],['Média',p.media],[],['Dia','Dispositivos','Eventos'],...m.por_dia.map(d=>[d.dia,d.aparelhos,d.eventos]),[],['Estabelecimento','Bairro',...Object.values(columns)],...m.lugares.map(l=>[places.get(String(l.id))?.n || l.id,places.get(String(l.id))?.r || '',...Object.keys(columns).map(k=>l[k])]),[],['Termo','Buscas','Sem resultado'],...m.buscas.map(b=>[b.termo,b.n,b.vazias]),[],['Categoria','Toques'],...pairs(m.categorias),[],['Tela','Visualizações'],...pairs(m.telas),[],['Ação','Quantidade'],...pairs(m.por_evento)];
    const cell=v=>{
      let s=String(v ?? '');
      if(typeof v==='string' && /^\s*[=+@-]|^[\t\r\n]/.test(s))s="'"+s;
      return '"'+s.replace(/"/g,'""')+'"';
    };
    const csv=rows.map(row=>row.map(cell).join(';')).join('\r\n');
    const url=URL.createObjectURL(new Blob(['\ufeff',csv],{type:'text/csv;charset=utf-8'}));
    const link=document.createElement('a');
    link.href=url; link.download='mesai-'+state.days+'d-'+lastUpdate.toISOString().slice(0,10)+'.csv'; link.click();
    setTimeout(()=>URL.revokeObjectURL(url),3000);
  }
  function reset(page){
    Object.assign(state,{page,series:page==='interacoes'?'eventos':'aparelhos',term:'',missed:false,area:'',order:'intent',desc:true});
  }
  function closeDrawer(){
    app.classList.remove('opened');
    if($('main'))$('main').closest('.workspace').inert=false;
  }
  app.addEventListener('error',e=>{if(e.target.closest?.('.thumb'))e.target.remove();},true);
  document.addEventListener('click',e=>{
    const b=e.target.closest('button,[data-action]');
    document.querySelectorAll('.hint[aria-expanded="true"]').forEach(el=>{if(el!==b)el.setAttribute('aria-expanded','false');});
    if(!b)return;
    const {action,page,sort,series}=b.dataset;
    if(action==='drawer'){
      if(matchMedia('(max-width: 960px)').matches){
        if(app.classList.contains('opened')){closeDrawer();$('toggle').focus();}
        else{app.classList.add('opened');document.querySelector('.workspace').inert=true;document.querySelector('#side button').focus();}
      }else {app.classList.toggle('folded');drawChart();}
    }
    if(action==='theme'){
      doc.dataset.theme=getComputedStyle(doc).colorScheme==='dark'?'light':'dark';
      try{localStorage.setItem('mesai-painel-tema',doc.dataset.theme);}catch{}
      b.outerHTML=themeButton();
    }
    if(action==='logout'){request++;data=null;sessionStorage.removeItem('mesai-painel');reset('geral');state.days=7;login();}
    if(action==='refresh')load();
    if(action==='hint')b.setAttribute('aria-expanded',String(b.getAttribute('aria-expanded')!=='true'));
    if(action==='export' && data)exportCSV();
    if(action==='password'){
      const show=$('pass').type==='password';
      $('pass').type=show?'text':'password';
      b.innerHTML=icon(show?'hidden':'eye',19);b.setAttribute('aria-label',show?'Ocultar senha':'Mostrar senha');
    }
    if(page){
      const area=state.area;
      reset(page);
      if(page==='lugares')state.area=area;
      if(b.dataset.missing)state.missed=true;
      closeDrawer();setPageTitle();if(data && page!=="usuarios" && page!=="ofertas")render();else load();
      window.scrollTo(0,0);$('main').focus({preventScroll:true});
      if(b.dataset.categories)document.querySelector('.bars')?.scrollIntoView({block:'start'});
    }
    if(sort && data){
      state.desc=state.order===sort?!state.desc:true;state.order=sort;
      $('lugares').innerHTML=ranking(state.page==='lugares');
      document.querySelector('[data-sort="'+sort+'"]').focus({preventScroll:true});
    }
    if(series && data){
      state.series=series;document.querySelectorAll('[data-series]').forEach(el=>el.setAttribute('aria-pressed',String(el===b)));drawChart();
    }
  });
  document.addEventListener('keydown',e=>{
    if(e.key==='Escape'){
      if(app.classList.contains('opened')){closeDrawer();$('toggle').focus();}
      document.querySelectorAll('.hint').forEach(el=>el.setAttribute('aria-expanded','false'));
    }
  });
  window.addEventListener('resize',()=>{
    if(innerWidth>960)closeDrawer();
    if(data)drawChart();
  });
  function login(message=''){
    app.className='';
    document.title='Entrar · Mesaí';
    app.innerHTML=`<main class="login">
      <div class="art">${cafe}</div>
      <section class="signin">
        ${themeButton()}
        <form id="form">
          ${logo}
          <h1>Painel do dono</h1><p>Entre com sua conta de administrador.</p>
          <label for="email">E-mail</label>
          <div class="field">${icon('mail',19)}<input type="email" id="email" name="e" autocomplete="username" placeholder="seu@email.com" required></div>
          <label for="pass">Senha</label>
          <div class="field">${icon('lock',19)}<input type="password" id="pass" name="p" autocomplete="current-password" placeholder="Sua senha" required>
          <button type="button" class="square" data-action="password" aria-label="Mostrar senha">${icon('eye',19)}</button></div>
          <p class="error" id="error" role="alert">${esc(message)}</p>
          <button type="submit" class="primary">Entrar no painel</button>
          <small>${icon('shield',17)}Acesso restrito à administração do Mesaí</small>
        </form>
      </section>
    </main>`;
    $('form').onsubmit=signIn;
  }
  async function signIn(e){
    e.preventDefault();
    const button=e.target.querySelector('[type="submit"]');
    button.disabled=true;button.textContent='Entrando…';$('error').textContent='';
    try{
      const res=await fetch(config.supabaseUrl+'/auth/v1/token?grant_type=password',{
        method:'POST',headers:{apikey:config.supabaseKey,'Content-Type':'application/json'},
        body:JSON.stringify({email:$('email').value.trim(),password:$('pass').value})
      });
      const session=await res.json();
      if(!res.ok || !session.access_token)throw new Error(res.status===400?'credentials':'network');
      sessionStorage.setItem('mesai-painel',JSON.stringify({access_token:session.access_token}));
      frame();load();
    }catch(err){
      $('error').textContent=err.message==='credentials'?'Confira seu e-mail e sua senha.':'Não foi possível entrar. Tente novamente.';
      button.disabled=false;button.textContent='Entrar no painel';
    }
  }
  function token(){
    try{return JSON.parse(sessionStorage.getItem('mesai-painel'))?.access_token;}catch{return null;}
  }
  async function getMetrics(days){
    const access=token();
    if(!access)throw new Error('expired');
    const res=await fetch(config.supabaseUrl+'/rest/v1/rpc/admin_metrics',{
      method:'POST',cache:'no-store',headers:{apikey:config.supabaseKey,Authorization:'Bearer '+access,'Content-Type':'application/json'},
      body:JSON.stringify({days})
    });
    if(res.status===401)throw new Error('expired');
    const m=await res.json();
    if(!res.ok)throw new Error(res.status===403||/permiss|admin/i.test(m?.message)?'denied':'network');
    return m;
  }
  const kinds={real:'Usuário real',admin:'Administrador',teste:'Teste',pendente:'A classificar'};
  function impact(users,m){
    const count=k=>users.filter(u=>u.tipo===k).length;
    const real=count('real');
    const kpi=(title,n,sub,hint)=>card('red','people',title,n,sub,hint);
    const rate=(a,b)=>m.linked&&b?a+' de '+b+' · '+pct(100*a/b):'Sem base suficiente';
    return '<section class="kpis">'+
      kpi('Usuários reais',real,count('pendente')+' a classificar','Contas marcadas como reais. As demais ficam fora dos indicadores de atividade por conta.')+
      kpi('Ativos em 7 dias',m.linked?m.a7:null,'Contas reais','Pelo menos um evento associado à conta nos últimos 7 dias.')+
      kpi('Ativos em 30 dias',m.linked?m.a30:null,'Contas reais','Pelo menos um evento associado à conta nos últimos 30 dias.')+
      kpi('Sem conta vinculada',m.linked?m.anon:null,'Dispositivos em 30 dias','Identificadores ativos sem conta vinculada em todo o histórico. Podem incluir acessos próprios e de teste.')+'</section>'+
      '<section class="card"><div class="row heading"><h2>Retenção semanal</h2><strong style="color:var(--accent)">'+rate(m.returned,m.base)+'</strong></div><small>Contas reais ativas nos 7 dias anteriores que voltaram nos últimos 7 dias.</small>'+
      '<div class="row heading" style="margin-top:12px"><h2>Conversão em 7 dias</h2><strong style="color:var(--accent)">'+rate(m.converted,m.eligible)+'</strong></div><small>Dispositivos novos com primeira visita anônima entre 37 e 7 dias atrás e atividade de uma nova conta real no mesmo dispositivo em até 7 dias. Exclui aparelhos ligados a contas não classificadas ou internas.</small></section>';
  }
  async function loadUsers(change={},filters={}){
    const id=++request;
    data=null;
    $('clock').textContent='Atualizando…';
    $('content').innerHTML='<div role="status" class="status"><span class="loader"></span>Carregando cadastros…</div>';
    const access=token();
    try{
      if(!access)throw Error('expired');
      const res=await fetch(config.supabaseUrl+'/rest/v1/rpc/admin_publico',{
        method:'POST',cache:'no-store',headers:{apikey:config.supabaseKey,Authorization:'Bearer '+access,'Content-Type':'application/json'},body:JSON.stringify(change)
      });
      if(res.status===401||res.status===403)throw Error('expired');
      if(!res.ok)throw Error();
      const {users,metrics}=await res.json();
      if(id!==request)return;
      if(!Array.isArray(users))throw Error();
      $('clock').textContent='Atualizado às '+new Date().toLocaleTimeString('pt-BR',{hour:'2-digit',minute:'2-digit'});
      const devices=u=>(u.dispositivos||'Não identificado').split(', ');
      const options=[...new Set(users.flatMap(devices))].sort();
      $('content').innerHTML=`
        ${impact(users,metrics)}
        <section class="card table-panel" id="accounts">
          <div class="row filters"><small role="status">${change.p_account?'Classificação salva. ':''}Atividade exige um evento vinculado à conta. Classificar não altera permissões. As outras abas mostram o tráfego total.</small></div>
          <div class="row heading"><h2>Cadastros</h2><span id="accountTotal" role="status"></span></div>
          <div class="row filters">
            <label class="field" style="flex:1 1 240px">${icon('search',18)}<input style="min-width:0" id="accountQuery" type="search" autocomplete="off" aria-label="Buscar por nome ou e-mail" placeholder="Buscar por nome ou e-mail"></label>
            <label class="period">${icon('user',18)}<select id="kindFilter" aria-label="Classificação"><option value="">Todas as contas</option>${Object.entries(kinds).map(([k,v])=>'<option value="'+k+'">'+v+'</option>').join('')}</select>${icon('down',16)}</label>
            <label class="period" style="height:46px;max-width:100%">${icon('people',18)}<select id="accountDevice" aria-label="Dispositivo"><option value="">Todos os dispositivos</option>${options.map(o=>'<option>'+esc(o)+'</option>').join('')}</select>${icon('down',16)}</label>
          </div>
          <div id="accountRows"></div>
          <div class="row filters" id="accountPages"></div>
        </section>
        <small style="color:var(--muted)">Horário de Maceió. Os dispositivos correspondem aos sistemas identificados nas sessões disponíveis. Sessões antigas podem não aparecer.</small>`;
      const norm=s=>String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
      const paint=(index=0)=>{
        const term=norm($('accountQuery').value.trim()), device=$('accountDevice').value;
        const matches=users.filter(u=>(!$('kindFilter').value||u.tipo===$('kindFilter').value)&&(!device||devices(u).includes(device))&&norm([u.nome,u.email].join(' ')).includes(term));
        const count=matches.length, pages=Math.ceil(count/20);index=Math.max(0,Math.min(index,pages-1));
        $('accountTotal').textContent=count===users.length?count+(count===1?' conta':' contas'):count+' de '+users.length;
        $('accountRows').innerHTML=matches.slice(index*20,index*20+20).map(u=>`
          <article style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,175px),1fr));gap:14px;padding:18px var(--pad);border-top:1px solid var(--border);font-size:.875rem;overflow-wrap:anywhere">
            <div><strong>${esc(u.nome||'Nome não informado')}</strong><div style="color:var(--muted);margin-top:4px">${esc(u.email||'Sem e-mail')}</div></div>
            ${[['Dispositivos',devices(u).join(', ')],['Cadastro',u.cadastro],['Último login',u.ultimo_login||'Sem login registrado']].map(([l,v])=>'<div><small style="display:block;color:var(--muted);margin-bottom:4px">'+l+'</small>'+esc(v)+'</div>').join('')}
            <label><small>Classificação</small><select class="kind" data-account="${esc(u.id)}" aria-label="Classificação de ${esc(u.nome)}">${Object.entries(kinds).map(([k,v])=>'<option value="'+k+'"'+(u.tipo===k?' selected':'')+'>'+v+'</option>').join('')}</select></label>
          </article>`).join('')||'<div class="empty">Nenhum cadastro encontrado.</div>';
        $('accountPages').innerHTML=pages>1?'<button id="prevUser" class="link">Anterior</button><span>'+(index+1)+' de '+pages+'</span><button id="nextUser" class="link">Próxima</button>':'';
        $('accountRows').onchange=e=>{
          const input=e.target;
          if(!input.dataset.account||id!==request)return;
          loadUsers({p_account:input.dataset.account,p_kind:input.value},{term:$('accountQuery').value,device,kind:$('kindFilter').value,index});
        };
        if(pages>1){
          $('prevUser').disabled=index===0;$('nextUser').disabled=index+1===pages;
          $('prevUser').onclick=()=>paint(index-1);$('nextUser').onclick=()=>paint(index+1);
        }
      };
      $('accountQuery').oninput=$('accountDevice').onchange=()=>paint();
      $('kindFilter').onchange=()=>paint();
      $('accountQuery').value=filters.term||'';
      $('accountDevice').value=filters.device||'';
      $('kindFilter').value=filters.kind||'';
      paint(filters.index||0);
    }catch(e){
      if(id!==request)return;
      if(e.message==='expired'){sessionStorage.removeItem('mesai-painel');reset('geral');login('Entre novamente com a conta administrativa.');return;}
      $('clock').textContent='Falha na atualização';
      $('content').innerHTML='<div class="card status" role="alert">Não foi possível consultar os cadastros.<button class="link" data-action="refresh">Tentar novamente</button></div>';
    }
  }
  // Ofertas das lojas: destaque patrocinado e cupom. Nada aparece no app com a chave desligada.
  const semana=['Dom','Seg','Ter','Qua','Qui','Sex','Sáb'];
  const dmy=d=>String(d||'').split('-').reverse().join('/');
  const hojeMcz=()=>new Intl.DateTimeFormat('en-CA',{timeZone:'America/Maceio'}).format(new Date());
  const offerState=(o,on)=>o.fim<hojeMcz()?'Encerrada':!o.ativa?'Pausada':!on?'Pronta, com a chave desligada':o.no_ar?'No ar agora':o.inicio>hojeMcz()?'Começa em '+dmy(o.inicio):'Fora do dia ou horário';
  const report=o=>'Resultado no Mesaí: '+o.nome+'\nPeríodo: '+dmy(o.inicio)+' a '+dmy(o.fim)+(o.titulo?'\nOferta: '+o.titulo:'')+'\n\nAparelhos que viram: '+num(o.viram)+'\nAparelhos que abriram: '+num(o.abriram)+'\nTocaram em rota, telefone ou WhatsApp no período: '+num(o.contato)+(o.titulo?'\nCupons pegos: '+num(o.pegaram)+'\nCupons usados: '+num(o.usaram):'')+'\n\nToques não confirmam visita. Cupom usado, sim.';
  async function loadOffers(change={},said=''){
    const id=++request;
    data=null;
    $('clock').textContent='Atualizando…';
    if(!change.acao)$('content').innerHTML='<div role="status" class="status"><span class="loader"></span>Carregando ofertas…</div>';
    const access=token();
    try{
      if(!access)throw Error('expired');
      const res=await fetch(config.supabaseUrl+'/rest/v1/rpc/painel_ofertas',{
        method:'POST',cache:'no-store',headers:{apikey:config.supabaseKey,Authorization:'Bearer '+access,'Content-Type':'application/json'},body:JSON.stringify({p:change})
      });
      if(res.status===401||res.status===403)throw Error('expired');
      const r=await res.json();
      if(!res.ok)throw Error(/oferta_com_cupons/.test(r?.message)?'Esta oferta já tem cupons pegos. Pause em vez de apagar.':/check constraint|not-null|invalid input|date/.test(r?.message)?'Confira os campos: título de 3 a 32 letras, condição de 3 a 80 e fim depois do início.':'');
      if(id!==request)return true;
      $('clock').textContent='Atualizado às '+new Date().toLocaleTimeString('pt-BR',{hour:'2-digit',minute:'2-digit'});
      paintOffers(r,said);
      return true;
    }catch(e){
      if(id!==request)return false;
      if(e.message==='expired'){sessionStorage.removeItem('mesai-painel');reset('geral');login('Entre novamente com a conta administrativa.');return false;}
      $('clock').textContent='Falha na atualização';
      const msg=e.message&&!/fetch|JSON/i.test(e.message)?e.message:'Não foi possível salvar ou carregar as ofertas. Tente de novo.';
      if($('offerSaid')){$('offerSaid').textContent=msg;$('offerSaid').scrollIntoView({block:'center'});document.querySelectorAll('#content button').forEach(b=>b.disabled=false);}
      else $('content').innerHTML='<div class="card status" role="alert">'+esc(msg)+'<button class="link" data-action="refresh">Tentar novamente</button></div>';
      return false;
    }
  }
  function paintOffers(r,said){
    const list=r.ofertas, on=r.ligado;
    const shops=[...places.values()].filter(p=>p.pub).sort((a,b)=>a.n.localeCompare(b.n));
    const f=(name,label,input,hint='')=>'<label class="of-f"><span>'+label+'</span><span class="field">'+input+'</span>'+(hint?'<small>'+hint+'</small>':'')+'</label>';
    $('content').innerHTML=`
      <section class="card of-key"><div><h2>Ofertas no app: ${on?'ligadas':'desligadas'}</h2><small>${on?'As ofertas ativas aparecem para todo mundo, dentro do dia e horário de cada uma.':'Ninguém vê nada. Você pode cadastrar e deixar tudo pronto antes de ligar.'}</small></div>
        <button class="primary" id="offerKey">${on?'Desligar':'Ligar ofertas'}</button></section>
      <p class="of-said" id="offerSaid" role="status">${esc(said)}</p>
      <section class="card table-panel"><div class="row heading"><h2>Ofertas cadastradas</h2><span>${list.length||''}</span></div>
        ${list.map(o=>`<article class="of-row"><div class="of-top"><div><strong>${esc(o.nome)}</strong><small>${esc(o.titulo?o.titulo+(o.condicao?' '+o.condicao:''):'Só destaque, sem cupom')}</small></div><span class="of-st${o.no_ar?' on':''}">${offerState(o,on)}</span></div>
          <small>${dmy(o.inicio)} a ${dmy(o.fim)}${o.dias?' · '+o.dias.map(d=>semana[d]).join(', '):''}${o.ate?' · até '+o.ate:''}${o.limite?' · limite de '+num(o.limite)+' cupons':''}${o.destaque?' · com destaque na busca':''} · autorizado por ${esc(o.autorizado_por)}</small>
          <dl>${[['Viram',o.viram],['Abriram',o.abriram],['Rota ou contato',o.contato],...(o.titulo?[['Pegaram',o.pegaram],['Usaram',o.usaram]]:[])].map(([l,v])=>'<div><dt>'+l+'</dt><dd>'+num(v)+'</dd></div>').join('')}</dl>
          <div class="of-act"><button class="link" data-of="ativa" data-id="${o.id}">${o.ativa?'Pausar':'Ativar'}</button><button class="link" data-of="editar" data-id="${o.id}">Editar</button><button class="link" data-of="copiar" data-id="${o.id}">Copiar resultado</button>${o.pegaram?'':'<button class="link" data-of="apagar" data-id="'+o.id+'">Apagar</button>'}</div></article>`).join('')||'<div class="empty">'+icon('ticket',28)+'Nenhuma oferta ainda. Cadastre a primeira abaixo.</div>'}
      </section>
      <section class="card"><h2 id="offerTitle">Nova oferta</h2><form id="offerForm" class="of-form"><input type="hidden" name="id">
        ${f('lugar','Loja','<select name="lugar" required><option value="">Escolha a loja</option>'+shops.map(p=>'<option value="'+esc(p.id)+'">'+esc(p.n)+' ('+esc(p.g)+')</option>').join('')+'</select>')}
        ${f('autorizado_por','Quem autorizou na loja','<input name="autorizado_por" required minlength="2" maxlength="80" autocomplete="off" placeholder="Nome e cargo">','Fica só no painel.')}
        ${f('titulo','Oferta do cupom','<input name="titulo" minlength="3" maxlength="32" autocomplete="off" placeholder="Sobremesa grátis">','Vazio = só destaque. Não ofereça bebida alcoólica: o app aceita contas a partir de 13 anos.')}
        ${f('condicao','Condição','<input name="condicao" minlength="3" maxlength="80" autocomplete="off" placeholder="na compra de 1 pizza grande">')}
        ${f('inicio','Começa em','<input type="date" name="inicio" required>')}
        ${f('fim','Termina em','<input type="date" name="fim" required>')}
        ${f('ate','Vale até que horas','<input type="time" name="ate">','Vazio = o dia todo.')}
        ${f('limite','Limite de cupons','<input type="number" name="limite" min="1" max="100000" inputmode="numeric" placeholder="Sem limite">')}
        <fieldset><legend>Dias da semana</legend>${semana.map((d,i)=>'<label><input type="checkbox" name="dias" value="'+i+'" checked>'+d+'</label>').join('')}</fieldset>
        <label class="of-ck"><input type="checkbox" name="destaque" checked>Aparecer primeiro na categoria, com a etiqueta “Patrocinado”</label>
        <div class="of-act"><button class="primary" type="submit">Salvar pausada</button><button class="link" type="button" id="offerCancel" hidden>Cancelar edição</button></div></form></section>`;
    const form=$('offerForm'), el=form.elements;
    const clear=()=>{form.reset();el.id.value='';el.lugar.disabled=false;el.inicio.value=hojeMcz();$('offerTitle').textContent='Nova oferta';$('offerCancel').hidden=true;form.querySelector('.primary').textContent='Salvar pausada';};
    clear();
    $('offerCancel').onclick=clear;
    form.onsubmit=e=>{
      e.preventDefault();
      const dias=[...form.querySelectorAll('[name=dias]:checked')].map(x=>+x.value), say=m=>{$('offerSaid').textContent=m;$('offerSaid').scrollIntoView({block:'center'});};
      if(!dias.length)return say('Marque pelo menos um dia da semana.');
      if(el.fim.value<el.inicio.value)return say('A data de término precisa ser depois do início.');
      if(!el.titulo.value.trim()&&!el.destaque.checked)return say('Escreva a oferta do cupom ou marque o destaque.');
      if(el.titulo.value.trim()&&!el.condicao.value.trim())return say('Escreva a condição do cupom, para não dar confusão no caixa.');
      form.querySelector('.primary').disabled=true;
      loadOffers({acao:'salvar',id:el.id.value,lugar:el.lugar.value,titulo:el.titulo.value,condicao:el.condicao.value,inicio:el.inicio.value,fim:el.fim.value,dias,ate:el.ate.value,limite:el.limite.value,destaque:el.destaque.checked,autorizado_por:el.autorizado_por.value},el.id.value?'Oferta atualizada.':'Oferta salva, ainda pausada. Confira e toque em Ativar.');
    };
    $('offerKey').onclick=e=>{
      if(!on&&!confirm('Antes de ligar, confirme:\n\n1. No Play Console, "Contém anúncios" está marcado como Sim.\n2. A loja autorizou a oferta por escrito.\n\nLigar as ofertas para todo mundo agora?'))return;
      e.target.disabled=true;loadOffers({acao:'chave',ligado:!on},on?'Ofertas desligadas. Ninguém vê mais nada no app.':'Ofertas ligadas.');
    };
    $('content').onclick=async e=>{
      const b=e.target.closest('[data-of]');if(!b)return;
      const o=list.find(x=>x.id===b.dataset.id);if(!o)return;
      if(b.dataset.of==='ativa'){b.disabled=true;loadOffers({acao:'ativa',id:o.id,ativa:!o.ativa},o.ativa?'Oferta pausada.':on?'Oferta ativada.':'Oferta ativada. Ela só aparece quando você ligar as ofertas.');}
      if(b.dataset.of==='apagar'&&confirm('Apagar a oferta de '+o.nome+'?')){b.disabled=true;loadOffers({acao:'apagar',id:o.id},'Oferta apagada.');}
      if(b.dataset.of==='copiar'){try{await navigator.clipboard.writeText(report(o));b.textContent='Copiado';}catch{$('offerSaid').textContent=report(o);}}
      if(b.dataset.of==='editar'){
        clear();el.id.value=o.id;el.lugar.value=o.lugar;el.lugar.disabled=true;
        ['titulo','condicao','inicio','fim','ate','limite','autorizado_por'].forEach(k=>el[k].value=o[k]??'');
        el.destaque.checked=o.destaque;form.querySelectorAll('[name=dias]').forEach(x=>x.checked=!o.dias||o.dias.includes(+x.value));
        $('offerTitle').textContent='Editar oferta de '+o.nome;$('offerCancel').hidden=false;form.querySelector('.primary').textContent='Salvar mudanças';
        $('offerTitle').scrollIntoView({block:'start'});el.titulo.focus({preventScroll:true});
      }
    };
  }
  async function load(){
    if(state.page==='usuarios')return loadUsers();
    if(state.page==='ofertas')return loadOffers();
    const id=++request;
    data=null;
    $('export').disabled=true;
    $('clock').textContent='Atualizando…';
    $('content').innerHTML='<div class="status" role="status"><span class="loader"></span>Carregando métricas…</div>';
    try{
      const days=state.days;
      const m=await getMetrics(days);
      if(id!==request)return;
      if(!m || typeof m!=='object')throw Error('network');
      data={...m,por_dia:(m.por_dia||[]).slice().sort((a,b)=>String(a.dia).localeCompare(String(b.dia))),previous:[],lugares:(m.lugares||[]).map(l=>({...l,intent:Number(l.rota||0)+Number(l.ligar||0)})),buscas:m.buscas||[]};
      lastUpdate=new Date();
      render();
      if(days===7 || days===30){
        getMetrics(days*2).then(wide=>{
          if(id!==request || !data || !data.por_dia.length)return;
          data.previous=(wide.por_dia||[]).filter(d=>d.dia<data.por_dia[0].dia)
            .sort((a,b)=>a.dia.localeCompare(b.dia)).slice(-days);
          drawChart();
        }).catch(()=>{}); // A comparação é opcional.
      }
    }catch(err){
      if(id!==request)return;
      data=null;
      if(err.message==='expired' || err.message==='denied'){
        sessionStorage.removeItem('mesai-painel');
        login(err.message==='expired'?'Sessão expirada. Entre novamente.':'Acesso restrito à administração.');
        return;
      }
      $('clock').textContent='Falha na atualização';
      $('content').innerHTML='<div role="alert" class="card status">Não foi possível carregar as métricas.<button class="link" data-action="refresh">Tentar novamente</button></div>';
    }
  }
  if(token()){frame();load();}else login();
})();

