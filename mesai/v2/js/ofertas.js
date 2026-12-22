/* Ofertas das lojas: destaque patrocinado na busca e cupom. A chave geral fica no banco (Painel > Ofertas) e nasce
   DESLIGADA; desligada, este arquivo não mostra nada. O servidor decide se a oferta vale e se o cupom pode ser usado.
   Regras: sempre com a etiqueta "Patrocinado", um destaque por lista, só lugar aberto, e pagar não muda avaliação. */
(function(){
 if(typeof API==='undefined'||!API.ofertas)return;
 var ON=false,L=[],UID=null,QUANDO=0,VISTO={},ESCOLHA={},ABERTO=null,CONFIRMA=false;
 var TK='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 9V6.5A1.5 1.5 0 0 1 4.5 5h15A1.5 1.5 0 0 1 21 6.5V9a3 3 0 0 0 0 6v2.5a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 17.5V15a3 3 0 0 0 0-6Z"/><path d="M14.5 5v2.5m0 3v3m0 3V19"/></svg>';
 var INF='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 7.8v.1"/></svg>';
 var SEM=['domingo','segunda','terça','quarta','quinta','sexta','sábado'];
 function uid(){try{var u=API.user();return u&&u.id||null}catch(e){return null}}
 function lugar(o){var p=byId(o.lugar);return p&&visible(p)?p:null}
 function achar(id){return L.filter(function(o){return o.id===id})[0]}
 function hora(h){return h?h.replace(/^0/,'').replace(/:00$/,'h').replace(':','h'):''}
 function hoje(){return new Intl.DateTimeFormat('en-CA',{timeZone:'America/Maceio'}).format(new Date())}
 function noHorario(o){if(o.fim<hoje())return false;var a=agoraMcz();if(o.dias&&o.dias.indexOf(a.d)<0)return false;if(!o.ate)return true;var x=o.ate.split(':');return a.m<+x[0]*60+ +x[1]}
 function dia(d){var x=d.split('-');return x[2]+'/'+x[1]}
 function prazo(o){return o.ate?'hoje, até '+hora(o.ate):o.fim===hoje()?'só hoje':'até '+dia(o.fim)}
 function maius(s){s=String(s||'');return s.charAt(0).toUpperCase()+s.slice(1)}
 function minus(s){s=String(s||'');return s.charAt(0).toLowerCase()+s.slice(1)}
 function temCupom(o){return !!(o.titulo&&noHorario(o)&&lugar(o)&&(o.meu||!o.acabou))}
 function usado(o){return !!(o.meu&&o.meu.usado_em)}
 function conta(nome,o){try{mTrack(nome,o.lugar,o.id)}catch(e){}}
 // Só conta como "viu" quando metade do anúncio apareceu na tela, uma vez por abertura do app
 var OLHO=typeof IntersectionObserver==='undefined'?null:new IntersectionObserver(function(l){l.forEach(function(x){if(!x.isIntersecting)return;OLHO.unobserve(x.target);var o=achar(x.target.dataset.ofv);if(o&&!VISTO[o.id]){VISTO[o.id]=1;conta('oferta_view',o)}})},{threshold:.5});
 function vigiar(raiz){if(OLHO)raiz.querySelectorAll('[data-ofv]').forEach(function(x){OLHO.observe(x)})}
 function busca(){UID=uid();QUANDO=Date.now();return API.ofertas().then(function(r){var antes=ON;ON=!!(r&&r.ligado===true);L=ON&&Array.isArray(r.ofertas)?r.ofertas:[];if(ON||antes)pinta()},function(){})}
 function pinta(){renderSections();if(!$('list').hidden)renderSearch()}
 function confere(){if(ON&&uid()!==UID)busca()}

 /* Início: fileira "Ofertas" */
 var rs=renderSections;renderSections=function(){rs.apply(null,arguments);if(!ON)return;confere();
  var l=L.filter(function(o){return temCupom(o)&&!usado(o)&&inBairro(lugar(o))}).sort(function(a,b){return (openNow(lugar(b))===true)-(openNow(lugar(a))===true)}).slice(0,8);if(!l.length)return;
  var h='<section class="section hsec oft-sec"><div class="section-head"><div><h2>Ofertas de hoje</h2><p>Pegue o cupom e use no local</p><button type="button" class="oft-tag" data-oftinfo>Patrocinado'+INF+'</button></div></div><div class="hrow">'
   +l.map(function(o){var p=lugar(o);return '<button type="button" class="oft-tk oft-h" data-oft="'+esc(o.id)+'" data-ofv="'+esc(o.id)+'"><img src="'+esc(mini(pic(p)))+'" alt="" loading="lazy" decoding="async"><span class="tx"><b>'+esc(o.titulo)+'</b><small>'+esc(minus(o.condicao))+'</small><i>'+esc(dn(p))+' · '+esc(o.ate?'até '+hora(o.ate):prazo(o))+'</i></span></button>'}).join('')+'</div></section>';
  var c=$('catSections'),dx=c.querySelector('.dxcard');if(dx)dx.insertAdjacentHTML('beforebegin',h);else c.insertAdjacentHTML('afterbegin',h);vigiar(c)};

 /* Busca: um destaque por categoria, sempre o próprio card do lugar, sem repetir na lista */
 var rb=renderSearch;renderSearch=function(){rb.apply(null,arguments);if(!ON||S.mode==='map'||S.q||S.cat==='Tudo')return;
  var c=L.filter(function(o){var p=lugar(o);return o.destaque&&p&&p.g===S.cat&&noHorario(o)&&inBairro(p)&&match(p)&&openNow(p)===true});if(!c.length)return;
  var o=c.filter(function(x){return x.id===ESCOLHA[S.cat]})[0]||c[Math.floor(Math.random()*c.length)];ESCOLHA[S.cat]=o.id;
  var li=$('list'),b=[].filter.call(li.querySelectorAll('.cw [data-open]'),function(x){return x.dataset.open===o.lugar})[0],k=b&&b.closest('.cw');if(!k)return;
  k.classList.add('oft-card');k.dataset.ofv=o.id;b.dataset.ofo=o.id;var t=k.querySelector('.ptitle');if(t)t.insertAdjacentHTML('beforebegin','<span class="oft-tag">Patrocinado</span>');
  if(temCupom(o)&&!usado(o))k.insertAdjacentHTML('beforeend','<button type="button" class="oft-strip" data-oft="'+esc(o.id)+'">'+TK+'<span>'+esc(o.titulo)+'</span><em>'+(o.meu?'Ver cupom':'Pegar cupom')+'</em></button>');
  li.prepend(k);vigiar(li)};

 /* Página do lugar */
 var od=openDetail;openDetail=function(id){od.apply(null,arguments);if(!ON)return;confere();bilhete(id)};
 function bilhete(id){var d=$('detail'),v=d.querySelector('.oft-d');if(v)v.remove();var o=L.filter(function(x){return x.lugar===id&&temCupom(x)})[0],st=d.querySelector('.dstats');if(!o||!st)return;
  st.insertAdjacentHTML('afterend','<button type="button" class="oft-tk oft-d" data-oft="'+esc(o.id)+'" data-ofv="'+esc(o.id)+'"><span class="tx"><small class="up">Cupom do Mesaí · Patrocinado</small><b class="bn">'+esc(o.titulo)+'</b><span>'+esc(maius(o.condicao))+'. '+esc(maius(prazo(o)))+'.</span></span><span class="go">'+TK+(usado(o)?'Usado':o.meu?'Ver cupom':'Pegar cupom')+'</span></button>');vigiar(d)}

 /* Tela do cupom: abre por cima da página do lugar e, ao fechar, volta para ela */
 function folha(t,h){var ov=$('infoOverlay');if(!ov.classList.contains('open'))lastFocus=document.activeElement;$('infoHead').textContent=t;$('infoBody').innerHTML=h;ov.classList.add('open','oft-top');var s=ov.querySelector('.sheet');if(s)s.scrollTop=0;ov.querySelector('.close').focus()}
 function fechar(){ABERTO=null;CONFIRMA=false;$('infoOverlay').classList.remove('open','oft-top');if(lastFocus&&lastFocus.focus)lastFocus.focus()}
 var os=openSheet;openSheet=function(){ABERTO=null;$('infoOverlay').classList.remove('oft-top');return os.apply(null,arguments)};
 var co=closeOverlays;closeOverlays=function(){ABERTO=null;$('infoOverlay').classList.remove('oft-top');return co.apply(null,arguments)};
 function cupom(o){var p=lugar(o),k=o.meu,u=usado(o),n=esc(dn(p)),det=$('detailOverlay').classList.contains('open'),dt=u?new Date(k.usado_em):null,
   fh=u?new Intl.DateTimeFormat('pt-BR',{hour:'2-digit',minute:'2-digit',timeZone:'America/Maceio'}).format(dt):'',fd=u?new Intl.DateTimeFormat('en-CA',{timeZone:'America/Maceio'}).format(dt):'';
  folha(u?'Cupom usado':'Seu cupom','<div class="oft-cp'+(u?' us':'')+'"><img src="'+esc(pic(p))+'" alt=""><div class="a"><small>'+n+'</small><b>'+esc(o.titulo)+'</b><span>'+esc(maius(o.condicao))+', para comer no local.</span></div><div class="c"><div><small>Código</small><strong>'+esc(k.codigo)+'</strong></div><div class="r"><small>'+(u?'Usado '+(fd===hoje()?'hoje':'em '+dia(fd)):'Vale até')+'</small><strong>'+(u?fh:(o.fim===hoje()?'hoje':dia(o.fim))+(o.ate?', '+hora(o.ate):''))+'</strong></div></div></div>'
   +(u?'<p class="oft-r">Bom apetite! Este cupom não pode ser usado de novo.</p><button type="button" class="btn block oft-b" data-oftx>Fechar</button>'
    :CONFIRMA?'<p class="oft-r oft-q"><b>O atendente está vendo esta tela?</b> Depois de confirmar, o cupom não vale mais.</p><button type="button" class="btn block" data-oftusa="'+esc(o.id)+'">Confirmar uso</button><button type="button" class="btn ghost block oft-b2" data-oftn>Ainda não</button>'
    :'<ol class="oft-s"><li><span>Peça e coma no local.</span></li><li><span>Mostre esta tela antes de pagar.</span></li><li><span>O atendente confere o código e toca no botão.</span></li></ol><button type="button" class="btn block" data-oftc>Usar agora</button>'+(det?'':'<button type="button" class="btn ghost block oft-b2" data-oftp="'+esc(p.id)+'">Ver o lugar</button>')
     +'<p class="oft-r">1 cupom por pessoa. Não soma com outras promoções.'+(o.dias?' Vale só em: '+o.dias.map(function(d){return SEM[d]}).join(', ')+'.':'')+' A oferta é de '+n+', que paga para anunciar no Mesaí.</p>'))}
 function falhou(e,o){var m=String(e&&e.message||'');
  if(/sem_conta|JWT/.test(m)||e&&(e.status===401||e.status===403)){fechar();if(window.pedirConta&&pedirConta('Entre na sua conta para pegar o cupom'))toast('Não deu para confirmar sua conta. Saia e entre de novo.');return}
  if(/esgotado/.test(m)){fechar();toast('Não há mais cupons desta oferta.');busca()}
  else if(/encerrado|nao_encontrado/.test(m)){fechar();toast('Esta oferta não está mais valendo.');busca()}
  else{if(o&&o.meu)cupom(o);else fechar();toast('Não deu para conectar. Confira a internet e tente de novo.')}}
 function depois(o){var d=$('detailOverlay').classList.contains('open')&&$('detail').querySelector('.oft-d');if(d)bilhete(o.lugar);renderSections();if(!$('list').hidden)renderSearch()}
 function abrir(id){var o=achar(id);if(!o||!lugar(o))return;conta('oferta_open',o);
  var vai=function(){o=achar(id)||o;ABERTO=id;CONFIRMA=false;if(o.meu){cupom(o);return}
   folha('Seu cupom','<p class="oft-w" role="status">Pegando seu cupom…</p>');
   API.cupomPegar(id).then(function(r){o.meu=r;depois(o);if(ABERTO===id)cupom(o)}).catch(function(e){falhou(e,o)})};
  if(window.pedirConta)pedirConta('Crie sua conta para pegar o cupom',function(){busca().then(vai)});else vai()}
 function usar(id,b){var o=achar(id);if(!o||b.disabled)return;b.disabled=true;b.textContent='Confirmando…';
  API.cupomUsar(id).then(function(r){o.meu=r;CONFIRMA=false;depois(o);cupom(o);if(r.ja_usado)toast('Este cupom já tinha sido usado.')}).catch(function(e){CONFIRMA=false;falhou(e,o)})}
 document.addEventListener('click',function(e){var t=e.target;if(!t.closest)return;
  var fo=t.closest('[data-ofo]');if(fo){var x=achar(fo.dataset.ofo);if(x)conta('oferta_open',x);return}
  var ov=$('infoOverlay'),top=ov.classList.contains('oft-top');
  if(top&&ov.contains(t)&&(t===ov||t.closest('[data-close],[data-oftx]'))){e.preventDefault();e.stopPropagation();fechar();return}
  var b=t.closest('[data-oft],[data-oftc],[data-oftn],[data-oftusa],[data-oftp],[data-oftinfo]');if(!b)return;e.preventDefault();e.stopPropagation();var d=b.dataset;
  if(d.oft)abrir(d.oft);else if(d.oftusa)usar(d.oftusa,b);
  else if(d.oftc!==undefined||d.oftn!==undefined){CONFIRMA=d.oftc!==undefined;var o=achar(ABERTO);if(o)cupom(o)}
  else if(d.oftp){fechar();openDetail(d.oftp)}
  else folha('Por que aparece "Patrocinado"?','<p class="sheet-copy">O lugar paga para aparecer aqui. Isso não muda a avaliação, não apaga comentário e não usa seus dados pessoais para escolher o que você vê.</p><button type="button" class="btn block" data-oftx>Entendi</button>')},true);
 document.addEventListener('visibilitychange',function(){if(document.visibilityState==='visible'&&Date.now()-QUANDO>600000)busca()});
 window.OFERTAS={busca:busca,ligado:function(){return ON}};
 busca();
})();
