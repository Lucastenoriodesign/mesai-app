// Abertura do Mesaí. Fica num arquivo próprio e pequeno para começar antes do resto do app baixar.
(function(){var sp=document.querySelector('.splash');if(!sp)return;function done(){if(sp.parentNode)sp.remove()}
// a saída espera o app estar pronto (no máximo 9 s, para nunca prender a pessoa)
var t0=performance.now();function sair(min,f){function vai(){setTimeout(f,Math.max(0,min-(performance.now()-t0)))}if(window.MESAI_PRONTO)vai();else{var u=false,g=function(){if(!u){u=true;vai()}};document.addEventListener('mesai-pronto',g);setTimeout(g,9000)}}setTimeout(done,12000);
try{var set=sp.querySelector('.sp-set'),ico=sp.querySelector('.sp-ico'),gs=sp.querySelectorAll('.sp-g'),s=Math.min(1,(innerWidth-48)/242),D=920;
set.style.transform='scale('+s+')';
if(matchMedia('(prefers-reduced-motion: reduce)').matches){ico.style.opacity=1;gs.forEach(function(g){g.style.opacity=1});sair(500,function(){sp.animate([{opacity:1},{opacity:0}],{duration:250,fill:'forwards'}).onfinish=done});return}
var E='cubic-bezier(.65,0,.35,1)',S='cubic-bezier(.33,0,.67,1)';
ico.animate([{offset:0,opacity:0,transform:'translateX(86px) translateY(0) rotate(10deg) scale(.45)'},
{offset:100/850,opacity:1,transform:'translateX(86px) translateY(0) rotate(6deg) scale(.72)'},
{offset:260/850,opacity:1,transform:'translateX(86px) translateY(0) rotate(0deg) scale(1.08)'},
{offset:330/850,opacity:1,transform:'translateX(86px) translateY(1.5px) rotate(-3deg) scale(1.03)'},
{offset:380/850,opacity:1,transform:'translateX(86px) translateY(3px) rotate(-1.5deg) scale(1)'},
{offset:490/850,opacity:1,transform:'translateX(86px) translateY(0) rotate(0deg) scale(1)',easing:E},
{offset:1,opacity:1,transform:'translateX(0) translateY(0) rotate(0deg) scale(1)'}],{duration:850,fill:'forwards',easing:'cubic-bezier(.22,1,.36,1)'});
gs.forEach(function(g,k){g.animate([{opacity:0,transform:'translateY(10px)'},{opacity:1,transform:'none'}],{duration:171,delay:783+k*24,fill:'forwards',easing:'cubic-bezier(.22,1,.36,1)'})});
sair(1420+D,function(){try{
set.animate([{transform:'scale('+s+')'},{transform:'scale('+(s*.87)+')'}],{duration:390,fill:'forwards',easing:S});
set.animate([{opacity:1},{opacity:0}],{duration:290,delay:40,fill:'forwards',easing:S});
sp.animate([{opacity:1},{opacity:0}],{duration:330,delay:230,fill:'forwards',easing:S}).onfinish=done;}catch(e){done()}});
}catch(e){done()}})();
