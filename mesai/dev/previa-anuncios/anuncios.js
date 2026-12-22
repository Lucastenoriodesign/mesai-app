/* PRÉVIA: destaque patrocinado e cupom, encaixados no app real com lojas FICTÍCIAS.
   Não é carregado pelo app publicado. Ver README.md desta pasta. */
(function(){
 var TK='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 9V6.5A1.5 1.5 0 0 1 4.5 5h15A1.5 1.5 0 0 1 21 6.5V9a3 3 0 0 0 0 6v2.5a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 17.5V15a3 3 0 0 0 0-6Z"/><path d="M14.5 5v2.5m0 3v3m0 3V19"/></svg>';
 var IN='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 7.8v.1"/></svg>';
 var tag='<span class="ad-tag">Patrocinado'+IN+'</span>';
 var dias=[{d:[0,1,2,3,4,5,6],a:'00:00',f:'23:59'}];
 var L=[
  {id:'modelo-1',n:'Pizzaria Modelo',g:'Pizzarias',c:'Pizzaria',r:'Serraria',e:'Rua de Exemplo, 100, Serraria, Maceió - AL',d:'Pizza de forno a lenha para comer no salão',pub:true,pr:[40,60],h:dias,tags:['pizza'],dif:['grupo','cartao'],fotos:['previa/pizza.webp','previa/pizza-b.webp','previa/sobremesa.webp'],foto:'previa/pizza.webp',lat:null,lng:null},
  {id:'modelo-2',n:'Burger Modelo',g:'Hamburguerias',c:'Hamburgueria',r:'Antares',pub:true,e:'Rua de Exemplo, 200',d:'',h:dias,fotos:['previa/burger.webp'],foto:'previa/burger.webp'},
  {id:'modelo-3',n:'Açaí Modelo',g:'Açaíterias',c:'Açaíteria',r:'Graciliano Ramos',pub:true,e:'Rua de Exemplo, 300',d:'',h:dias,fotos:['previa/acai.webp'],foto:'previa/acai.webp'}];
 var C={'modelo-1':{b:'Sobremesa grátis',q:'na compra de 1 pizza grande',ate:'22h',cod:'MESA 4821',img:'previa/sobremesa.webp'},'modelo-2':{b:'Batata grátis',q:'no combo com bebida',ate:'23h',cod:'MESA 1937'},'modelo-3':{b:'2 adicionais grátis',q:'no copo de 500 ml',ate:'21h',cod:'MESA 6054'}};
 L.forEach(function(p){places.push(p)});
 // os modelos só aparecem nos espaços de anúncio, nunca na lista normal
 var pp=pubPlaces;pubPlaces=function(){return pp().filter(function(p){return p.id.indexOf('modelo-')!==0})};
 var rs=renderSections;renderSections=function(){rs();var h='<section class="section hsec ofs"><div class="section-head"><div><h2>Ofertas de hoje</h2><p>Pegue o cupom e use no local · '+tag+'</p></div></div><div class="hrow">'+L.map(function(p){var c=C[p.id];return '<button type="button" class="tk of" data-cupom="'+p.id+'"><img src="'+(c.img||p.foto)+'" alt=""><span class="tx"><b>'+c.b+'</b><small>'+c.q+'</small><i>'+p.n+' · até '+c.ate+'</i></span></button>'}).join('')+'</div></section>';
  var dx=document.querySelector('#catSections .dxcard');if(dx)dx.insertAdjacentHTML('beforebegin',h)};
 var rb=renderSearch;renderSearch=function(){rb();if(S.cat!=='Pizzarias'||S.mode==='map'||S.q)return;var p=L[0],d=document.createElement('div');d.innerHTML=placeCard(p);var k=d.firstElementChild;k.classList.add('ad');var n=k.querySelector('.ptitle');n.insertAdjacentHTML('beforebegin',tag);
  k.insertAdjacentHTML('beforeend','<button type="button" class="ad-strip" data-cupom="'+p.id+'">'+TK+'<span>'+C[p.id].b+'</span><em>Pegar cupom</em></button>');document.getElementById('list').prepend(k)};
 var od=openDetail;openDetail=function(id){od(id);var c=C[id];if(!c)return;var st=document.querySelector('#detail .dstats');st.insertAdjacentHTML('afterend','<button type="button" class="tk ck" data-cupom="'+id+'"><span class="tx"><small class="up">Cupom do Mesaí · Patrocinado</small><b class="bn">'+c.b+'</b><span>'+c.q.replace(/^n/,'N')+'. Hoje, até '+c.ate+'.</span></span><span class="go">'+TK+'Pegar cupom</span></button>')};
 window.previaCupom=function(id,usado){var p=byId(id),c=C[id];openSheet('help');document.getElementById('infoHead').textContent=usado?'Cupom usado':'Seu cupom';
  document.getElementById('infoBody').innerHTML='<div class="cp'+(usado?' us':'')+'"><img src="'+(c.img||p.foto)+'" alt=""><div class="a"><small>'+p.n+'</small><b>'+c.b+'</b><span>'+c.q.replace(/^n/,'N')+', para comer no local.</span></div><div class="c"><div><small>Código</small><strong>'+c.cod+'</strong></div><div class="r"><small>'+(usado?'Usado hoje':'Vale até')+'</small><strong>'+(usado?'19:42':'hoje, '+c.ate)+'</strong></div></div></div>'
  +(usado?'<p class="cp-r">Bom apetite! Este cupom não pode ser usado de novo. Amanhã pode ter outro.</p><button type="button" class="btn block" style="margin-top:16px" data-close>Fechar</button>':'<ol class="cp-s"><li><span>Peça e coma no local.</span></li><li><span>Mostre esta tela antes de pagar.</span></li><li><span>O atendente confere o código e toca no botão.</span></li></ol><button type="button" class="btn block" data-usar="'+id+'">Usar agora</button><p class="cp-r">1 cupom por pessoa. Não soma com outras promoções. A oferta é da '+p.n+', que paga para anunciar no Mesaí.</p>')};
 document.addEventListener('click',function(e){var b=e.target.closest('[data-cupom],[data-usar]');if(!b)return;e.stopPropagation();e.preventDefault();if(b.dataset.usar)previaCupom(b.dataset.usar,true);else previaCupom(b.dataset.cupom)},true);
 renderAll();
})();
