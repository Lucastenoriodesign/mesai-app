document.addEventListener('keydown',function(e){if(e.key==='Tab')document.documentElement.classList.add('kbd')});document.addEventListener('pointerdown',function(){document.documentElement.classList.remove('kbd')});
var PLANOS=!(typeof MESAI_CONFIG!=='undefined'&&MESAI_CONFIG.planos===false);
if(!PLANOS){document.body.classList.add('sem-planos');(function(){var b=document.querySelector('#btrack .bslide[data-go="planos"]');if(b){b.remove();var ds=document.querySelectorAll('#bdots i');if(ds.length)ds[ds.length-1].remove()}var r=document.querySelector('#view-perfil .row[data-go="planos"]');if(r){var g=r.closest('.group');if(g){var h=g.previousElementSibling;if(h&&h.classList.contains('grp'))h.remove();g.remove()}}var o=document.querySelector('.onb-s.offer');if(o)o.hidden=true})()}
try{if(/[?&]primeiro-acesso=1/.test(location.search))localStorage.removeItem("mesai-onboarded")}catch(e){}
var ICP={"insta": "<rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"5\"/><circle cx=\"12\" cy=\"12\" r=\"4\"/><circle cx=\"17.2\" cy=\"6.8\" r=\".6\" fill=\"currentColor\"/>", "download": "<path d=\"M12 3v12m0 0-4-4m4 4 4-4M5 21h14\"/>", "plus": "<path d=\"M12 5v14M5 12h14\"/>", "send": "<path d=\"M21 3 10 14M21 3l-7 18-4-7-7-4z\"/>", "login": "<path d=\"M15 4h3a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-3M10 8l-4 4m0 0 4 4m-4-4h11\"/>", "logout": "<path d=\"M9 4H6a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h3M14 8l4 4m0 0-4 4m4-4H8\"/>", "trash": "<path d=\"M4 7h16M10 11v6m4-6v6M6 7l1 12a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2l1-12M9 7V4h6v3\"/>", "refresh": "<path d=\"M20 11a8 8 0 0 0-14.5-4M4 4v4h4M4 13a8 8 0 0 0 14.5 4M20 20v-4h-4\"/>", "search": "<circle cx=\"11\" cy=\"11\" r=\"7\"/><path d=\"m20 20-3.5-3.5\"/>", "image": "<rect x=\"3\" y=\"5\" width=\"18\" height=\"14\" rx=\"3\"/><circle cx=\"9\" cy=\"10\" r=\"1.5\"/><path d=\"m21 16-5-5-8 8\"/>", "route": "<path d=\"M3 11 21 3l-8 18-2.2-7.8z\"/>", "phone": "<path d=\"M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z\"/>", "share": "<path d=\"M12 15V3m0 0L8 7m4-4 4 4M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7\"/>", "x": "<path d=\"M6 6l12 12M18 6 6 18\"/>", "back": "<path d=\"M19 12H5m6-6-6 6 6 6\"/>", "next": "<path d=\"M5 12h14m-6-6 6 6-6 6\"/>", "check": "<path d=\"m5 12.5 4.5 4.5L19 7.5\"/>", "heart": "<path d=\"M12 20.5S4.5 15.9 3 11.2C2 8 4 5 7.2 5c1.8 0 3.2.9 4.8 2.7C13.6 5.9 15 5 16.8 5 20 5 22 8 21 11.2c-1.5 4.7-9 9.3-9 9.3Z\"/>", "star": "<path d=\"m12 3.5 2.6 5.3 5.9.9-4.2 4.1 1 5.8L12 16.9l-5.3 2.7 1-5.8-4.2-4.1 5.9-.9L12 3.5Z\"/>", "spark": "<path d=\"M12 2c.7 5.3 4.7 9.3 10 10-5.3.7-9.3 4.7-10 10-.7-5.3-4.7-9.3-10-10 5.3-.7 9.3-4.7 10-10Z\"/>", "pin": "<path d=\"M12 21s7-6.1 7-11.5a7 7 0 0 0-14 0C5 14.9 12 21 12 21Z\"/><circle cx=\"12\" cy=\"9.5\" r=\"2.5\"/>"};
function ico(n,fill){return '<svg class="i" viewBox="0 0 24 24" fill="'+(fill?'currentColor':'none')+'" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+ICP[n]+'</svg>'}
var CATS=[['Tudo','Todos',''],['Restaurantes','Restaurante','assets/cat-regional-26.webp'],['Hamburguerias','Hambúrguer','assets/cat-hamburguer-26.webp'],['Pizzarias','Pizza','assets/cat-pizza-26.webp'],['Lanchonetes','Lanches','assets/cat-lanches-26.webp'],['Bares','Bar','assets/cat-bar-26.webp'],['Cafeterias e padarias','Café','assets/cat-cafe-26.webp'],['Pastelarias','Pastel','assets/cat-pastel-26.webp'],['Sorveterias','Sorvete','assets/cat-sorvete-26.webp'],['Açaíterias','Açaí','assets/cat-acai-26.webp']];
/* Uma frase por tipo de lugar, para os avisos não ficarem iguais */
var NFR={'Restaurantes':'Mais uma opção para sentar e comer bem','Hamburguerias':'Hambúrguer para matar a fome','Pizzarias':'Pizza para dividir','Lanchonetes':'Lanche para qualquer hora','Bares':'Petisco e bebida gelada','Cafeterias e padarias':'Café e algo saindo do forno','Pastelarias':'Pastel na hora','Sorveterias':'Sorvete para refrescar','Açaíterias':'Açaí do seu jeito'};
/* Sugestão do dia: muda com o dia da semana e só aparece quando há lugares com esse dado */
var NSEM=[['Domingo com a família','fl:kid,df:grupo','regional','lugares bons para crianças e grupos'],['Segunda sem pesar no bolso','fl:pr:40','lanches','lugares até R$ 40 por pessoa'],['Terça pede hambúrguer','cat:Hamburguerias','hamburguer','hamburguerias para comer no local'],['Quarta com cara de pizza','cat:Pizzarias','pizza','pizzarias para comer no salão'],['Quinta de petisco','cat:Bares','bar','bares para sentar e pedir uma gelada'],['Sexta com música ao vivo','fl:df:musica','bar','lugares. Confirme a programação antes de ir'],['Sábado combina com açaí','cat:Açaíterias','acai','açaíterias para escolher']];
var COIN='<svg class="pd-coin" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10" fill="#F5B82E"/><circle cx="12" cy="12" r="7.5" fill="none" stroke="#FFE08A" stroke-width="1.5"/><path d="M12 7.6l1.3 2.7 3 .4-2.2 2.1.5 3-2.6-1.4-2.6 1.4.5-3-2.2-2.1 3-.4z" fill="#fff"/></svg>';
var REGIONS=['Tudo','Graciliano Ramos','Cidade Universitária','Eustáquio Gomes','Shopping Pátio','Antares e Tabuleiro','Santos Dumont','Serraria','Santa Lúcia'];
function load(k,d){try{var v=JSON.parse(localStorage.getItem(k));return v==null?d:v}catch(e){return d}}
function store(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
function $(id){return document.getElementById(id)}
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function catImg(g){var c=CATS.find(function(x){return x[0]===g});return c&&c[2]||'assets/cat-regional.jpg'}
function region(p){var r=p.r;return r.indexOf('Shopping')>-1?'Shopping Pátio':r.indexOf('Graciliano')>-1?'Graciliano Ramos':r.indexOf('Eust')>-1?'Eustáquio Gomes':r.indexOf('Serraria')>-1?'Serraria':r.indexOf('Santa Lúcia')>-1?'Santa Lúcia':(r.indexOf('Antares')>-1||r.indexOf('Tabuleiro')>-1||r.indexOf('Santa Amélia')>-1)?'Antares e Tabuleiro':r.indexOf('Santos Dumont')>-1?'Santos Dumont':'Cidade Universitária'}
function sing(g){var c=CATS.filter(function(x){return x[0]===g})[0];return c?c[1]:g}
function dn(p){return p.n.replace(/ - Shopping Pátio Maceió$/,'')}
function shortAddr(p){return p.e.replace(/, Cidade Universitária, Maceió - AL$/,'').replace(/, Maceió - AL$/,'')}
var photosOk=load('mesai-photos',{});
var amb=load('mesai-amb',{});var checkins=load('mesai-checkins',[]);
var AMB=['Ar-condicionado','Mesas ao ar livre','Wi-Fi','Aceita pets','Estacionamento','Espaço kids','Bom para estudar','Bom para grupos'];
function today(){return new Date().toLocaleDateString('en-CA',{timeZone:'America/Maceio'})}
function points(){return (S2.on&&API.user())?S2.points:checkins.length*10}
function doCheckin(id){if(S2.on&&API.user()){API.checkin(id).then(function(){S2.points+=10;toast('+10 pontos');NATIVE.haptic('ok');renderAll();openDetail(id)}).catch(function(e){toast(e.status===409?'Você já marcou este lugar hoje':'Não foi possível marcar agora')});return}
 if(S2.on&&!API.user()){pedirConta('Crie sua conta para ganhar pontos');return}
 var t=today();if(checkins.some(function(c){return c.id===id&&c.d===t})){toast('Você já marcou este lugar hoje');return}checkins.push({id:id,d:t});store('mesai-checkins',checkins);toast('+10 pontos');renderAll();openDetail(id)}
var DONO=null;
var published=new Set(load('mesai-published',[]));
var sugg=load('mesai-suggestions',[]).filter(function(s){return s&&typeof s.id==='string'&&s.n});
var BASE=DATA;
var places=BASE.concat(sugg);
function visible(p){return p.pub||published.has(p.id)}
var saved=new Set(load('mesai-saved',[]).filter(function(id){return places.some(function(p){return p.id===id})}));
var posts=load('mesai-posts',[]).filter(function(x){return x&&x.id&&x.text});
var S={cat:'Tudo',region:'Tudo',q:'',mode:'list',flags:[],sort:'comp'};
function byId(id){return places.find(function(p){return p.id===id})}
var BAIRROS_ATIVOS=['Cidade Universitária','Graciliano Ramos','Eustáquio Gomes','Antares','Santos Dumont','Tabuleiro do Martins','Serraria','Santa Lúcia','Santa Amélia'];function bairroQt(n){return DATA.filter(function(p){return p.pub&&(p.r||'').indexOf(n)>-1}).length}
var BAIRROS_MCZ=['Ponta Verde','Jatiúca','Pajuçara','Jacintinho','Tabuleiro do Martins','Serraria','Centro','Farol','Santo Amaro','Mangabeiras','Antares','Barro Duro','Bebedouro','Benedito Bentes','Bom Parto','Canaã','Chã da Jaqueira','Chã de Bebedouro','Clima Bom','Cruz das Almas','Feitosa','Fernão Velho','Garça Torta','Gruta de Lourdes','Guaxuma','Ipioca','Jacarecica','Jaraguá','Jardim Petrópolis','Levada','Mutange','Ouro Preto','Pescaria','Petrópolis','Pinheiro','Pitanguinha','Ponta Grossa','Ponta da Terra','Pontal da Barra','Poço','Prado','Riacho Doce','Rio Novo','Santa Amélia','Santa Lúcia','Santos Dumont','São Jorge','Trapiche da Barra','Vergel do Lago'];
var bairro=load('mesai-bairro','Cidade Universitária');if(BAIRROS_ATIVOS.indexOf(bairro)<0)bairro='Cidade Universitária';
function inBairro(p){return bairro==='Graciliano Ramos'?region(p)==='Graciliano Ramos':true}
function pubPlaces(){return places.filter(visible).filter(inBairro)}
function renderBairro(){var b=$('locationButton');if(b)b.textContent=bairro.length<18?bairro+', Maceió':bairro;b.title=bairro+', Maceió'}
/* Horário: só vale se estiver confirmado, no formato [{d:[0..6],a:'HH:MM',f:'HH:MM'}] (d: 0=domingo). Sem isso, retorna null (desconhecido). */
function openNow(p){var h=p.h;if(!Array.isArray(h)||!h.length)return null;
 var f=new Intl.DateTimeFormat('en-US',{weekday:'short',hour:'2-digit',minute:'2-digit',hour12:false,timeZone:'America/Maceio'}).formatToParts(new Date()),g={};f.forEach(function(x){g[x.type]=x.value});
 var day=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].indexOf(g.weekday),now=(parseInt(g.hour,10)%24)*60+parseInt(g.minute,10),ok=false;
 var prev=(day+6)%7;h.forEach(function(s){if(!s||!Array.isArray(s.d))return;var a=s.a.split(':'),b=s.f.split(':'),A=a[0]*60+ +a[1],B=b[0]*60+ +b[1];
  if(B>A){if(s.d.indexOf(day)>-1&&now>=A&&now<B)ok=true}
  else{if(s.d.indexOf(day)>-1&&now>=A)ok=true;if(s.d.indexOf(prev)>-1&&now<B)ok=true}});return ok}
/* Momento da refeição: só vale com dado verificado (campo mo: ['cafe','almoco','janta','lanche']). Sem dado, o filtro nem aparece. */
var MOMENTS=[['cafe','Café da manhã'],['almoco','Almoço'],['janta','Janta'],['lanche','Lanche']];
var FLAGS=[['open','Aberto agora'],['tel','Tem telefone'],['shop','No shopping'],['amb','Ambiente que marquei'],['kid','Aceita criança'],['pet','Aceita pet']];
function hasMoments(){return pubPlaces().some(function(p){return Array.isArray(p.mo)&&p.mo.length})}
function nrm(s){return String(s||'').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'')}
/* Busca por prato, bolso e ocasião. Palavras de preço e de "aberto" viram filtro; o resto procura no texto e nos pratos citados. */
var QOC={'aniversario':'festa','comemorar':'festa','comemoracao':'festa','confraternizacao':'festa','vegetariano':'veg','vegetariana':'veg','grupo':'grupo','galera':'grupo','turma':'grupo','familia':'fam','musica ao vivo':'musica','musica':'musica','ao ar livre':'externa','area externa':'externa','reserva':'reserva','reservar':'reserva','cadeirante':'acess','acessibilidade':'acess','estacionamento':'estac','wifi':'wifi','wi-fi':'wifi','ar condicionado':'ar','kids':'kid','crianca':'kid','criancas':'kid','infantil':'kid','pet':'pet','pets':'pet','cachorro':'pet','cafe da manha':'mo:cafe','almoco':'mo:almoco','jantar':'mo:janta','janta':'mo:janta'};
var QSN={'prato feito':['self','caseira','marmit','executivo'],'pf':['prato feito','self','caseira','executivo'],'marmita':['prato feito','marmit'],'vegetariano':['vegeta','vegan','natural','salada'],'vegano':['vegan','vegeta','natural'],'hamburguer':['hamburg','burger'],'burger':['hamburg'],'lanche':['lanch','burger','hamburg'],'cerveja':['bar','chopp','chope','boteco'],'chopp':['chope'],'doce':['doce','confeit','sorvet','bolo'],'cafe':['cafe','padar'],'caldo':['caldinho'],'padaria':['panific','padar'],'pao':['panific','padar'],'japones':['sushi'],'japonesa':['sushi'],'temaki':['sushi'],'carne':['churrasc','carne de sol','picanha'],'massa':['macarrao','massas'],'petisco':['petiscos'],'milkshake':['milk-shake'],'milk shake':['milk-shake'],'espetinho':['espet']};
var QPRE=/\b(barat[oa]s?|economic[oa]s?|em conta|ate \d+( reais)?|precinho)\b/g,QAB=/\baberto(s)?( agora)?\b/g,QVAZ=/\b(para|pra|com|de|do|da|um|uma|lugar|lugares|onde|tem|restaurante|restaurantes|ir|comer|bom|perto|aceita|no|na)\b/g;
function ocasiao(p,k){if(k.indexOf('mo:')===0)return Array.isArray(p.mo)&&p.mo.indexOf(k.slice(3))>-1;if(k==='kid')return p.kid===true||hasDif(p,'kids');if(k==='pet')return p.pet===true||hasDif(p,'pet');if(k==='festa')return hasDif(p,'grupo')&&hasDif(p,'reserva');if(k==='fam')return p.kid===true&&hasDif(p,'grupo');return hasDif(p,k)}
function qTermo(q,tx,p){if(!q)return true;var s=QSN[q]||QSN[q.replace(/s$/,'')]||[],oc=QOC[q],i;if(oc&&ocasiao(p,oc))return true;if(!oc&&q.length>3&&tx.indexOf(q)>-1)return true;if(new RegExp('(^|[^a-z0-9])'+q.replace(/[^a-z0-9 ]/g,'.')+(oc?'([^a-z0-9]|$)':'')).test(tx))return true;for(i=0;i<s.length;i++)if(tx.indexOf(s[i])>-1)return true;return false}
function qMatch(p,t){var q=nrm(S.q).trim(),tx=nrm(t+' '+(p.tags||[]).join(' '));if(!QOC[q]&&nrm(p.n).indexOf(q)>-1)return true;
 var pm=q.match(QPRE);if(pm){var mx=/ate (\d+)/.exec(pm[0]),lim=mx?+mx[1]:40;if(!(p.pr&&p.pr[1]&&p.pr[1]<=lim))return false;q=q.replace(QPRE,' ')}
 if(q.match(QAB)){if(openNow(p)!==true)return false;q=q.replace(QAB,' ')}
 q=q.replace(/\s+/g,' ').trim();if(qTermo(q,tx,p))return true;
 var fr=Object.keys(QOC).concat(Object.keys(QSN)).filter(function(x){return x.indexOf(' ')>0&&(' '+q+' ').indexOf(' '+x+' ')>-1});for(var i=0;i<fr.length;i++){if(!qTermo(fr[i],tx,p))return false;q=q.replace(fr[i],' ').replace(/\s+/g,' ').trim()}if(!q)return true;
 var w=q.replace(QVAZ,' ').replace(/\s+/g,' ').trim();if(w!==q&&qTermo(w,tx,p))return true;if(!w)return fr.length>0;w=w.split(' ').filter(function(x){return x.length>2});return w.length>0&&(w.length>1||fr.length>0)&&w.every(function(x){return qTermo(x,tx,p)})}
function match(p){var t=(p.n+' '+p.g+' '+p.c+' '+p.d+' '+p.e+' '+p.r).toLowerCase();
 if(S.q&&!qMatch(p,t))return false;
 if(S.cat!=='Tudo'&&p.g!==S.cat)return false;
 if(S.region!=='Tudo'&&region(p)!==S.region)return false;
 if(S.flags.indexOf('tel')>-1&&!p.t)return false;
 for(var i=0;i<S.flags.length;i++){if(S.flags[i].indexOf('mo:')===0&&!(Array.isArray(p.mo)&&p.mo.indexOf(S.flags[i].slice(3))>-1))return false}
 if(S.flags.indexOf('open')>-1&&openNow(p)!==true)return false;
 for(var u=0;u<S.flags.length;u++)if(S.flags[u].indexOf('pr:')===0&&!(p.pr&&p.pr[1]&&p.pr[1]<=+S.flags[u].slice(3)))return false;
 for(var q=0;q<S.flags.length;q++){var fk=S.flags[q];if(fk.indexOf('df:')===0&&!(hasDif(p,fk.slice(3))))return false;if(fk.indexOf('ck:')===0&&cuisines(p).indexOf(fk.slice(3))<0)return false}
 var dd=S.flags.filter(function(x){return x.indexOf('day:')===0}).map(function(x){return +x.slice(4)});if(dd.length&&!(Array.isArray(p.h)&&p.h.some(function(sl){return sl&&Array.isArray(sl.d)&&dd.some(function(d){return sl.d.indexOf(d)>-1})})))return false
 if(S.flags.indexOf('shop')>-1&&region(p)!=='Shopping Pátio')return false;
 if(S.flags.indexOf('amb')>-1&&!(amb[p.id]&&amb[p.id].length))return false;
 if(S.flags.indexOf('kid')>-1&&p.kid!==true)return false;
 if(S.flags.indexOf('pet')>-1&&(region(p)==='Shopping Pátio'||(p.pet!==true&&!hasDif(p,'pet'))))return false;
 return true}
/* Preço por pessoa, na faixa informada por clientes no Google. Sem dado, não aparece. */
function preco(p){var x=p&&p.pr;return !x?'':!x[1]?'A partir de R$ '+x[0]:x[0]<=1?'Até R$ '+x[1]:'R$ '+x[0]+'–'+x[1]}
/* Miniatura (assets/thumbs) para cartões; se faltar, o ouvinte de erro volta para a foto original. */
function mini(u){return /^assets\/places\//.test(u||'')?u.replace('assets/places/','assets/thumbs/').replace(/\.\w+$/,'.webp'):u}
function yn(v){return v===true?'Aceita':v===false?'Não aceita':'Não informado'}
function sorted(a){if(S.sort==='comp')return byComplete(a);if(S.sort==='dist')return a.slice().sort(function(x,y){var dx=NATIVE.distance(x),dy=NATIVE.distance(y);if(dx==null&&dy==null)return x.n.localeCompare(y.n);if(dx==null)return 1;if(dy==null)return -1;return dx-dy});return a.slice().sort(function(x,y){return S.sort==='reg'?(region(x).localeCompare(region(y))||x.n.localeCompare(y.n)):x.n.localeCompare(y.n)})}
function pic(p){var a=photosOk[p.id];return a?a.u:(Array.isArray(p.fotos)&&p.fotos[0])||p.foto}
function photos(p){var l=(Array.isArray(p.fotos)?p.fotos:[]).filter(Boolean);if(!l.length&&pic(p))l=[pic(p)];return l.slice(0,3)}
function complete(p){return(photos(p).length?3:0)+(p.t?1:0)+(p.h?1:0)+(typeof p.lat==='number'?1:0)}
function openRank(p){var o=openNow(p);return o===true?0:o===false?2:1}
function byComplete(a){return a.slice().sort(function(x,y){return openRank(x)-openRank(y)||complete(y)-complete(x)||x.n.localeCompare(y.n)})}
var COV={'Restaurantes':['#e4efe3','#2f6a4f'],'Hamburguerias':['#ffe9cf','#8a4b0c'],'Pizzarias':['#fff0c9','#8a5d00'],'Lanchonetes':['#fde3e3','#b0141e'],'Pastelarias':['#ffe9d0','#8d4f10'],'Cafeterias e padarias':['#efe3d6','#6b4a33'],'Açaíterias':['#f1e4f3','#6d2f7a'],'Bares':['#f6e7c8','#7a4a12']};
function photo(p,cls){var u=pic(p),c=COV[p.g]||['#efe9df','#5c564e'],ini=(p.n.replace(/[^A-Za-zÀ-ÿ0-9]/g,' ').trim()[0]||'M').toUpperCase();
 return '<span class="'+cls+' cov" style="--c1:'+c[0]+';--c2:'+c[1]+'" aria-hidden="true"><b>'+esc(ini)+'</b>'+(u?'<img src="'+esc(mini(u))+'" data-full="'+esc(/^assets\/places\//.test(u)?u:'')+'" alt="" loading="lazy" referrerpolicy="no-referrer" data-oe="rm">':(p.logo?'<img class="lg" src="'+esc(p.logo)+'" alt="" loading="lazy" data-oe="rm">':''))+'</span>'}
function heartBtn(p){var on=saved.has(p.id);return '<button class="heart'+(on?' on':'')+'" data-heart="'+esc(p.id)+'" aria-pressed="'+on+'" aria-label="'+(on?'Remover ':'Salvar ')+esc(p.n)+(on?' dos salvos':'')+'">salvar</button>'}
function closesAt(p){var h=p.h;if(!Array.isArray(h))return null;var f=new Intl.DateTimeFormat('en-US',{weekday:'short',hour:'2-digit',minute:'2-digit',hour12:false,timeZone:'America/Maceio'}).formatToParts(new Date()),g={};f.forEach(function(x){g[x.type]=x.value});var day=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].indexOf(g.weekday),now=(parseInt(g.hour,10)%24)*60+parseInt(g.minute,10),prev=(day+6)%7,r=null;
 h.forEach(function(s){if(!s||!Array.isArray(s.d))return;var a=s.a.split(':'),b=s.f.split(':'),A=a[0]*60+ +a[1],B=b[0]*60+ +b[1];if((B>A&&s.d.indexOf(day)>-1&&now>=A&&now<B)||(B<=A&&((s.d.indexOf(day)>-1&&now>=A)||(s.d.indexOf(prev)>-1&&now<B))))r=s.f});
 if(!r)return null;var q=r.split(':'),H=+q[0];return (H===0?'0h':H+'h')+(q[1]==='00'?'':q[1])}
/* Quando fechado: minutos até abrir e o texto ("Abre às 18h", "Abre amanhã às 6h", "Abre seg às 11h") */
function hTxt(s){var q=s.split(':');return +q[0]+'h'+(q[1]==='00'?'':q[1])}
function abreEm(p){if(!Array.isArray(p.h)||openNow(p)!==false)return null;var a=agoraMcz(),r=null;p.h.forEach(function(s){if(!s||!Array.isArray(s.d))return;var A=+s.a.split(':')[0]*60+ +s.a.split(':')[1];s.d.forEach(function(d){var m=((d-a.d+7)%7)*1440+A-a.m;if(m<=0)m+=10080;if(!r||m<r.m)r={m:m,d:d,a:s.a}})});if(!r)return null;var hj=r.m+a.m<1440,am=!hj&&r.m+a.m<2880;r.t='Abre '+(hj?'':am?'amanhã ':DIAS[r.d].toLowerCase()+' ')+(r.a==='00:00'?'à meia-noite':(+r.a.split(':')[0]===1?'à ':'às ')+hTxt(r.a));return r}
function obState(p){var o=openNow(p);if(o===true){var c=closesAt(p);return ['on',c?(c==='0h'?'Aberto até meia-noite':'Aberto até '+c):'Aberto']}if(o===false){var ab=abreEm(p);return ['off',ab?ab.t:'Fechado']}return null}
function obKm(p){try{var d=window.NATIVE&&NATIVE.distance(p);return d==null?'':NATIVE.fmt(d)}catch(e){return ''}}
function obLabel(p,st){var k=obKm(p);return (st?st[1]:'')+(st&&k?' • ':'')+k}
function obHtml(p,st){var k=obKm(p);return (st?'<b class="ob-st">'+esc(st[1])+'</b>':'')+(k?'<span class="ob-km">'+(st?'<i class="ob-sep"> · </i>':'')+esc(k)+'</span>':'')}
function openBadge(p){var st=obState(p),l=obLabel(p,st);return '<span class="openb'+(st?' '+st[0]:'')+'" data-ob="'+esc(p.id)+'"'+(l?'':' hidden')+'><i aria-hidden="true"></i><span>'+obHtml(p,st)+'</span></span>'}
/* Atualiza os selos sozinho: a cada minuto e quando o app volta para a tela */
function refreshOpen(){document.querySelectorAll('[data-ob]').forEach(function(e){var p=byId(e.getAttribute('data-ob')),st=p&&obState(p);var l=p?obLabel(p,st):'';e.hidden=!l;e.classList.toggle('on',!!st&&st[0]==='on');e.classList.toggle('off',!!st&&st[0]==='off');e.lastChild.innerHTML=p?obHtml(p,st):''})}
setInterval(refreshOpen,60000);document.addEventListener('visibilitychange',function(){if(!document.hidden){refreshOpen();if(S.flags&&S.flags.indexOf('open')>-1)renderSearch()}});
function vmedia(p){var l=photos(p);if(!l.length)return photo(p,'pimg vnone');var c=COV[p.g]||['#efe9df','#5c564e'],ini=(p.n.replace(/[^A-Za-zÀ-ÿ0-9]/g,' ').trim()[0]||'M').toUpperCase();return '<span class="vph n'+l.length+'" style="--c1:'+c[0]+';--c2:'+c[1]+'" data-i="'+esc(ini)+'" aria-hidden="true">'+l.map(function(u){return '<img src="'+esc(mini(u))+'" data-full="'+esc(/^assets\/places\//.test(u)?u:'')+'" alt="" loading="lazy" referrerpolicy="no-referrer" data-oe="vph">'}).join('')+'</span>'}
function seloHtml(p){return p&&p.selo?'<span class="selo"><svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor" aria-hidden="true"><path d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4 6.1 20.5l1.2-6.5L2.5 9.4l6.6-.9z"/></svg><span>'+esc(p.selo)+'</span></span>':''}
function placeCard(p){return '<div class="cw p">'+heartBtn(p)+seloHtml(p)+'<button class="place vcard" data-open="'+esc(p.id)+'">'+vmedia(p)+'<span class="pinfo"><div class="ptitle">'+esc(p.n)+'</div><div class="pcat">'+(p.pr?'<em class="pr">'+preco(p)+'</em> · ':'')+'<b>'+esc(p.g)+'</b> · '+esc(region(p))+(NATIVE.distance(p)!=null?' · '+NATIVE.fmt(NATIVE.distance(p)):'')+'</div>'+openBadge(p)+'<div class="ptags">'+esc(shortAddr(p))+'</div>'+(p.pet===true?'<span class="qtag">Aceita pets</span>':'')+(p.suggested?'<span class="presencial">Aguardando revisão</span>':'')+'</span></button></div>'}
var LOADING=!!(typeof API!=='undefined'&&typeof MESAI_CONFIG!=='undefined'&&MESAI_CONFIG.supabaseUrl);
function skel(n){var h='';for(var i=0;i<n;i++)h+='<div class="skel" aria-hidden="true"><i></i><span><b></b><em></em><em></em></span></div>';return h}
function emptyBox(msg){return '<div class="empty">'+msg+'<br><button class="btn ghost" data-reset>Limpar filtros</button></div>'}
var recent=load('mesai-recent',[]);
function addRecent(id){recent=[id].concat(recent.filter(function(x){return x!==id})).slice(0,8);store('mesai-recent',recent);renderRecent()}
function renderRecent(){var box=$('recentBox');if(!box)return;var rows=LOADING?[]:recent.map(byId).filter(function(p){return p&&visible(p)});box.hidden=!rows.length;$('recentList').innerHTML=rows.map(function(p){return '<button class="rtile" data-open="'+esc(p.id)+'">'+photo(p,'rimg')+'<span>'+esc(p.n)+'</span></button>'}).join('')}
function androidStrip(){var el=document.getElementById('apkStrip');if(!el)return;var show=/Android/i.test(navigator.userAgent)&&!NATIVE.isNative&&!load('mesai-apk-hide',false);el.hidden=!show}
function hcard(p,big){var l=photos(p),c=COV[p.g]||['#efe9df','#5c564e'],ini=(p.n.replace(/[^A-Za-zÀ-ÿ0-9]/g,' ').trim()[0]||'M').toUpperCase();return '<div class="cw h'+(big===true?' big':'')+'">'+heartBtn(p)+seloHtml(p)+'<button class="hcard" data-open="'+esc(p.id)+'"><span class="hph'+(l.length?'':(p.logo?' haslogo':' empty'))+'" style="--c1:'+c[0]+';--c2:'+c[1]+'" data-i="'+esc(ini)+'" aria-hidden="true">'+(l.length?'<img src="'+esc(mini(l[0]))+'" data-full="'+esc(/^assets\/places\//.test(l[0])?l[0]:'')+'" alt="" loading="lazy" referrerpolicy="no-referrer" data-oe="empty">':(p.logo?'<img class="lg" src="'+esc(p.logo)+'" alt="" loading="lazy">':''))+'</span><b>'+esc(dn(p))+'</b><small>'+(p.pr?'<em class="pr">'+preco(p)+'</em> · ':'')+esc(region(p))+'</small>'+openBadge(p)+'</button></div>'}
/* Início: quem está aberto primeiro, um atalho para decidir e coleções por situação (só com dado real). */
function perto(a){return a.slice().sort(function(x,y){var dx=NATIVE.distance(x),dy=NATIVE.distance(y);if(dx!=null&&dy!=null)return dx-dy;return complete(y)-complete(x)||x.n.localeCompare(y.n)})}
function variado(a){var g={},o=[],k,i=0;a.forEach(function(p){(g[p.g]=g[p.g]||[]).push(p)});k=Object.keys(g);while(o.length<a.length){k.forEach(function(c){if(g[c][i])o.push(g[c][i])});i++}return o}
function secao(t,sub,l,link,txt,big,id){return '<section class="section hsec"'+(id?' id="'+id+'"':'')+'><div class="section-head"><div><h2>'+t+'</h2>'+(sub?'<p>'+sub+'</p>':'')+'</div><button class="link" '+link+'>'+txt+ico('next')+'</button></div><div class="hrow">'+l.map(function(p){return hcard(p,big===true)}).join('')+'</div></section>'}
function colecoes(){var h=Math.floor(agoraMcz().m/60),c=[];
 if(h>=5&&h<10)c.push(['Para o café da manhã','',['mo:cafe']]);
 if(h>=10&&h<15)c.push(['Para o almoço','',['mo:almoco']]);
 c.push(['Até R$ 40 por pessoa','Faixa informada por clientes no Google',['pr:40']],['Para ir com a família','Bons para crianças e para grupos',['kid','df:grupo']],['Mesas ao ar livre','',['df:externa']],['Com música ao vivo','Confirme a programação com o lugar',['df:musica']]);return c}
function comFlags(pp,f){var o=S;S={cat:'Tudo',region:'Tudo',q:'',flags:f};var r;try{r=pp.filter(match)}finally{S=o}return r}
function renderSections(){var pp=pubPlaces(),ab=pp.filter(function(p){return openNow(p)===true}),eu=!!NATIVE.here(),h='',vistos={};
 if(ab.length){var l=(eu?perto(ab):variado(perto(ab))).slice(0,10);l.slice(0,4).forEach(function(p){vistos[p.id]=1});h+=secao(eu?'Aberto agora perto de você':'Aberto agora','',l,'data-quick="aberto"',ab.length+(ab.length===1?' lugar':' lugares'),true,'abertos')}
 else{var pr=pp.map(function(p){return [abreEm(p),p]}).filter(function(x){return x[0]}).sort(function(a,b){return a[0].m-b[0].m}).slice(0,8).map(function(x){return x[1]});if(pr.length)h+=secao('Próximos a abrir','Está tudo fechado neste horário',pr,'data-homecat="Tudo"','Ver todos',true,'abertos')}
 h+='<button type="button" class="dxcard" data-sheet="decide"><span class="dx-i">'+ico('food')+'</span><span class="dx-t"><b>Não sabe onde ir?</b><small>Diga a fome, o bolso e a companhia. A gente escolhe 3.</small></span>'+ico('next')+'</button>';
 var cs=colecoes().map(function(c,i){var x=byComplete(comFlags(pp,c[2])),n=x.filter(function(p){return openNow(p)===true}).length;return {c:c,l:x,n:n,i:i}}).filter(function(x){return x.l.length>=3});
 cs.sort(function(a,b){return (b.n>0)-(a.n>0)||a.i-b.i});var ini=cs.slice(0,2),fim=cs.slice(2,4);
 function monta(a){return a.map(function(x){var v=variado(x.l.filter(function(p){return openNow(p)===true})).concat(x.l.filter(function(p){return openNow(p)!==true}));v=v.filter(function(p){return !vistos[p.id]}).concat(v.filter(function(p){return vistos[p.id]})).sort(function(a,b){return openRank(a)-openRank(b)}).slice(0,10);v.slice(0,4).forEach(function(p){vistos[p.id]=1});return secao(esc(x.c[0]),esc(x.c[1]),v,'data-homeflags="'+esc(x.c[2].join(','))+'"',x.l.length+' lugares')}).join('')}
 var sh=byComplete(pp.filter(function(p){return region(p)==='Shopping Pátio'})),shA=sh.some(function(p){return openNow(p)===true}),shs=sh.length>=3?secao('No Pátio Shopping','',sh.slice(0,10),'data-quick="shopping"',sh.length+' lugares',false,'shopSec'):'';
 $('catSections').innerHTML=h+monta(ini)+(shA?shs:'');
 $('catSections2').innerHTML=monta(fim)+(shA?'':shs)+'<button type="button" class="btn ghost block vertodos" data-homecat="Tudo">Ver todos os '+pp.length+' lugares</button>'}
/* Decide pra mim: 3 lugares abertos que combinam com a fome, o bolso e a companhia. */
var DX={f:'any',b:'any',c:'any',n:0,on:false};
var DXF=[['any','Tanto faz'],['ref','Refeição'],['lan','Lanche'],['piz','Pizza'],['bar','Petisco e bar'],['caf','Café'],['doc','Doce e açaí']],DXB=[['any','Tanto faz'],['20','Até R$ 20'],['40','Até R$ 40'],['60','Até R$ 60']],DXC=[['any','Tanto faz'],['kid','Com crianças'],['grupo','Turma grande'],['pet','Com pet']];
function dxFome(p,f){var g=p.g,tg=p.tags||[];return f==='any'||(f==='ref'&&(g==='Restaurantes'||['self-service','churrasco','feijoada','carne de sol','galeto','prato feito','parmegiana'].some(function(x){return tg.indexOf(x)>-1})))||(f==='lan'&&/Hamburg|Lanchon|Pastel/.test(g))||(f==='piz'&&g==='Pizzarias')||(f==='bar'&&g==='Bares')||(f==='caf'&&/^Cafet/.test(g))||(f==='doc'&&/Sorvet|Açaí/.test(g))}
function dxFalta(p){var r=[];if(DX.b!=='any'&&!(p.pr&&p.pr[1]&&p.pr[1]<=+DX.b))r.push(p.pr?preco(p)+' por pessoa':'sem preço informado');if(DX.c!=='any'&&!ocasiao(p,DX.c))r.push(DX.c==='kid'?'crianças: não informado':DX.c==='pet'?'pets: não confirmado':'não sabemos se cabe turma grande');return r}
function fechaEm(p){var a=agoraMcz(),pv=(a.d+6)%7,r=null;(p.h||[]).forEach(function(s){if(!s||!Array.isArray(s.d))return;var A=+s.a.split(':')[0]*60+ +s.a.split(':')[1],B=+s.f.split(':')[0]*60+ +s.f.split(':')[1],m=null;if(B>A){if(s.d.indexOf(a.d)>-1&&a.m>=A&&a.m<B)m=B-a.m}else if(s.d.indexOf(a.d)>-1&&a.m>=A)m=B+1440-a.m;else if(s.d.indexOf(pv)>-1&&a.m<B)m=B-a.m;if(m!=null&&(r==null||m>r))r=m});return r}
function dxEscolhe(){var F=pubPlaces().filter(function(p){return dxFome(p,DX.f)}),A=perto(F.filter(function(p){return openNow(p)===true&&fechaEm(p)>=45})),ok=A.filter(function(p){return !dxFalta(p).length}),q=A.filter(function(p){return dxFalta(p).length});
 function gira(a){if(a.length<=3)return a;var s=(DX.n*3)%a.length;return a.slice(s).concat(a.slice(0,s))}
 if(A.length){var r=gira(ok).slice(0,3),m=ok.length>=3?'':ok.length?(ok.length===1?'Só 1 lugar aberto combina':'Só 2 lugares abertos combinam')+' com tudo.'+(q.length?' Completei com o que chega mais perto.':''):'Nenhum lugar aberto combina com tudo. Estes chegam mais perto.';return {l:r.concat(gira(q).slice(0,3-r.length)),m:m,mais:(ok.length>3)||(!ok.length&&q.length>3)}}
 var pr=F.filter(function(p){return !dxFalta(p).length});if(!pr.length)pr=F;pr=pr.map(function(p){return [abreEm(p),p]}).filter(function(x){return x[0]}).sort(function(a,b){return a[0].m-b[0].m}).slice(0,3).map(function(x){return x[1]});return {l:pr,m:pr.length?'Nenhum aberto agora para isso. Estes são os próximos a abrir.':'Ainda não temos um lugar assim. Mude uma das escolhas.',mais:false}}
function dxHtml(){function g(t,k,l){return '<div class="dxg" role="group" aria-label="'+t+'"><h3>'+t+'</h3><div class="fchips">'+l.map(function(o){var on=DX[k]===o[0];return '<button type="button" class="filter'+(on?' active':'')+'" data-dx="'+k+':'+o[0]+'" aria-pressed="'+on+'">'+o[1]+'</button>'}).join('')+'</div></div>'}
 var h=g('Qual a fome?','f',DXF)+g('Quanto quer gastar por pessoa?','b',DXB)+g('Quem vai?','c',DXC);if(!DX.on)return h+'<button type="button" class="btn block dxgo" data-dxgo>Escolher 3 lugares</button>';
 var r=dxEscolhe();return h+'<div class="dxres" id="dxRes" tabindex="-1" aria-live="polite">'+(r.m?'<p class="dxmsg">'+r.m+'</p>':'')+r.l.map(function(p){var f=dxFalta(p),b=[esc(p.g)];if(p.pr)b.push(preco(p));if(DX.c==='kid'&&ocasiao(p,'kid'))b.push('Bom para crianças');if(DX.c==='grupo'&&ocasiao(p,'grupo'))b.push('Bom para grupos');if(DX.c==='pet'&&ocasiao(p,'pet'))b.push('Aceita pets');f=f.filter(function(x){return x.indexOf('por pessoa')<0});return '<button type="button" class="dxr" data-open="'+esc(p.id)+'">'+photo(p,'dxph')+'<span><b>'+esc(dn(p))+'</b><small>'+b.join(' · ')+'</small>'+openBadge(p)+(f.length?'<small class="dxno">'+esc(f.join(' · '))+'</small>':'')+'</span></button>'}).join('')+(r.mais?'<button type="button" class="btn out block" data-dxmais>Mostrar outros 3</button>':'')+'</div>'}
document.addEventListener('click',function(e){var b=e.target.closest('[data-dx],[data-dxgo],[data-dxmais]');if(b){if(b.dataset.dx){var v=b.dataset.dx.split(':');DX[v[0]]=v[1];DX.n=0}else if(b.dataset.dxmais!==undefined)DX.n++;else DX.on=true;var foco=b.dataset.dx;$('infoBody').innerHTML='<div class="dx">'+dxHtml()+'</div>';if(window.mTrack&&DX.on)mTrack('decide',null,[DX.f,DX.b,DX.c].join('|'));if(foco){var k=$('infoBody').querySelector('[data-dx="'+foco+'"]');if(k)k.focus({preventScroll:true})}else{var r=$('dxRes');if(r){r.focus({preventScroll:true});r.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth',block:'start'})}}return}
 var f=e.target.closest('[data-homeflags]');if(f){resetSearch();S.flags=f.dataset.homeflags.split(',');S.mode='list';renderSearch();go('buscar');return}
 var q=e.target.closest('[data-homeq]');if(q){closeOverlays();resetSearch();S.q=q.dataset.homeq;$('searchInput').value=S.q;renderSearch();go('buscar')}});
/* Filtro completo. Só valem dados verificados: opções sem nenhum lugar com o dado ficam desativadas (cinza) e ligam sozinhas quando o dado entrar (campos dif, h, mo, kid, pet em js/data.js ou no servidor). */
var DIFS=[['wifi','Wi-Fi'],['ar','Ar-condicionado'],['externa','Área externa'],['acess','Acessibilidade'],['estac','Estacionamento'],['estacgr','Estacionamento gratuito'],['kids','Espaço Kids'],['jogos','Sala de jogos'],['musica','Música ao vivo'],['veg','Pratos vegetarianos'],['vegano','Pratos veganos'],['gluten','Sem glúten'],['lactose','Sem lactose'],['cerveja','Cervejas artesanais'],['vinhos','Carta de vinhos'],['rodizio','Rodízio'],['selfs','Self-service'],['reserva','Aceita reserva'],['grupo','Bom para grupos'],['feriado','Abre em feriados'],['bike','Bike friendly'],['cartao','Aceita cartão'],['pix','Aceita Pix'],['vr','Vale-refeição']];
var DIAS=['Dom','Seg','Ter','Qua','Qui','Sex','Sáb'];
var COZ=[['churrasco','Churrasco'],['regional','Regional'],['selfservice','Self-service'],['oriental','Oriental'],['bistro','Bistrô'],['frango','Frango'],['fastfood','Fast-food'],['sanduiche','Sanduíches'],['doces','Doces e confeitaria']];
function cuisines(p){var c=((p.c||'')+' '+(p.d||'')).toLowerCase(),o=[];if(/churrasc|grill/.test(c))o.push('churrasco');if(/regional|tapioca|cuscuz|sert/.test(c))o.push('regional');if(/self-service/.test(c))o.push('selfservice');if(/orient|japon|sushi|chin/.test(c))o.push('oriental');if(/bistr/.test(c))o.push('bistro');if(/frango/.test(c))o.push('frango');if(/fast-food/.test(c))o.push('fastfood');if(/sandu|sanduíche|sanduiche/.test(c))o.push('sanduiche');if(/doce|confeit|bolo/.test(c))o.push('doces');return o}
// diferencial confirmado pela comunidade: 2+ pessoas marcaram em "Quem esteve aqui menciona"
var AMB2DIF={'Ar-condicionado':'ar','Mesas ao ar livre':'externa','Wi-Fi':'wifi','Aceita pets':'pet','Estacionamento':'estac','Espaço kids':'kids'};
function hasDif(p,k){if(Array.isArray(p.dif)&&p.dif.indexOf(k)>-1)return true;var a=(window.S2&&S2.amb&&S2.amb[p.id])||{};for(var t in AMB2DIF)if(AMB2DIF[t]===k&&(a[t]||0)>=2)return true;return false}
function cntFlag(k){var P=pubPlaces();if(k.indexOf('df:')===0)return P.filter(function(p){return hasDif(p,k.slice(3))}).length;if(k.indexOf('ck:')===0)return P.filter(function(p){return cuisines(p).indexOf(k.slice(3))>-1}).length;if(k.indexOf('day:')===0)return P.filter(function(p){return Array.isArray(p.h)&&p.h.some(function(s){return s&&Array.isArray(s.d)&&s.d.indexOf(+k.slice(4))>-1})}).length;if(k.indexOf('pr:')===0)return P.filter(function(p){return p.pr&&p.pr[1]&&p.pr[1]<=+k.slice(3)}).length;if(k==='kid')return P.filter(function(p){return p.kid===true}).length;if(k==='pet')return P.filter(function(p){return (p.pet===true||hasDif(p,'pet'))}).length;if(k==='open')return P.filter(function(p){return openNow(p)!==null}).length;return 1}
function filtersHtml(){var n=pubPlaces().filter(match).length;
 function chips(list,on,attr,cnt){return list.map(function(f){var a=on(f[0]),c=cnt?cnt(f[0]):1,off=c===0&&!a;return '<button class="filter'+(a?' active':'')+(off?' off':'')+'" data-'+attr+'="'+esc(f[0])+'" aria-pressed="'+a+'"'+(off?' disabled':'')+'>'+esc(f[1])+(cnt&&c>0?' <i>'+c+'</i>':'')+'</button>'}).join('')}
 function grp(t,body,note){return '<div class="fgroup"><span class="flabel">'+t+'</span>'+body+(note?'<p class="fnote">'+note+'</p>':'')+'</div>'}
 var fl=function(k){return S.flags.indexOf(k)>-1};
 var cats=CATS.map(function(c){return [c[0],c[1]]}),regs=REGIONS.map(function(r){return [r,r==='Tudo'?'Toda a região':r]});
 var sorts=[['comp','Mais completos'],['az','A–Z'],['reg','Por região'],['dist','Mais perto']];
 var dias=DIAS.map(function(d,i){return ['day:'+i,d.charAt(0)]});
 var coz=COZ.map(function(c){return ['ck:'+c[0],c[1]]}),dif=['grupo','externa','musica','reserva','estac','acess','veg','cartao','ar','kids','wifi'].map(function(k){var c=DIFS.filter(function(x){return x[0]===k})[0];return ['df:'+k,c[1]]}).concat([['pet','Aceita pet']]);
 var semHor=dias.every(function(d){return cntFlag(d[0])===0});
 var semDif=dif.every(function(d){return cntFlag(d[0])===0});
 return grp('Ordenar','<div class="fchips">'+chips(sorts,function(k){return S.sort===k},'fsort')+'</div>')
 +grp('Preço por pessoa','<div class="fchips">'+chips([['pr:20','Até R$ 20'],['pr:40','Até R$ 40'],['pr:60','Até R$ 60']],fl,'fflag',cntFlag)+'</div>','Faixa informada por clientes no Google. Quem não tem o dado não aparece.')
  +grp('Categoria','<div class="fchips">'+chips(cats,function(k){return S.cat===k},'fcat')+'</div>')
 +grp('Tipo de cozinha','<div class="fchips">'+chips(coz,fl,'fflag',cntFlag)+'</div>')
 +grp('Região','<div class="fchips">'+chips(regs,function(k){return S.region===k},'freg')+'</div>')
 +grp('Dias da semana','<div class="fchips fdias">'+chips(dias,fl,'fflag',cntFlag)+'</div>',semHor?'Os horários ainda estão sendo coletados; este filtro liga quando houver.':'Mostra lugares que abrem no(s) dia(s) marcado(s).')
 +(hasMoments()?grp('Momento da refeição','<div class="fchips">'+chips(MOMENTS.map(function(m){return ['mo:'+m[0],m[1]]}),fl,'fflag')+'</div>'):'')
 +grp('Diferenciais','<div class="fchips">'+chips(dif,fl,'fflag',cntFlag)+'</div>',semDif?'Opções em cinza ainda não têm dado confirmado nos lugares; ligam conforme completamos.':'Opções em cinza ainda não têm dado confirmado.')
 +grp('Mostrar só','<div class="fchips">'+chips(FLAGS.filter(function(f){return f[0]!=='pet'}),fl,'fflag',cntFlag)+'</div>')
 +'<div class="fbar fbar2"><button class="fclr" data-fclear>Limpar</button><button class="fap" data-fapply>'+(n?'Ver '+n+(n===1?' lugar':' lugares'):'Nenhum lugar')+'</button></div>'}
function renderHome(){
 renderSections();var fc=(S.cat!=='Tudo'?1:0)+(S.region!=='Tudo'?1:0)+S.flags.length;$('homeFilt').querySelector('span').textContent=fc?String(fc):'';$('homeFilt').setAttribute('aria-label','Filtros'+(fc?' ('+fc+' ativos)':''));
 var pp=pubPlaces();var d=new Date(),k=(d.getFullYear()*372+d.getMonth()*31+d.getDate())%Math.max(pp.length,1),h=pp[k];
 $('hero').innerHTML=h?'<div class="hero"><button class="hero-main" data-open="'+esc(h.id)+'">'+photo(h,'hphoto')+'<span class="hbody"><b>'+esc(dn(h))+'</b><small>'+esc(h.g)+' · '+esc(region(h))+'</small>'+openBadge(h)+'<i>'+esc(h.d)+(h.pr?' · '+preco(h)+' por pessoa':'')+'</i></span></button><div class="hero-act"><button class="btn" data-open="'+esc(h.id)+'">Ver detalhes</button><button class="btn ghost" data-sheet="decide">Escolher outro</button></div></div>':'';
 if(LOADING){$('hero').innerHTML='<div class="skel big" aria-hidden="true"></div>';renderRecent();return}
 renderRecent();
}
function renderSearch(){
 $('catChips').innerHTML=CATS.map(function(c){return '<button class="chip'+(S.cat===c[0]?' active':'')+'" data-cat="'+esc(c[0])+'" aria-pressed="'+(S.cat===c[0])+'">'+c[1]+'</button>'}).join('');
 var regHtml=REGIONS.map(function(f){var on=S.region===f;return '<button class="filter'+(on?' active':'')+'" data-region="'+esc(f)+'" aria-pressed="'+on+'">'+(f==='Tudo'?'Toda a região':f)+'</button>'}).join('');
 var flagHtml=(hasMoments()?MOMENTS.map(function(m){return ['mo:'+m[0],m[1]]}):[]).concat([['open','Aberto agora'],['tel','Tem telefone'],['shop','No shopping'],['amb','Ambiente que marquei'],['kid','Aceita criança'],['pet','Aceita pet']]).map(function(f){var on=S.flags.indexOf(f[0])>-1;return '<button class="filter'+(on?' active':'')+'" data-flag="'+f[0]+'" aria-pressed="'+on+'">'+f[1]+'</button>'}).join('');
 var anyOn=S.region!=='Tudo'||S.flags.length>0;
 $('filters').innerHTML='<div class="fgroup" role="group" aria-label="Região"><span class="flabel">Região</span><div class="fchips">'+regHtml+'</div></div><div class="fgroup" role="group" aria-label="Mostrar só"><span class="flabel">Mostrar só</span><div class="fchips">'+flagHtml+'</div></div>'+(anyOn?'<button class="link fclear" data-reset>Limpar filtros</button>':'');
 var rows=sorted(pubPlaces().filter(match));
 var so=S.sort==='reg'?'Por região':S.sort==='dist'?'Perto de mim':S.sort==='az'?'A–Z':'Completos';$('sortBtn').innerHTML='<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M7 4v16m0 0-3-3m3 3 3-3M17 20V4m0 0-3 3m3-3 3 3" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>'+so;$('sortBtn').setAttribute('aria-label','Ordenar: '+so);
 $('filtBtn').textContent='Filtros'+((S.region!=='Tudo'?1:0)+S.flags.length?' ('+((S.region!=='Tudo'?1:0)+S.flags.length)+')':'');
 (function(){var c=$('catChips'),a=c.querySelector('.active');if(a)c.scrollLeft=Math.max(0,a.offsetLeft-(c.clientWidth-a.offsetWidth)/2)})();
 if(LOADING){$('count').textContent='Carregando lugares…';$('list').innerHTML=skel(5);$('list').setAttribute('aria-busy','true');return}$('list').removeAttribute('aria-busy');
 $('count').textContent=rows.length+(rows.length===1?' lugar encontrado':' lugares encontrados');
 var map=S.mode==='map';$('list').hidden=map;$('map').hidden=!map;
 $('modeList').classList.toggle('on',!map);$('modeMap').classList.toggle('on',map);$('modeList').setAttribute('aria-pressed',!map);$('modeMap').setAttribute('aria-pressed',map);
 $('list').innerHTML=rows.length?rows.map(placeCard).join(''):emptyBox((S.flags.indexOf('kid')>-1||S.flags.indexOf('pet')>-1)?'Ainda estamos confirmando, lugar por lugar, quem aceita crianças e pets. Volte em breve.':(S.q&&QOC[nrm(S.q).trim()]?'Ainda ninguém confirmou esse diferencial por aqui. Já foi a algum lugar assim? Marque no lugar para ajudar a vizinhança.':S.q?'Nada com “'+esc(S.q)+'” por enquanto. Tente outra palavra, como pizza, café ou o nome da rua.':'Não encontrei um lugar com esses filtros.'));
 if(map)renderMap(rows);
}
function valid(p){return typeof p.lat==='number'&&typeof p.lng==='number'&&p.lat<-9.3&&p.lat>-9.9&&p.lng<-35.5&&p.lng>-36.0}
var MAPA=null,MAPA_PINS=null,MAPA_EU=null,MAPA_ROWS=[],LF_LOAD=null;
function loadLeaflet(){if(window.L)return Promise.resolve();if(LF_LOAD)return LF_LOAD;LF_LOAD=new Promise(function(ok,no){var c=document.createElement('link');c.rel='stylesheet';c.href='vendor/leaflet/leaflet.css';document.head.appendChild(c);var s=document.createElement('script');s.src='vendor/leaflet/leaflet.js';s.onload=function(){ok()};s.onerror=function(){LF_LOAD=null;no(new Error('mapa'))};document.head.appendChild(s)});return LF_LOAD}
function renderMap(rows){var el=$('map');MAPA_ROWS=rows;var ok=rows.filter(valid);
 if(!document.getElementById('lmap')){el.innerHTML='<div class="lmap" id="lmap" role="region" aria-label="Mapa dos lugares"></div><div class="map-bar"><span id="mapInfo"></span><button class="qk" id="mapMe" type="button">'+ico('pin')+'<span>Perto de mim</span></button></div>';MAPA=null}
 var falta=rows.length-ok.length;$('mapInfo').innerHTML='<b>'+ok.length+(ok.length===1?' lugar no mapa':' lugares no mapa')+'</b>'+(falta?'<small>'+falta+' ainda sem ponto no mapa</small>':'');
 if(window.GMAPS&&GMAPS.on()){var grp2={},gs=[];ok.forEach(function(p){var k=p.lat.toFixed(5)+','+p.lng.toFixed(5);(grp2[k]=grp2[k]||[]).push(p)});
  Object.keys(grp2).forEach(function(k){var g=grp2[k],p=g[0];
   if(g.length>1){var shop=g.every(function(q){return region(q)==='Shopping Pátio'});var nm=shop?'Pátio Shopping':g.length+' lugares aqui';var ab=g.filter(function(q){return openNow(q)===true}).length;
    gs.push({ll:[p.lat,p.lng],pinCls:'mgrp',z:5,pinHtml:'<span class="mg-n">'+g.length+'</span><span class="mg-t">'+esc(shop?'Pátio Shopping':'lugares')+'</span>',popup:'<div class="mpop mlist"><b>'+esc(nm)+'</b><small>'+g.length+' lugares'+(ab?' · '+ab+' abertos agora':'')+'</small><div class="ml-sc">'+g.map(function(q){return '<button class="ml-it" data-open="'+esc(q.id)+'">'+(q.logo?'<img loading="lazy" decoding="async" src="'+esc(q.logo)+'" alt="">':'<i></i>')+'<span>'+esc(dn(q))+'<em>'+esc(q.g)+'</em></span>'+(openNow(q)===true?'<u>Aberto</u>':'')+'</button>'}).join('')+'</div></div>'})}
   else{var on=openNow(p)===true;gs.push({ll:[p.lat,p.lng],pinCls:'mpin2'+(on?' aberto':''),z:on?3:2,pinHtml:p.logo?'<img loading="lazy" decoding="async" src="'+esc(p.logo)+'" alt="">':'<b>'+esc(dn(p).charAt(0))+'</b>',popup:'<div class="mpop"><b>'+esc(dn(p))+'</b><small>'+esc(p.g)+' · '+esc(region(p))+(NATIVE.distance(p)!=null?' · '+NATIVE.fmt(NATIVE.distance(p)):'')+'</small>'+openBadge(p)+'<button class="btn" data-open="'+esc(p.id)+'">Ver lugar</button></div>'})}});
  var me=NATIVE.here(),foco=me&&ok.length?ok.slice().sort(function(x,y){return NATIVE.distance(x)-NATIVE.distance(y)}).slice(0,5).map(function(p){return [p.lat,p.lng]}).concat([[me.lat,me.lng]]):null;
  GMAPS.render($('lmap'),gs,me,foco).catch(function(){el.innerHTML='<div class="empty">Não foi possível abrir o mapa agora. Verifique a internet e tente de novo.</div>'});return}
 loadLeaflet().then(function(){
  if(!MAPA){MAPA=L.map('lmap',{zoomControl:true,attributionControl:true,tap:true});L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png',{maxZoom:20,subdomains:'abcd',detectRetina:false,attribution:'© OpenStreetMap © CARTO'}).addTo(MAPA);MAPA_PINS=L.layerGroup().addTo(MAPA)}
  MAPA_PINS.clearLayers();var b=[];
  var grp={};ok.forEach(function(p){var k=p.lat.toFixed(5)+','+p.lng.toFixed(5);(grp[k]=grp[k]||[]).push(p)});
  Object.keys(grp).forEach(function(k){var g=grp[k],p=g[0],ll=[p.lat,p.lng];b.push(ll);var m;
   if(g.length>1){var shop=g.every(function(q){return region(q)==='Shopping Pátio'});var nm=shop?'Pátio Shopping':g.length+' lugares aqui';var ab=g.filter(function(q){return openNow(q)===true}).length;
    m=L.marker(ll,{title:nm,zIndexOffset:500,icon:L.divIcon({className:'mgrp',html:'<span class="mg-n">'+g.length+'</span><span class="mg-t">'+esc(shop?'Pátio Shopping':'lugares')+'</span>',iconSize:null,iconAnchor:[20,46],popupAnchor:[0,-44]})});
    m.bindPopup('<div class="mpop mlist"><b>'+esc(nm)+'</b><small>'+g.length+' lugares'+(ab?' · '+ab+' abertos agora':'')+'</small><div class="ml-sc">'+g.map(function(q){return '<button class="ml-it" data-open="'+esc(q.id)+'">'+(q.logo?'<img loading="lazy" decoding="async" src="'+esc(q.logo)+'" alt="">':'<i></i>')+'<span>'+esc(q.n.replace(/ - Shopping Pátio Maceió$/,''))+'<em>'+esc(q.g)+'</em></span>'+(openNow(q)===true?'<u>Aberto</u>':'')+'</button>'}).join('')+'</div></div>',{closeButton:true,minWidth:240,maxWidth:280})}
   else{var on=openNow(p)===true;
    m=L.marker(ll,{title:p.n,icon:L.divIcon({className:'mpin2'+(on?' aberto':''),html:p.logo?'<img loading="lazy" decoding="async" src="'+esc(p.logo)+'" alt="">':'<b>'+esc(p.n.charAt(0))+'</b>',iconSize:[38,46],iconAnchor:[19,44],popupAnchor:[0,-40]})});
    m.bindPopup('<div class="mpop"><b>'+esc(p.n)+'</b><small>'+esc(p.g)+' · '+esc(region(p))+(NATIVE.distance(p)!=null?' · '+NATIVE.fmt(NATIVE.distance(p)):'')+'</small>'+openBadge(p)+'<button class="btn" data-open="'+esc(p.id)+'">Ver lugar</button></div>',{closeButton:true,minWidth:200})}
   MAPA_PINS.addLayer(m)});
  var me=NATIVE.here();if(MAPA_EU){MAPA.removeLayer(MAPA_EU);MAPA_EU=null}
  if(me){MAPA_EU=L.circleMarker([me.lat,me.lng],{radius:8,color:'#fff',weight:3,fillColor:'#2f80ed',fillOpacity:1}).bindTooltip('Você está aqui').addTo(MAPA)}
  setTimeout(function(){MAPA.invalidateSize();if(me&&b.length){var perto=ok.slice().sort(function(x,y){return NATIVE.distance(x)-NATIVE.distance(y)}).slice(0,5).map(function(p){return [p.lat,p.lng]});MAPA.fitBounds(perto.concat([[me.lat,me.lng]]),{padding:[40,40],maxZoom:16})}else if(b.length)MAPA.fitBounds(b,{paddingTopLeft:[40,60],paddingBottomRight:[90,40],maxZoom:16});else if(me)MAPA.setView([me.lat,me.lng],15)},60)
 }).catch(function(){el.innerHTML='<div class="empty">Não foi possível abrir o mapa agora. Verifique a internet e tente de novo.</div>'});
}
document.addEventListener('click',function(e){if(!e.target.closest('#mapMe'))return;var bt=$('mapMe');bt.disabled=true;bt.lastChild.textContent='Buscando você…';NATIVE.locate().then(function(){bt.disabled=false;bt.lastChild.textContent='Perto de mim';renderMap(MAPA_ROWS)}).catch(function(){bt.disabled=false;bt.lastChild.textContent='Perto de mim';toast('Sem acesso à sua localização. Você pode liberar nos ajustes do celular ou escolher o bairro no topo da tela inicial.')})});
function renderEmAlta(){}
var prof=load('mesai-profile',{name:'Visitante'});var notif=load('mesai-notif',{novos:true,comunidade:true});
function renderProfile(){var nm=(S2.on&&API.user()&&S2.name)||prof.name||'Visitante';$('pName').textContent=nm;$('rvName').textContent=nm;
 var n=places.filter(function(p){return saved.has(p.id)}).length;$('rvSaved').textContent=n;$('rvSaved').textContent=n||'';$('rvSugg').textContent=sugg.length||''}
function listRows(arr,act,lbl){return arr.length?arr.map(function(p){return '<div class="mini"><button class="o" data-open="'+esc(p.id)+'">'+esc(p.n)+'<small>'+esc(p.g)+'</small></button><button class="x" data-'+act+'="'+esc(p.id)+'">'+lbl+'</button></div>'}).join(''):''}
function bairroRow(n,on){return '<button class="opt brr'+(n===bairro?' sel':'')+'" data-bairro="'+esc(n)+'" aria-pressed="'+(n===bairro)+'"><span>'+esc(n)+'<small class="brr-q">'+bairroQt(n)+(bairroQt(n)===1?' lugar':' lugares')+'</small></span><i>'+(n===bairro?ico('check'):'')+'</i></button>'}
function accountHtml(){
 if(!S2.on)return '<p class="sheet-copy">A conta ainda não está disponível: não conseguimos conectar agora. Tente de novo em instantes.</p><button class="btn ghost block" data-cleardata>Apagar dados deste aparelho</button>';
 var u=API.user();
 if(u)return '<p class="sheet-copy">Você está conectado como <b>'+esc(u.email)+'</b>.'+(S2.admin?' Você modera a comunidade.':'')+'</p><div class="pts"><b>'+S2.points+'</b><span>pontos na sua conta</span></div>'+(Object.keys(S2.blocked||{}).length?'<button class="btn ghost block" data-blocked>Usuários bloqueados ('+Object.keys(S2.blocked).length+')</button>':'')+'<button class="btn block" data-auth="out">Sair da conta</button><div class="note">Seus favoritos, check-ins e comentários ficam guardados na sua conta.</div><button class="btn ghost block" data-export>Baixar meus dados</button><button class="btn ghost block" data-cleardata>Apagar dados deste aparelho</button>'+(S2.admin?'<p class="fine">Conta de dona(o) do app não pode ser excluída por aqui.</p>':'<button class="btn ghost block danger" data-delacct>Excluir minha conta</button><p class="fine">Apaga para sempre sua conta, perfil, foto, comentários, check-ins, pontos e favoritos. Não dá para desfazer.</p>');
 return authHtml()}
var IC={user:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7"/></svg>',mail:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="3"/><path d="m4 8 8 6 8-6"/></svg>',lock:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="11" width="14" height="10" rx="3"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>',eye:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/></svg>',check:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="m8 12.5 2.6 2.6L16 9.5"/></svg>'};
function authField(name,label,icon,type,extra,pw){return '<label class="af">'+label+'<span class="af-box">'+IC[icon]+'<input name="'+name+'" type="'+type+'" '+extra+'>'+(pw?'<button type="button" class="af-eye" data-eye aria-label="Mostrar senha" aria-pressed="false">'+IC.eye+'</button>':'')+'</span></label>'}
function authHtml(){
 var G='<svg class="g-ico" viewBox="0 0 48 48" aria-hidden="true"><path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9.1 3.6l6.8-6.8C35.8 2.4 30.3 0 24 0 14.6 0 6.5 5.4 2.6 13.2l7.9 6.1C12.4 13.6 17.7 9.5 24 9.5z"/><path fill="#4285F4" d="M46.5 24.5c0-1.6-.1-3.1-.4-4.5H24v9h12.7c-.6 3-2.3 5.5-4.8 7.2l7.5 5.8c4.4-4.1 7.1-10.1 7.1-17.5z"/><path fill="#FBBC05" d="M10.5 28.7c-.5-1.4-.8-3-.8-4.7s.3-3.2.8-4.7l-7.9-6.1C.9 16.4 0 20.100 0 24s.9 7.600 2.600 10.800l7.900-6.100z"/><path fill="#34A853" d="M24 48c6.500 0 11.900-2.100 15.900-5.800l-7.500-5.800c-2.100 1.400-4.800 2.300-8.400 2.300-6.300 0-11.600-4.100-13.500-9.800l-7.900 6.100C6.500 42.600 14.600 48 24 48z"/></svg>';
 var HS='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 14v-2a8 8 0 0 1 16 0v2"/><rect x="3" y="14" width="4" height="6" rx="2"/><rect x="17" y="14" width="4" height="6" rx="2"/><path d="M19 20c0 1.100-1.300 2-3 2h-2"/></svg>';
 return '<div class="auth" data-mode="in"><div class="auth-card"><h2 class="auth-title" id="authTitle">Bem-vindo de volta</h2><p class="auth-sub" id="authSub">Entre para salvar lugares e participar da comunidade.</p><button type="button" class="biob" id="authBio" hidden><span class="biob-i"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7.5 4.6A8.5 8.5 0 0 1 20.5 12v1.5"/><path d="M3.5 15.5V12a8.4 8.4 0 0 1 1.3-4.5"/><path d="M7 19.5c.6-1.8 1-3.7 1-5.5v-2a4 4 0 0 1 8 0v1"/><path d="M12 12v2c0 2.8-.7 5.4-2 7.5"/><path d="M16 16.5c-.2 1.7-.7 3.3-1.4 4.8"/><path d="M19.8 17.2c-.2 1-.5 2-.8 2.8"/></svg></span><span>Entrar com biometria</span></button>'
 +'<form class="form authform" id="authForm" novalidate>'
 +'<div class="af-name" hidden>'+authField('name','Nome','user','text','maxlength="40" autocomplete="name" placeholder="Como quer ser chamada(o)?"')+'</div>'
 +authField('email','E-mail','mail','email','required autocomplete="email" placeholder="seunome@email.com"')
 +authField('password','Senha','lock','password','minlength="6" required autocomplete="current-password" placeholder="Sua senha"',true)
 +'<div class="pw-meter" hidden><i></i><i></i><i></i><span></span></div><div class="af-confirm" hidden>'+authField('password2','Confirme sua senha','lock','password','autocomplete="new-password" placeholder="Confirme sua senha"',true)+'</div>'
 +'<div class="af-row"><label class="af-check"><input type="checkbox" name="remember" checked><span>Lembrar login</span></label><button type="button" class="af-forgot" id="authForgot">Esqueci minha senha</button></div>'
 +'<label class="af-check af-terms" hidden><input type="checkbox" name="terms"><span>Tenho 13 anos ou mais e aceito os <a href="termos.html">Termos de Uso</a> e a <a href="privacidade.html">Política de Privacidade</a></span></label>'
 +'<p class="af-msg" id="authMsg" role="status" aria-live="polite"></p>'
 +'<button class="btn block authgo" type="submit" data-auth="in" id="authGo">Entrar</button></form>'
 +'<div class="auth-or"><span>ou continue com</span></div>'
 +'<div class="soc-row"><button class="gbtn" type="button" id="authGoogle">'+G+'<span id="authGoogleTxt">Google</span></button>'+(window.MESAI_CONFIG&&MESAI_CONFIG.appleLogin?'<button class="gbtn" type="button" id="authApple"><svg class="a-ico" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M16.4 12.6c0-2.6 2.1-3.800 2.2-3.900-1.200-1.800-3.100-2-3.700-2-1.600-.2-3.100.9-3.900.9s-2-.9-3.300-.9C6 6.800 4.400 7.800 3.500 9.400c-1.800 3.100-.5 7.700 1.300 10.200.8 1.200 1.800 2.600 3.100 2.600s1.700-.8 3.300-.8 2 .8 3.300.8 2.200-1.300 3-2.500c.9-1.400 1.300-2.800 1.300-2.900 0 0-2.400-1-2.400-4.200zM13.900 4.900c.7-.8 1.200-2 1-3.100-1 0-2.200.7-2.900 1.500-.6.700-1.200 1.900-1 3 1.100.1 2.200-.6 2.900-1.400z"/></svg><span>Apple</span></button>':'')+'</div></div>'
 +'<div class="auth-switch">Não tem conta? <button type="button" id="authSwitch">Criar conta</button></div>'
 +'<a class="auth-help" href="mailto:beyonddesign.empresa@gmail.com">'+HS+'<span>Problemas para acessar? Fale conosco</span></a>'
 +'<p class="auth-foot" id="authFoot" hidden>Ao cadastrar você concorda com os termos informados no formulário.</p>'
 +'<div class="auth-done" hidden><div class="auth-ok">'+IC.check+'</div><h3>Cadastro realizado!</h3><p>Enviamos um e-mail para <b id="authSent"></b>. Abra o link que mandamos para ativar a conta e depois volte aqui para entrar.</p><button class="btn block" type="button" id="authBack">Ir para o login</button></div></div>'}
var NIVEIS=[[0,'Chegando'],[50,'Frequentador'],[150,'Da casa'],[400,'Embaixador da parte alta']];function nivel(p){var a=NIVEIS[0],b=null;for(var i=0;i<NIVEIS.length;i++){if(p>=NIVEIS[i][0]){a=NIVEIS[i];b=NIVEIS[i+1]||null}}return{a:a,b:b}}
function renderPoints(){var c=$('ptCard');if(!c)return;var on=window.S2&&S2.on&&window.API&&API.user(),pt=on?(S2.points||0):points(),nv=ptsNivel(pt),done=!!(DST&&DST.done);
 var C='<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10" fill="#F5B82E"/><circle cx="12" cy="12" r="7.5" fill="none" stroke="#FFE08A" stroke-width="1.5"/><path d="M12 7.6l1.3 2.7 3 .4-2.2 2.1.5 3-2.6-1.4-2.6 1.4.5-3-2.2-2.1 3-.4z" fill="#fff"/></svg>';
 c.innerHTML='<button type="button" class="pc2" data-sheet="points" aria-label="Abrir Meus pontos"><span class="pd-coins" aria-hidden="true">'+C+C+'</span><span class="pc2t"><small>Seus pontos</small><b>'+pt+' <em>• '+esc(nv.a[1])+'</em></b></span><span class="pc2b'+(done?' ok':'')+'">'+(on?(done?'Ver pontos':'Check-in diário'):'Ganhar pontos')+'</span></button>'}
window.renderPoints=renderPoints;
function npsAsk(){try{var d=JSON.parse(localStorage.getItem('mesai-nps')||'{}'),now=Date.now();d.opens=(d.opens||0)+1;d.first=d.first||now;localStorage.setItem('mesai-nps',JSON.stringify(d));if(d.last&&now-d.last<120*864e5)return;if(d.opens<5||now-d.first<3*864e5)return;setTimeout(function(){if(!document.querySelector('.sheet.open,.onb.show')&&location.hash.indexOf('inicio')>-1)openSheet('nps')},20000)}catch(e){}}
function npsDone(){try{var d=JSON.parse(localStorage.getItem('mesai-nps')||'{}');d.last=Date.now();localStorage.setItem('mesai-nps',JSON.stringify(d))}catch(e){}}
function openSheet(k){lastFocus=document.activeElement;var T='',B='';
 if(k==='decide'){T='Onde vou comer?';DX.on=false;DX.n=0;B='<div class="dx">'+dxHtml()+'</div>'}
 else if(k==='filtros'){T='Filtros';B='<div id="fsheet">'+filtersHtml()+'</div>'}
 else if(k==='bairro'){T='Escolher bairro';B='<h3 class="sec-t">Disponíveis no Mesaí</h3>'+BAIRROS_ATIVOS.filter(function(n){return bairroQt(n)>0}).sort(function(a,b){return bairroQt(b)-bairroQt(a)}).map(function(n){return bairroRow(n)}).join('')+'<h3 class="sec-t">Em breve</h3>'+BAIRROS_MCZ.filter(function(n){return BAIRROS_ATIVOS.indexOf(n)<0}).map(function(n){return '<div class="opt brr off"><span>'+esc(n)+'</span><em>em breve</em></div>'}).join('')}
 else if(k==='pontos'){T='Como funcionam os pontos';B='<div class="pt-rules"><div class="pt-rule"><b>+10</b><span>Check-in em um lugar do Mesaí<small>Um por lugar a cada dia</small></span></div></div><h3 class="pt-h">Níveis</h3><ol class="pt-lvls">'+NIVEIS.map(function(x){return'<li><span>'+esc(x[1])+'</span><b>'+x[0]+' pts</b></li>'}).join('')+'</ol><p class="fine">Os pontos mostram o quanto você participa da comunidade. Eles não valem dinheiro e não podem ser trocados ou vendidos.</p>'}
else if(k==='nps'){T='Avaliar o Mesaí';npsDone();B='<form class="nps" id="npsForm"><img class="nps-ico" src="assets/icon-192.png" alt=""><p class="nps-q">De 0 a 10, quanto você recomendaria o Mesaí para amigos ou família?</p><div class="nps-grid" role="radiogroup" aria-label="Nota de 0 a 10">'+[0,1,2,3,4,5,6,7,8,9,10].map(function(n){return'<button type="button" role="radio" aria-checked="false" data-nps="'+n+'">'+n+'</button>'}).join('')+'</div><div class="nps-leg"><span>0 · Nada provável</span><span>10 · Com certeza</span></div><label class="nps-why">Por que você deu essa nota? <small>(opcional)</small><textarea name="why" maxlength="500" rows="3" placeholder="Conte o que achou"></textarea></label><button class="btn block" type="submit" disabled>Enviar</button></form>'}
else if(k==='edit'){T='Perfil';B='<form class="form" id="profForm"><label>Seu nome<input name="name" maxlength="40" value="'+esc(prof.name||'')+'" required></label>'+(window.API&&API.user()?'<label>Nome de usuário<span class="uname"><i>@</i><input name="user" maxlength="20" autocapitalize="none" autocomplete="off" spellcheck="false" placeholder="seunome" value="'+esc(S2.username||'')+'"></span><small class="fine">De 3 a 20 letras minúsculas, números, ponto ou _.</small></label>':'')+'<button class="btn block" type="submit">Salvar</button></form><div class="note only-local">É o nome que aparece nos seus comentários e na comunidade.</div>'}
 else if(k==='conta'){if(!(window.API&&API.user())){pedirConta('Crie sua conta para continuar');return}var u=API.user(),nb=Object.keys(S2.blocked||{}).length;T='Conta';B='<div class="group lst"><button class="row" data-sheet="edit"><span class="rl">Perfil</span><span class="rv">'+esc((prof.name||S2.name||'')+(S2.username?' · @'+S2.username:''))+'</span><i class="chev"></i></button><div class="row"><span class="rl">E-mail</span><span class="rv">'+esc(u.email||'')+'</span></div><div class="row"><span class="rl">Plano</span><span class="rv">Mesaí Grátis</span></div><button class="row" data-sheet="assin"><span class="rl">Gerenciar assinatura</span><i class="chev"></i></button>'+(nb?'<button class="row" data-blocked><span class="rl">Usuários bloqueados</span><span class="rv">'+nb+'</span><i class="chev"></i></button>':'')+'<button class="row" data-export><span class="rl">Baixar meus dados</span></button></div><div class="group lst"><button class="row" data-auth="out"><span class="rl">Sair</span></button>'+(S2.admin?'':'<button class="row danger" data-delacct><span class="rl">Excluir conta</span></button>')+'</div>'}else if(k==='assin'){T='Gerenciar assinatura';B='<p class="sheet-copy">Você não tem nenhuma assinatura ativa. Hoje todas as funções do Mesaí são grátis, e nada é cobrado.</p>'}else if(k==='security'){T='Conta e segurança';B=accountHtml()}
 else if(k==='notifcfg'){T='Notificações';B='<div class="group lst"><label class="row"><span class="rl">Notificações no app</span><input class="sw" type="checkbox" data-notif="app"'+(notif.app!==false?' checked':'')+'></label><label class="row"><span class="rl">Notificações por e-mail</span><input class="sw" type="checkbox" data-notif="email"'+(notif.email?' checked':'')+'></label></div><p class="fine">No app: lugares novos na sua região e respostas aos seus comentários. Por e-mail: novidades e lugares novos do Mesaí. Você pode desligar quando quiser.</p>'}else if(k==='notif'){T='Notificações';B=notifsHtml()+'<label class="opt">Novos lugares na região<input type="checkbox" data-notif="novos"'+(notif.novos?' checked':'')+'></label><label class="opt">Respostas e aprovação dos meus comentários<input type="checkbox" data-notif="comunidade"'+(notif.comunidade?' checked':'')+'></label><div class="note">Os avisos de lugar novo aparecem aqui, no sininho. Em breve eles também chegam no seu celular, mesmo com o app fechado.'+(hasPlus()?'':' Depois do teste de 7 dias, os alertas de lugar novo são um recurso do Mesaí+.')+'</div>'}
 else if(k==='lang'){T='Idioma';B='<label class="opt">Português (Brasil)<input type="radio" name="lg" checked></label><label class="opt"><span>English <small>em breve</small></span><input type="radio" name="lg" disabled></label><label class="opt"><span>Español <small>em breve</small></span><input type="radio" name="lg" disabled></label>'}
 else if(k==='theme'){T='Tema';var tm=themePref();B=[['light','Claro'],['dark','Escuro'],['auto','Automático']].map(function(o){return '<label class="opt">'+o[1]+'<input type="radio" name="th" value="'+o[0]+'"'+(tm===o[0]?' checked':'')+'></label>'}).join('')}
 else if(k==='points'){T='Meus pontos';B=ptsHtml();setTimeout(ptsLoad,0)}
 else if(k==='saved'){T='Lugares salvos';var sv=places.filter(function(p){return saved.has(p.id)});B=sv.length?listRows(sv,'unsave','Remover'):'<div class="empty">Você ainda não salvou nenhum lugar. Abra um lugar e toque em “Salvar lugar”.<br><a class="btn ghost" href="#/buscar">Explorar lugares</a></div>'}
 else if(k==='sugg'){T='Minhas sugestões';B=(sugg.length?listRows(sugg,'delsug','Excluir'):'<div class="empty">Nenhuma sugestão ainda.</div>')+'<button class="btn block" data-open-suggest>Sugerir um lugar</button>'}
 else if(k==='dono'){var dp=byId(DONO)||{};T='Sou o dono';B='<form class="form" id="donoForm"><p class="sheet-copy">'+esc(dn(dp)||'')+'</p><label>Seu nome<input name="nome" required minlength="2" maxlength="80" autocomplete="name"></label><label>Seu cargo<input name="cargo" maxlength="40" placeholder="Dono, gerente…"></label><label>WhatsApp do lugar<input name="zap" required inputmode="tel" minlength="8" maxlength="20" placeholder="(82) 9…"></label><label>Horário de funcionamento<input name="hor" maxlength="300" placeholder="Seg a sáb, 11h às 22h"></label><fieldset class="dono-difs"><legend>O lugar tem</legend>'+DIFS.slice(0,9).concat([['pet','Aceita pet'],['reserva','Aceita reserva']]).filter(function(d,i,a){return a.findIndex(function(x){return x[0]===d[0]})===i}).map(function(d){return '<label class="opt">'+esc(d[1])+'<input type="checkbox" name="dif" value="'+esc(d[0])+'"></label>'}).join('')+'</fieldset><label>Mais alguma coisa?<textarea name="msg" maxlength="800" rows="3"></textarea></label><button class="btn block" type="submit">Enviar para conferência</button><p class="fnote">Vamos falar com você no WhatsApp para confirmar que é do lugar.</p></form>'}
 else if(k==='help'){T='Central de ajuda';B='<div class="faq"><b>De onde vêm os lugares?</b><p>De pesquisa em sites oficiais, perfis do Instagram e guias da cidade, conferidos um a um. Ainda não visitamos cada local.</p><b>Como sei se tem mesas?</b><p>O detalhe mostra a evidência encontrada. Ligue antes de ir para confirmar.</p><b>Por que alguns lugares estão sem foto?</b><p>Só usamos fotos do próprio lugar ou com autorização. Sem foto, mostramos o logo do lugar.</p><b>Por que meu comentário não aparece?</b><p>Todo comentário passa por um filtro automático. Se tiver palavras proibidas, ele não é publicado.</p><b>Por que alguns lugares não aparecem no mapa?</b><p>Ainda estamos confirmando a localização exata deles. Use “Como chegar” na página do lugar.</p></div>'}
 else if(k==='about'){T='Sobre o Mesaí';B='<div class="group sobre-links"><a class="row" href="termos.html"><span class="rl">Termos de uso</span></a><a class="row" href="privacidade.html"><span class="rl">Política de privacidade</span></a><a class="row" href="privacidade.html#compartilhamos"><span class="rl">Com quem compartilhamos seus dados</span></a><button type="button" class="row" data-sheet="creditos"><span class="rl">Créditos das fotos</span></button><a class="row" href="excluir-conta.html"><span class="rl">Excluir minha conta</span></a></div><p class="sheet-copy">O Mesaí ajuda a descobrir restaurantes e lanchonetes onde dá para comer no local, começando pela parte alta de Maceió. Não é um app de entrega: não há pedido, pagamento nem reserva.</p>'}
 else if(k==='creditos'){T='Créditos das fotos';B=creditosHtml()}
 else if(k==='report'){T='Denunciar comentário';B='<p class="sheet-copy">Por que este comentário não deveria estar aqui? Analisamos as denúncias e removemos o que violar as regras da comunidade, em regra em até 24 horas.</p><button class="btn ghost block" data-rep="ofensivo">Ofensivo, agressivo ou discriminatório</button><button class="btn ghost block" data-rep="spam">Spam ou propaganda</button><button class="btn ghost block" data-rep="falso">Informação falsa ou golpe</button><button class="btn ghost block" data-rep="outro">Outro motivo</button>'}
 else if(k==='block'){T='Bloquear usuário';B='<p class="sheet-copy">Você deixa de ver os comentários desta pessoa no Mesaí. Ela não é avisada. Dá para desbloquear em Perfil › Conta › Usuários bloqueados.</p><button class="btn block" data-doblock>Bloquear</button><button class="btn ghost block" data-close>Cancelar</button>'}
 else if(k==='blocked'){T='Usuários bloqueados';var bl=Object.keys(S2.blocked||{});B=bl.length?'<p class="sheet-copy">Você não vê os comentários destas pessoas.</p>'+bl.map(function(id,i){return '<div class="mini"><span>Membro bloqueado '+(i+1)+'</span><button class="btn ghost" data-unblock="'+esc(id)+'">Desbloquear</button></div>'}).join(''):'<div class="empty">Você não bloqueou ninguém.</div>'}
 else if(k==='pend'){closeOverlays();go('admin');return}
 $('infoHead').textContent=T;$('infoBody').innerHTML=B;$('infoOverlay').classList.add('open');var c=$('infoOverlay').querySelector('.close');c.focus();
 draftFill();var f=$('profForm');if(f)f.onsubmit=function(e){e.preventDefault();var fd=new FormData(f);prof.name=String(fd.get('name')||'').trim()||'Visitante';store('mesai-profile',prof);renderProfile();setMyAvatar();var un=fd.get('user');un=un==null?null:String(un).trim().replace(/^@/,'').toLowerCase();var fim=function(){closeOverlays();toast('Perfil atualizado')};if(un===null||un===(S2.username||''))return fim();if(!/^[a-z0-9_.]{3,20}$/.test(un)){toast('Nome de usuário: use de 3 a 20 letras minúsculas, números, ponto ou _');return}var bt=f.querySelector('button[type=submit]');bt.disabled=true;API.setUsername(un).then(function(){S2.username=un;fim()},function(er){bt.disabled=false;toast(/taken|duplicate|23505/.test(String(er&&er.message||er))?'Esse nome de usuário já está em uso':'Não deu para salvar agora. Tente de novo.')})}}
function refreshSheet(){var o=$('infoOverlay');if(!o.classList.contains('open'))return;var h=$('infoHead').textContent;var K={'Lugares salvos':'saved','Minhas sugestões':'sugg'}[h];if(K)openSheet(K)}
function renderPhotos(){var h='';BASE.forEach(function(p){if(!p.fc||!p.fc.length)return;var a=photosOk[p.id];
 h+='<div class="card photo-q"><h3>'+esc(p.n)+'</h3><p>'+esc(p.obs||'')+'</p>'+p.fc.map(function(f,i){var cur=a&&a.u===f.u;return '<div class="cand"><img src="'+esc(f.u)+'" alt="" loading="lazy" referrerpolicy="no-referrer" data-oe="dim"><div><b>'+esc(f.t)+'</b><br>'+esc(f.n)+'<br><a href="'+esc(f.s)+'" target="_blank" rel="noopener noreferrer">Ver fonte</a>'+(f.t==='logo'?'<br>Logo: não usar como foto.':'<br><button class="btn'+(cur?' ghost':'')+'" data-usephoto="'+esc(p.id)+'|'+i+'">'+(cur?'Em uso · remover':'Usar como capa')+'</button>')+'</div></div>'}).join('')+'<label class="rights"><input type="checkbox" id="ok-'+esc(p.id)+'"'+(a?' checked':'')+'> Tenho autorização do titular para usar estas fotos no Mesaí.</label></div>'});
 $('photoQueue').innerHTML=h||'<div class="empty">Sem fotos candidatas.</div>'}
function renderAdmin(){renderPhotos();
 var pend=BASE.filter(function(p){return !p.pub});
 $('adminList').innerHTML=pend.map(function(p){var on=published.has(p.id);return '<div class="card"><h3>'+esc(p.n)+'</h3><p>'+esc(p.g)+' · '+esc(p.e)+'</p><p>Tel.: '+esc(p.t||'não informado')+' · Atendimento no local: <b>'+(on?'confirmado por você':'a confirmar')+'</b></p>'+(p.f?'<p><a href="'+esc(p.f)+'" target="_blank" rel="noopener noreferrer">Fonte</a> · ':'<p>')+'<a href="'+esc(p.m)+'" target="_blank" rel="noopener noreferrer">Ver no Google Maps</a></p><button class="btn block'+(on?' ghost':'')+'" data-pub="'+esc(p.id)+'">'+(on?'Despublicar':'Confirmei atendimento presencial · publicar')+'</button></div>'}).join('');
 $('adminSum').textContent=pend.length+' cadastros pendentes · '+pend.filter(function(p){return published.has(p.id)}).length+' publicados por você neste navegador.';
}
var SEED=[];
function ago(t){var m=Math.floor((Date.now()-t)/60000);return m<1?'agora':m<60?'há '+m+' min':m<1440?'há '+Math.floor(m/60)+' h':'há '+Math.floor(m/1440)+' d'}
function feedItems(){return S2.on?S2.feed:posts.filter(function(x){return x.status==='aprovado'||x.status==='pendente'||x.status==='rejeitado'}).concat(SEED)}
var CMF='';
function cmStories(){var cnt={};feedItems().forEach(function(x){if(x.place)cnt[x.place]=(cnt[x.place]||0)+1});
 var l=pubPlaces().filter(function(p){return allPhotos(p).length}).sort(function(a,b){return (cnt[b.id]||0)-(cnt[a.id]||0)||(b.id>a.id?1:-1)}).slice(0,12);
 return l.map(function(p){var n=cnt[p.id]||0;return '<button type="button" class="cm-st'+(n?' on':'')+'" data-cmplace="'+esc(p.id)+'" aria-label="Comentar sobre '+esc(p.n)+(n?' ('+n+' posts)':'')+'"><span class="cm-ring"><img src="'+esc(mini(allPhotos(p)[0]))+'" data-full="'+esc(/^assets\/places\//.test(allPhotos(p)[0])?allPhotos(p)[0]:'')+'" alt="" loading="lazy" referrerpolicy="no-referrer" data-oe="parent"></span><small>'+esc(p.n.split(/ [-|] /)[0])+'</small></button>'}).join('')}
function cmPost(x){var sv=!!x.sv,mine=sv?x.mine:x.id>0,p=x.place&&byId(x.place),nm=mine?'Você':(x.who||'Membro'),ph=p&&allPhotos(p)[0];
 return '<article class="cm-post"><div class="cm-pav">'+(mine?'<img loading="lazy" decoding="async" class="myav" src="" alt="">':'<span class="ini" aria-hidden="true">'+esc(nm[0])+'</span>')+'</div><div class="cm-pb">'
  +'<div class="cm-ph"><b>'+esc(nm)+(sv||mine?'':' <em class="tst">teste</em>')+'</b><span class="cm-time">· '+ago(sv?x.t:(mine?x.id:x.t))+'</span><span class="kind k-'+esc(x.kind)+'">'+esc(x.kind)+'</span></div>'
  +'<p class="cm-tx">'+esc(x.text)+'</p>'
  +(x.photo&&/^https:\/\/qheadmopevmckkmugugy\.supabase\.co\/storage\/v1\/object\/public\/comment-photos\//.test(x.photo)?'<button type="button" class="cm-img" data-cmzoom="'+esc(x.photo)+'" aria-label="Ver foto"><img src="'+esc(x.photo)+'" alt="Foto do post" loading="lazy" decoding="async"></button>':'')
  +(p?'<button type="button" class="cm-pl" data-open="'+esc(p.id)+'">'+(ph?'<img src="'+esc(mini(ph))+'" data-full="'+esc(/^assets\/places\//.test(ph)?ph:'')+'" alt="" loading="lazy" referrerpolicy="no-referrer" data-oe="parent">':'<span class="cm-pl-i">'+ico('pin')+'</span>')+'<span><b>'+esc(p.n)+'</b><small>'+esc(p.g)+' · '+esc(region(p))+'</small></span>'+ico('next')+'</button>':'')
  +(mine&&x.status==='pendente'?'<span class="badge">Aguardando aprovação · só você vê</span>':mine&&x.status==='rejeitado'?'<span class="badge no">Não aprovado</span>':'')
  +'<div class="post-f cm-acts">'+(sv?'':'<button data-like="'+x.id+'" class="'+(x.liked?'on':'')+'" aria-pressed="'+!!x.liked+'">'+ico('heart',!!x.liked)+' Curtir</button>')+(p?'<button data-share="'+esc(p.id)+'">'+ico('share')+' Compartilhar</button>':'')+(mine?'<button data-delpost="'+x.id+'">'+ico('trash')+' Excluir</button>':'')+(sv&&!mine&&x.uid?'<button data-report="'+esc(x.id)+'">Denunciar</button><button data-block="'+esc(x.uid)+'">Bloquear</button>':'')+'</div></div></article>'}
function renderFeed(){var sel=$('postPlace'),cur=sel.value;sel.innerHTML='<option value="">Marcar um lugar</option>'+pubPlaces().slice().sort(function(a,b){return a.n.localeCompare(b.n)}).map(function(p){return '<option value="'+esc(p.id)+'">'+esc(p.n)+'</option>'}).join('');sel.value=cur;cmPlaceOn();
 $('cmStories').innerHTML=cmStories();
 var all=feedItems(),it=all.filter(function(x){return !CMF||x.kind===CMF});
 $('feed').innerHTML=it.map(cmPost).join('')||(all.length?'<div class="cm-empty"><p>Nenhum post de '+esc(CMF==='Dica'?'dicas':CMF==='Elogio'?'elogios':'reclamações')+' ainda.</p></div>':'<div class="cm-empty"><b>A conversa começa com você</b><p>Conte como foi, deixe uma dica ou um elogio. Quem vai depois agradece.</p><button class="btn" type="button" data-cmwrite>Escrever o primeiro post</button></div>');
 setMyAvatar()}
function cmPlaceOn(){var s=$('postPlace');s.parentNode.classList.toggle('on',!!s.value)}
function cmOpen(){$('postForm').classList.add('open')}
document.addEventListener('focusin',function(e){if(e.target.id==='postText')cmOpen()});
document.addEventListener('input',function(e){if(e.target.id==='postText'){var t=e.target;t.style.height='auto';t.style.height=Math.min(t.scrollHeight,220)+'px';$('cmCount').textContent=t.value.length+'/280'}});
document.addEventListener('change',function(e){if(e.target.id==='postPlace')cmPlaceOn()});
document.addEventListener('click',function(e){var b=e.target.closest('[data-cmkind],[data-cmf],[data-cmplace],[data-cmwrite]');if(!b)return;
 if(b.dataset.cmkind){$('postKind').value=b.dataset.cmkind;b.parentNode.querySelectorAll('button').forEach(function(x){x.classList.toggle('on',x===b);x.setAttribute('aria-pressed',x===b)});return}
 if(b.dataset.cmf!==undefined){CMF=b.dataset.cmf;b.parentNode.querySelectorAll('button').forEach(function(x){x.classList.toggle('on',x===b);x.setAttribute('aria-selected',x===b)});renderFeed();return}
 if(b.dataset.cmplace){$('postPlace').value=b.dataset.cmplace;cmPlaceOn()}
 cmOpen();var t=$('postText');t.focus({preventScroll:true});$('postForm').scrollIntoView({behavior:'smooth',block:'center'})});
function screen(t){var m=[],x=t.toLowerCase();
 if(/(\bidiota\b|\bburro\b|\blixo\b|\bvagabund|\bfilho da p|\bputa\b|\bmerda\b|\bporra\b|\bcaralho\b|\bcorno\b|\bnojento\b|\bdesgraça)/.test(x))m.push('possível xingamento');
 if(/(vou (te |lhe )?(matar|bater|pegar)|vamos (pegar|bater)|ameaç|mato (ele|ela|vocês))/.test(x))m.push('possível ameaça');
 if(/(\d{3}\.?\d{3}\.?\d{3}-?\d{2}|\(?\d{2}\)?\s?9?\d{4}[-\s]?\d{4})/.test(x))m.push('contém CPF ou telefone');
 if(/(https?:\/\/|www\.)/.test(x))m.push('contém link');
 if(/(intoxica|vencid|barata|rato)/.test(x))m.push('acusação grave: exigir prova');
 if(t.replace(/[^A-ZÁÉÍÓÚÃÕÂÊÔÇ]/g,'').length>t.length*0.6&&t.length>20)m.push('texto em maiúsculas');
 return m}
function renderMod(){var pend=S2.on?S2.pend:posts.filter(function(x){return x.status==='pendente'});
 if(S2.on&&!S2.admin){$('modSum').textContent=API.user()?'Só moderadores veem os comentários pendentes de todos.':'Entre na sua conta para moderar.';$('modList').innerHTML='';return}
 $('modSum').textContent=pend.length+(pend.length===1?' comentário aguardando':' comentários aguardando')+'. Os comentários são publicados na hora, com filtro automático de palavras proibidas. Você pode remover qualquer um.';
 $('modList').innerHTML=pend.map(function(x){var m=x.flags||[];return '<div class="card"><h3>'+esc(x.kind)+(x.place&&byId(x.place)?' · '+esc(byId(x.place).n):'')+'</h3><p style="color:var(--ink);font-size:14px">'+esc(x.text)+'</p><span class="badge '+(m.length?'no':'ok')+'">'+(m.length?'Atenção: '+esc(m.join(', ')):'Triagem: nada suspeito')+'</span><div class="mod-row"><button class="btn ghost" data-reject="'+esc(x.id)+'">Remover</button></div></div>'}).join('')||'<div class="empty">Nenhum comentário para revisar.</div>'}
function initialAvatar(name){var l=(name||'?').trim().charAt(0).toUpperCase()||'?';var svg='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect width="100" height="100" fill="#e8e2d6"/><text x="50" y="50" dy=".35em" text-anchor="middle" font-family="sans-serif" font-size="46" fill="#5c564e">'+l+'</text></svg>';return 'data:image/svg+xml,'+encodeURIComponent(svg)}
function setMyAvatar(){var nm=(S2.on&&API.user()&&(S2.name||''))||prof.name||'';var src=(S2.on&&API.user()&&S2.avatar)||initialAvatar(nm);document.querySelectorAll('.myav').forEach(function(i){i.src=src})}
var avFile=$('avFile');if(avFile)avFile.onchange=function(){var f=avFile.files&&avFile.files[0];if(!f)return;if(!/^image\//.test(f.type)||f.size>26214400){toast('Escolha uma foto (JPG, PNG, WEBP ou HEIC) de até 25 MB');avFile.value='';return}if(!(S2.on&&API.user())){toast('Entre na conta para trocar a foto');avFile.value='';return}toast('Enviando foto…');shrinkImg(f).then(function(b){if(b.size>2097152)throw new Error('grande');return API.uploadAvatar(b)}).then(function(url){S2.avatar=url;setMyAvatar();toast('Foto atualizada')}).catch(function(err){toast(err&&err.message==='grande'?'Essa foto ficou grande demais. Tente outra.':err&&err.message==='formato'?'Não conseguimos abrir essa foto. Tente uma em JPG ou PNG.':netErr(err)?'Sem conexão. Tente trocar a foto de novo quando a internet voltar.':'Não foi possível trocar a foto. Tente de novo.')}).then(function(){avFile.value=''})};
function shrinkImg(f){return new Promise(function(ok,no){var u=URL.createObjectURL(f),im=new Image();im.onload=function(){var s=Math.min(1,800/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=Math.round(im.width*s);c.height=Math.round(im.height*s);c.getContext('2d').drawImage(im,0,0,c.width,c.height);URL.revokeObjectURL(u);c.toBlob(function(b){b?ok(b):no(new Error('formato'))},'image/jpeg',.85)};im.onerror=function(){URL.revokeObjectURL(u);no(new Error('formato'))};im.src=u})}
function renderSalvos(){var el=$('savedView');if(!el)return;var sv=pubPlaces().filter(function(p){return saved.has(p.id)});el.innerHTML=sv.length?sv.map(placeCard).join(''):'<div class="empty">Você ainda não salvou nenhum lugar. Toque no coração de um lugar para guardar aqui.<br><button class="btn ghost" data-go="buscar">Ver lugares</button></div>'}
function renderAll(){renderSalvos();renderBairro();renderPlan();renderMod();renderFeed();renderHome();renderSearch();renderProfile();renderAdmin();setMyAvatar();updateGreet();updateNotifBadge();androidStrip()}
var lastFocus=null;
function telHref(t){var d=String(t).replace(/\D/g,'');return d.length>=10?'+55'+d:d}
ICP.clock='<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>';
ICP.food='<path d="M7 3v7M5 3v5a2 2 0 0 0 4 0V3M7 10v11M17 21V3c-2 1-3.5 3.5-3.5 7v3H17"/>';
ICP.kid='<circle cx="12" cy="6.5" r="3"/><path d="M6.5 21v-4.5a5.5 5.5 0 0 1 11 0V21"/>';
ICP.paw='<circle cx="6.5" cy="10" r="1.8"/><circle cx="10" cy="5.8" r="1.8"/><circle cx="14" cy="5.8" r="1.8"/><circle cx="17.5" cy="10" r="1.8"/><path d="M8 17.5c0-3 1.9-5.5 4-5.5s4 2.5 4 5.5c0 2-1.8 2.8-4 2-2.2.8-4 0-4-2z"/>';
ICP.expand='<path d="M14 4h6v6M10 20H4v-6M20 4l-7 7M4 20l7-7"/>';
var DIAS=['Domingo','Segunda','Terça','Quarta','Quinta','Sexta','Sábado'];
function agoraMcz(){var f=new Intl.DateTimeFormat('en-US',{weekday:'short',hour:'2-digit',minute:'2-digit',hour12:false,timeZone:'America/Maceio'}).formatToParts(new Date()),g={};f.forEach(function(x){g[x.type]=x.value});return{d:['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].indexOf(g.weekday),m:(parseInt(g.hour,10)%24)*60+parseInt(g.minute,10)}}
function slotsDia(p,d){return(Array.isArray(p.h)?p.h:[]).filter(function(s){return s&&Array.isArray(s.d)&&s.d.indexOf(d)>-1}).map(function(s){return s.a+'–'+s.f})}
function hojeTxt(p){var o=openNow(p);if(o===null)return '';var a=agoraMcz(),r='';(p.h||[]).forEach(function(s){if(!s||!Array.isArray(s.d)||s.d.indexOf(a.d)<0)return;var A=+s.a.split(':')[0]*60+ +s.a.split(':')[1],B=+s.f.split(':')[0]*60+ +s.f.split(':')[1];if(o&&!r&&(B>A?(a.m>=A&&a.m<B):(a.m>=A||a.m<B)))r='até '+s.f;if(!o&&!r&&A>a.m)r='abre '+s.a});return r||'agora'}
var DMAP=null;
function openDetail(id){var p=byId(id);if(!p)return;if(recent[0]!==id)addRecent(id);lastFocus=document.activeElement;var s=saved.has(id);
 var dest='https://www.google.com/maps/dir/?api=1&destination='+encodeURIComponent(p.n+', '+p.e),fl=allPhotos(p).length,o=openNow(p),hoje=agoraMcz().d;
 if(DMAP){DMAP.remove();DMAP=null}
 var col=[];
 if(o!==null)col.push('<div class="'+(o?'on':'off')+'"><b>'+(o?'Aberto':'Fechado')+'</b><small>'+esc(hojeTxt(p))+'</small></div>');
 col.push(p.selo?'<div class="dselo"><b>'+ico('star',true)+'</b><small>'+esc(p.selo)+'</small></div>':'<div><b>'+ico('food')+'</b><small>'+esc(sing(p.g))+'</small></div>');
 if(p.pr)col.push('<div class="dpr"><b>'+preco(p)+'</b><small>por pessoa</small></div>');
 var extra=[];var of=['<li>'+ico('food')+'<span>Para comer no local</span></li>'];
 if(p.h){var sl=slotsDia(p,hoje);of.push('<li>'+ico('clock')+'<span>'+(sl.length?'Hoje: '+esc(sl.join(' e ')):'Fechado hoje')+'</span></li>')}
 if(p.t)of.push('<li>'+ico('phone')+'<a href="tel:'+telHref(p.t)+'">'+esc(p.t)+'</a></li>');var wa=waNum(p.t);if(wa)of.push('<li class="wa-li"><a class="wa-btn" href="https://wa.me/'+wa+'?text='+encodeURIComponent('Olá! Vi vocês no Mesaí e queria uma informação.')+'" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2c-1.6 0-3.1-.4-4.4-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.8-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.8 11.9 11.9 0 0 0 4.6 4c1.7.7 2.4.8 3.2.7.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3Z"/></svg>Chamar no WhatsApp</a></li>');
 if(p.ig)of.push('<li>'+ico('insta')+'<a href="https://www.instagram.com/'+esc(p.ig)+'/" target="_blank" rel="noopener noreferrer">@'+esc(p.ig)+'</a></li>');
 if(p.kid===true||p.kid===false)of.push('<li class="'+(p.kid?'':'no')+'">'+ico('kid')+'<span>'+(p.kid?'Aceita crianças':'Crianças')+'</span></li>');
 if(p.pet===true||p.pet===false)of.push('<li class="'+(p.pet?'':'no')+'">'+ico('paw')+'<span>'+(p.pet?'Aceita pets':'Pets')+'</span></li>');
 [['grupo','Bom para grupos'],['externa','Mesas ao ar livre'],['musica','Música ao vivo'],['reserva','Aceita reserva'],['estac','Estacionamento'],['acess','Entrada acessível'],['veg','Opções vegetarianas'],['cartao','Aceita cartão']].forEach(function(x){if(hasDif(p,x[0]))extra.push(x[1])});
  var longo=p.d&&p.d.length>170;
 $('detail').innerHTML='<div class="dhero">'+galHtml(p)
  +'<button class="dfab dback" data-close aria-label="Voltar">'+ico('back')+'</button>'
  +'<span class="dfabs"><button class="dfab" data-share="'+esc(p.id)+'" aria-label="Compartilhar">'+ico('share')+'</button><button class="dfab'+(s?' saved':'')+'" id="saveBtn" aria-pressed="'+s+'" aria-label="'+(s?'Remover dos salvos':'Salvar lugar')+'">'+ico('heart',!!s)+'</button></span>'
  +(fl>1?'<span class="dcount" data-galcount>1 / '+fl+'</span>':'')+'</div>'
  +'<div class="dcard'+(p.logo?' haslogo':'')+'">'+(p.logo?'<img loading="lazy" decoding="async" class="dlogo" src="'+esc(p.logo)+'" alt="Logo de '+esc(p.n)+'" referrerpolicy="no-referrer" data-oe="rm">':'')+'<h2 class="detail-title dt-c">'+esc(p.n)+'</h2>'+navHint(p.id)+'<p class="dsub-c">'+esc(p.c||p.g)+' em '+esc(region(p))+', Maceió</p><p class="dsub-a">'+esc(shortAddr(p))+'</p>'
  +'<div class="dstats">'+col.join('')+'</div>'
  +(p.d?'<section class="dsec"><p class="ddesc'+(longo?' clamp':'')+'">'+esc(p.d)+'</p>'+(longo?'<button class="btn ghost block dmore" type="button" data-dmore>Mostrar mais</button>':'')+'</section>':'')
  +((p.tags||[]).length?'<section class="dsec"><h3>O que comer aqui</h3><div class="dtags">'+p.tags.slice(0,8).map(function(x){return '<button type="button" data-homeq="'+esc(x)+'">'+esc(x)+'</button>'}).join('')+'</div></section>':'')
   +'<section class="dsec"><h3>O que esse lugar oferece</h3><ul class="dofer">'+of.join('')+'</ul>'+(extra.length?'<ul class="dextra">'+extra.map(function(x){return '<li>'+ico('check')+esc(x)+'</li>'}).join('')+'</ul>':'')+(p.gp?'<p class="dfonte">Preço, pratos citados e comodidades vêm de avaliações e dados do Google Maps e podem mudar. Confirme com o lugar.</p>':'')+'</section>'
  +'<section class="dsec"><h3>Horários</h3>'+(p.h?'<dl class="dhours">'+[1,2,3,4,5,6,0].map(function(d){var sl=slotsDia(p,d);return '<div'+(d===hoje?' class="hoje"':'')+'><dt>'+DIAS[d]+(d===hoje?' · hoje':'')+'</dt><dd>'+(sl.length?esc(sl.join(' e ')):'Fechado')+'</dd></div>'}).join('')+'</dl>':'<p class="sec-s">Ainda não informado.</p>')+'</section>'
  +'<section class="dsec"><h3>Onde você vai estar</h3><p class="sec-s">'+esc(shortAddr(p))+'</p>'+(valid(p)?'<div class="dmap"><div id="dmap" role="img" aria-label="Mapa com a localização de '+esc(p.n)+'"></div><a class="dfab dmap-go" href="'+dest+'" target="_blank" rel="noopener noreferrer" aria-label="Abrir no mapa">'+ico('expand')+'</a></div>':'')+'</section>'
  +'<section class="dsec"><h3>Quem esteve aqui menciona</h3><p class="sec-s">Esteve aqui? Marque o que viu e ajude quem vai depois.</p><div class="ambs">'+AMB.map(function(a){if(a==='Aceita pets'&&(p.pet===false||region(p)==='Shopping Pátio'))return '<button class="amb amb-off" disabled aria-disabled="true" title="O shopping não permite pets">Não aceita pets</button>';var on=(amb[p.id]||[]).indexOf(a)>-1;var n=(S2.amb[p.id]&&S2.amb[p.id][a])||0;return '<button class="amb'+(on?' on':'')+'" data-amb="'+esc(p.id)+'|'+esc(a)+'" aria-pressed="'+on+'">'+(on?ico('check')+' ':'')+esc(a)+(n?' · '+n:'')+'</button>'}).join('')+'</div><button class="btn ghost block" data-checkin="'+esc(p.id)+'">'+ico('pin')+' Estive aqui · +10 pontos</button></section><section class="dsec ddono"><p class="sec-s">É o dono deste lugar? <button type="button" class="link" data-dono="'+esc(p.id)+'">Atualizar informações</button></p></section></div>'
  +'<div class="dbar"><div class="dbar-t"><b>'+esc(p.n)+'</b>'+openBadge(p)+'</div><a class="btn dgo" href="'+dest+'" target="_blank" rel="noopener noreferrer">Como chegar</a></div>';
 $('saveBtn').onclick=function(){toggleSave(id);openDetail(id)};
 if(valid(p)&&window.GMAPS&&GMAPS.on()){var o0=openNow(p)===true;GMAPS.mini($('dmap'),p,p.logo?'<img loading="lazy" decoding="async" src="'+esc(p.logo)+'" alt="">':'<b>'+esc(dn(p).charAt(0))+'</b>','mpin2'+(o0?' aberto':'')).catch(function(){})}
 else if(valid(p))loadLeaflet().then(function(){if(!document.getElementById('dmap'))return;DMAP=L.map('dmap',{zoomControl:false,dragging:false,scrollWheelZoom:false,doubleClickZoom:false,touchZoom:false,boxZoom:false,keyboard:false,tap:false,attributionControl:true}).setView([p.lat,p.lng],16);L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png',{maxZoom:20,subdomains:'abcd',detectRetina:false,attribution:'© OpenStreetMap © CARTO'}).addTo(DMAP);L.marker([p.lat,p.lng],{interactive:false,icon:L.divIcon({className:'mpin'+(o?' aberto':''),html:'<span></span>',iconSize:[30,30],iconAnchor:[15,30]})}).addTo(DMAP);setTimeout(function(){if(DMAP)DMAP.invalidateSize()},80)}).catch(function(){});
 var ov=$('detailOverlay'),reab=ov.classList.contains('open');ov.classList.add('open');if(!reab){ov.querySelector('.sheet').scrollTop=0;ov.querySelector('.dback').focus({preventScroll:true})}}
document.addEventListener('click',function(e){var b=e.target.closest('[data-dmore]');if(!b)return;var d=b.previousElementSibling,ab=d.classList.toggle('clamp');b.textContent=ab?'Mostrar mais':'Mostrar menos'});
function toggleSave(id){if(!saved.has(id)&&window.wlNeeded&&wlNeeded()){pedirConta('Crie sua conta para salvar lugares',function(){toggleSave(id)});return}setTimeout(refreshSheet,0);var was=saved.has(id);if(was){saved.delete(id);toast('Removido dos salvos')}else{saved.add(id);toast('Lugar salvo');NATIVE.haptic('ok')}
 if(S2.on&&API.user()){(was?API.unsave(id):API.save(id)).catch(function(){})}store('mesai-saved',Array.from(saved));renderAll()}
function closeOverlays(){document.querySelectorAll('.overlay.open').forEach(function(o){o.classList.remove('open')});if(lastFocus&&lastFocus.focus)lastFocus.focus()}
function toast(m){var t=$('toast');var bad=/n[ãa]o |erro|falh|indispon|inv[áa]lid|tente/i.test(m);t.className='toast '+(bad?'t-bad':'t-ok');t.innerHTML='<span class="t-ic" aria-hidden="true">'+(bad?'<svg viewBox="0 0 24 24" fill="none"><path d="M12 8v5M12 16.5v.5" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>':'<svg viewBox="0 0 24 24" fill="none"><path d="m7 12.5 3.2 3L17 8.5" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>')+'</span><span class="t-tx"></span>';t.querySelector('.t-tx').textContent=m;t.setAttribute('role',bad?'alert':'status');void t.offsetWidth;t.classList.add('show');clearTimeout(window.tt);window.tt=setTimeout(function(){t.classList.remove('show')},Math.min(7000,Math.max(3500,m.length*70)))}
document.addEventListener('click',function(e){if(e.target.closest&&e.target.closest('#toast')){clearTimeout(window.tt);$('toast').classList.remove('show')}});
var VIEWS=['inicio','buscar','comunidade','salvos','em-alta','perfil','admin','planos'];
var TITLES={inicio:'Mesaí — descubra onde comer',buscar:'Buscar · Mesaí',comunidade:'Comunidade · Mesaí','em-alta':'Em alta · Mesaí',salvos:'Salvos · Mesaí',perfil:'Perfil · Mesaí',admin:'Pendentes · Mesaí',planos:'Planos · Mesaí'};
function route(){var v=(location.hash||'').replace(/^#\/?/,'');if(VIEWS.indexOf(v)<0||(!PLANOS&&v==='planos'))v='inicio';document.body.classList.toggle("is-home",v==='inicio');updateGreet();
 VIEWS.forEach(function(x){$('view-'+x).classList.toggle('on',x===v)});
 document.querySelectorAll('.nav').forEach(function(n){var on=n.dataset.go===v||((v==='admin'||v==='planos')&&n.dataset.go==='perfil');n.classList.toggle('active',on);if(on)n.setAttribute('aria-current','page');else n.removeAttribute('aria-current')});
 closeOverlays();window.scrollTo(0,0);document.title=TITLES[v];if(v==='perfil')renderPoints()}
function go(v){if(location.hash==='#/'+v)route();else location.hash='#/'+v}
function resetSearch(){S.cat='Tudo';S.region='Tudo';S.flags=[];S.q='';$('searchInput').value=''}
document.addEventListener('click',function(e){var t=e.target.closest('button');if(!t)return;var D=t.dataset;if(D.apkHide!==undefined){store('mesai-apk-hide',true);androidStrip();return}if(D.share!==undefined){var sp=BASE.filter(function(x){return x.id===D.share})[0]||places.filter(function(x){return x.id===D.share})[0];if(sp){NATIVE.share({title:sp.n+' · Mesaí',text:sp.n+' — '+sp.g+' em '+region(sp)+'. Achei no Mesaí:',url:'https://lucastenoriodesign.github.io/mesai-app/?lugar='+encodeURIComponent(sp.id)}).then(function(r){if(r==='copied')toast('Link copiado')}).catch(function(){})}return}
 if(D.quick){var q=D.quick;resetSearch();if(q==='aberto'){S.mode='list';if(pubPlaces().some(function(p){return openNow(p)!==null})){S.flags=['open'];toast('Mostrando só quem está aberto agora')}else toast('Ainda não temos horários confirmados. Mostrando todos os lugares.');renderSearch();go('buscar')}
  else if(q==='shopping'){S.flags=['shop'];S.mode='list';renderSearch();go('buscar')}
  else if(q==='mapa'){S.mode='map';renderSearch();go('buscar')}
  else if(q==='perto'){toast('Buscando sua localização…');NATIVE.locate().then(function(){S.sort='dist';S.mode='list';renderSearch();go('buscar');if(!pubPlaces().some(function(p){return NATIVE.distance(p)!=null}))toast('Ainda poucos lugares têm coordenada confirmada')}).catch(function(){toast('Não consegui sua localização. Ative o GPS e tente de novo.')})}
  return}
 if(D.fcat!==undefined||D.freg!==undefined||D.fflag!==undefined||D.fsort!==undefined||D.fclear!==undefined||D.fapply!==undefined){if(D.fapply!==undefined){closeOverlays();S.mode='list';renderSearch();renderHome();go('buscar');return}if(D.fclear!==undefined){S.cat='Tudo';S.region='Tudo';S.flags=[];S.sort='comp'}if(D.fcat!==undefined)S.cat=D.fcat;if(D.freg!==undefined)S.region=D.freg;if(D.fsort!==undefined)S.sort=D.fsort;if(D.fflag!==undefined){var fi2=S.flags.indexOf(D.fflag);if(fi2>-1)S.flags.splice(fi2,1);else S.flags.push(D.fflag)}$('fsheet').innerHTML=filtersHtml();renderHome();return}
 if(D.go){go(D.go);return}
 if(D.onboard!==undefined){closeOverlays();onbOpen();return}
 if(D.interest){var key=D.interest;if(interest.indexOf(key)<0)interest.push(key);store('mesai-interest',interest);renderPlan();toast('Anotado! Ainda não há cobrança: avisamos antes de começar.');return}
 if(D.bairro){bairro=D.bairro;store('mesai-bairro',bairro);resetSearch();renderBairro();renderAll();closeOverlays();toast('Bairro: '+bairro);return}
 if(D.notifRead!==undefined){buildNotifs();store('mesai-notif-read',NOTIFS.map(function(n){return n.id}));updateNotifBadge();openSheet('notif');toast('Notificações marcadas como lidas');return}
if(D.filtToggle!==undefined){var fr=$('filters'),o=fr.hidden;fr.hidden=!o;$('filtBtn').setAttribute('aria-expanded',String(o));return}
if(D.sheet){openSheet(D.sheet);return}
 if(D.cleardata!==undefined){clearAll();return}
 if(D.navstep){navStep(+D.navstep);return}
 if(D.open){navFrom(t,D.open);openDetail(D.open);return}
 if(D.homecat!==undefined){resetSearch();S.cat=D.homecat;renderSearch();go('buscar');return}
 if(D.hcat!==undefined){resetSearch();S.cat=D.hcat;S.mode='list';renderSearch();go('buscar');return}if(D.cat!==undefined){S.cat=D.cat;renderSearch();return}
 if(D.region!==undefined){S.region=D.region;renderSearch();return}
 if(D.flag){var fi=S.flags.indexOf(D.flag);if(fi>-1)S.flags.splice(fi,1);else S.flags.push(D.flag);renderSearch();return}
 if(D.surprise!==undefined){var pool=pubPlaces().filter(match);if(!pool.length){toast('Nenhum lugar com esses filtros. Limpe a busca ou mude a região.');return}openDetail(pool[Math.floor(Math.random()*pool.length)].id);return}
 if(D.amb){var q=D.amb.split('|');var cur=amb[q[0]]||[];var ix=cur.indexOf(q[1]);if(S2.on&&API.user()){(ix>-1?API.unmark(q[0],q[1]):API.mark(q[0],q[1])).catch(function(){})}if(ix>-1)cur.splice(ix,1);else cur.push(q[1]);amb[q[0]]=cur;store('mesai-amb',amb);var sh=$('detailOverlay').querySelector('.sheet'),st=sh?sh.scrollTop:0;openDetail(q[0]);if(sh)sh.scrollTop=st;return}
 if(D.dono){if(!(S2.on&&API.user())){toast('Entre na sua conta para atualizar o lugar');authScreenOpen();return}DONO=D.dono;openSheet('dono');return}if(D.checkin){doCheckin(D.checkin);return}
 if(D.heart){toggleSave(D.heart);return}
 if(D.unsave){toggleSave(D.unsave);return}
 if(D.usephoto){var a=D.usephoto.split('|'),pl=byId(a[0]),f=pl.fc[Number(a[1])];if(photosOk[pl.id]&&photosOk[pl.id].u===f.u){delete photosOk[pl.id];store('mesai-photos',photosOk);renderAll();toast('Foto removida');return}if(!$('ok-'+pl.id).checked){toast('Marque a autorização antes de usar a foto');return}photosOk[pl.id]={u:f.u,s:f.s};store('mesai-photos',photosOk);renderAll();toast('Foto atualizada');return}
 if(D.pub){if(published.has(D.pub))published.delete(D.pub);else published.add(D.pub);store('mesai-published',Array.from(published));renderAll();toast(published.has(D.pub)?'Publicado':'Despublicado');return}
 if((D.approve||D.reject)&&S2.on){API.setStatus(D.approve||D.reject,D.approve?'aprovado':'rejeitado').then(function(){toast(D.approve?'Aprovado':'Rejeitado');return syncComments()}).catch(function(){toast('Não conseguimos conectar. Tente de novo em instantes.')});return}
 if(D.approve||D.reject){var pp=posts.find(function(x){return x.id===Number(D.approve||D.reject)});pp.status=D.approve?'aprovado':'rejeitado';store('mesai-posts',posts);renderAll();toast(D.approve?'Aprovado':'Rejeitado');return}
 if(D.like){var q=posts.concat(SEED).find(function(x){return x.id===Number(D.like)});q.liked=!q.liked;store('mesai-posts',posts);renderFeed();return}
 if(D.report){if(!API.user()){pedirConta('Crie sua conta para denunciar');return}window.__rep=D.report;openSheet('report');return}
 if(D.rep){var rid=window.__rep;API.report(rid,D.rep).then(function(){closeOverlays();toast('Denúncia enviada. Obrigado por avisar.');return syncComments()}).catch(function(){closeOverlays();toast('Não foi possível enviar agora (ou você já denunciou este comentário).')});return}
 if(D.block){if(!API.user()){pedirConta('Crie sua conta para bloquear');return}window.__blk=D.block;openSheet('block');return}
 if(D.doblock!==undefined){API.block(window.__blk).then(function(){closeOverlays();toast('Usuário bloqueado');return syncComments()}).catch(function(){toast('Não conseguimos conectar. Tente de novo em instantes.')});return}
 if(D.blocked!==undefined){openSheet('blocked');return}
 if(D.unblock){API.unblock(D.unblock).then(function(){toast('Usuário desbloqueado');return syncComments()}).then(function(){openSheet('blocked')}).catch(function(){toast('Não conseguimos conectar. Tente de novo em instantes.')});return}
 if(D.delpost&&S2.on){API.delComment(D.delpost).then(function(){toast('Mensagem excluída');return syncComments()}).catch(function(){toast('Não conseguimos conectar. Tente de novo em instantes.')});return}
 if(D.delpost){posts=posts.filter(function(x){return x.id!==Number(D.delpost)});store('mesai-posts',posts);renderFeed();toast('Mensagem excluída');return}
 if(D.delsug){sugg=sugg.filter(function(s){return s.id!==D.delsug});saved.delete(D.delsug);store('mesai-suggestions',sugg);store('mesai-saved',Array.from(saved));places=BASE.concat(sugg);renderAll();toast('Sugestão excluída');refreshSheet();return}
 if(D.reset!==undefined){resetSearch();renderSearch();return}
 if(D.openSuggest!==undefined){lastFocus=t;$('suggestOverlay').classList.add('open');$('suggestForm').name.focus();return}
 if(t.hasAttribute('data-close')){closeOverlays();return}
});
document.querySelectorAll('.overlay').forEach(function(o){o.addEventListener('click',function(e){if(e.target===o)closeOverlays()})});
document.addEventListener('change',function(e){var t=e.target;if(t.dataset&&t.dataset.notif){notif[t.dataset.notif]=t.checked;store('mesai-notif',notif);toast('Preferência salva');if(t.dataset.notif==='app')updateNotifBadge();if(t.dataset.notif==='email'){if(!(window.API&&API.user())){t.checked=false;notif.email=false;store('mesai-notif',notif);pedirConta('Crie sua conta para receber e-mails')}else API.setEmailOpt(t.checked).catch(function(){toast('Não deu para salvar no servidor agora')})}}});
document.addEventListener('keydown',function(e){if(e.key==='Escape')closeOverlays();if(e.key==='Tab'){var o=document.querySelector('.overlay.open')||(!$('onb').hidden&&$('onb'));if(!o)return;var f=o.querySelectorAll('button:not([disabled]),a[href],input:not([disabled]),select,textarea');if(!f.length)return;var a=f[0],z=f[f.length-1];if(e.shiftKey&&document.activeElement===a){e.preventDefault();z.focus()}else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus()}}});
$('sortBtn').onclick=function(){NATIVE.haptic();if(S.sort==='comp'){S.sort='az';return renderSearch()}if(S.sort==='az'){S.sort='reg';return renderSearch()}if(S.sort==='reg'){$('sortBtn').textContent='Buscando sua localização…';return NATIVE.locate().then(function(){S.sort='dist';renderSearch()}).catch(function(){S.sort='comp';renderSearch();toast('Sem acesso à localização. Ative nas configurações para ver o que está perto.')})}S.sort='comp';renderSearch()};
$('modeList').onclick=function(){S.mode='list';renderSearch()};
$('modeMap').onclick=function(){S.mode='map';renderSearch()};
$('searchInput').oninput=function(e){S.q=e.target.value.trim();renderSearch()};
$('homeSearch').onsubmit=function(e){e.preventDefault();var q=$('homeInput').value.trim();resetSearch();S.q=q;$('searchInput').value=q;$('homeInput').value='';renderSearch();go('buscar')};
$('locationButton').onclick=function(){openSheet('bairro')};
function clearAll(){if(!confirm('Apagar favoritos, sugestões, mensagens, fotos aplicadas e perfil deste navegador?'))return;['mesai-saved','mesai-suggestions','mesai-published','mesai-posts','mesai-photos','mesai-profile','mesai-notif','mesai-seen-places','mesai-new-alerts','mesai-notif-read','mesai-onboarded','mesai-interest','mesai-amb','mesai-checkins','mesai-trial','mesai-bairro','mesai-recent'].forEach(function(k){try{localStorage.removeItem(k)}catch(e){}});saved=new Set();sugg=[];interest=[];recent=[];amb={};checkins=[];bairro='Cidade Universitária';posts=[];published=new Set();photosOk={};prof={name:'Visitante'};notif={novos:true,comunidade:true};closeOverlays();places=BASE.slice();resetSearch();renderAll();toast('Dados apagados')}
CATS.slice(1).forEach(function(c){var o=document.createElement('option');o.value=c[0];o.textContent=c[1];$('sugCat').appendChild(o)});
$('suggestForm').onsubmit=function(e){e.preventDefault();var f=new FormData(e.target),name=String(f.get('name')||'').trim();if(!name)return;if(String(f.get('website')||''))return;if(!spamOk('sug',name))return;var cat=String(f.get('category')||'Restaurantes'),about=String(f.get('about')||'').trim();
 var logged=S2.on&&API.user();if(logged){var sq={name:name,category:cat,about:about};API.suggest(sq).then(function(){toast('Recebemos sua sugestão. Vamos conferir antes de publicar.')}).catch(function(){var q=load('mesai-sug-q',[]);q.push(sq);store('mesai-sug-q',q);toast('Sem conexão agora. Guardamos sua sugestão e enviamos quando a internet voltar.')})}
 var p={id:'sug-'+Date.now(),n:name,g:cat,c:cat,r:'Cidade Universitária',e:about||'Endereço a confirmar',d:'Sugestão da comunidade, aguardando revisão.',t:null,ev:'a_confirmar',pub:false,f:null,m:null,lat:null,lng:null,foto:null,h:null,suggested:true};
 sugg.unshift(p);store('mesai-suggestions',sugg);places=BASE.concat(sugg);e.target.reset();closeOverlays();renderAll();if(!logged)toast('Sugestão guardada em Minhas sugestões. Entre na sua conta para enviar à equipe.')};
$('postForm').onsubmit=function(e){e.preventDefault();var tx=$('postText').value.trim();if(!tx)return;if(e.target.website&&e.target.website.value)return;if(!spamOk('post',tx))return;
 if(S2.on){if(!API.user()){spamUndo('post',tx);pedirConta('Crie sua conta para comentar');return}var pb=e.target.querySelector('[type=submit]');pb.disabled=true;pb.classList.add('busy');(CMPHOTO?API.uploadCommentPhoto(CMPHOTO):Promise.resolve(null)).then(function(url){return API.addComment({place_id:$('postPlace').value||null,kind:$('postKind').value,body:tx,flags:screen(tx),photo_url:url}).catch(function(e){if(url)API.delCommentPhoto(url).catch(function(){});throw e})}).then(function(){cmPhotoClear();$('postText').value='';$('postText').style.height='';$('cmCount').textContent='0/280';$('postForm').classList.remove('open');draftClear('postText');toast('Comentário publicado');return syncComments()}).catch(function(err){spamUndo('post',tx);toast(netErr(err)?'Sem conexão. Seu texto continua aqui; tente de novo quando a internet voltar.':(/permitid/i.test(String(err&&(err.message||err)))?'Seu comentário tem palavras não permitidas. Revise e tente de novo.':'Não deu para publicar agora. Saia e entre de novo na sua conta e tente outra vez.'))}).then(function(){pb.disabled=false;pb.classList.remove('busy')});return}
posts.unshift({id:Date.now(),text:tx,kind:$('postKind').value,place:$('postPlace').value||null,status:'aprovado',flags:screen(tx)});store('mesai-posts',posts);$('postText').value='';$('postText').style.height='';$('cmCount').textContent='0/280';$('postForm').classList.remove('open');renderAll();toast('Comentário publicado')};

var onbI=0;
function onbShow(i,dir){var ss=document.querySelectorAll('.onb-s');ss.forEach(function(x,k){x.classList.toggle('on',k===i);x.classList.toggle('out',k<i);x.setAttribute('aria-hidden',k!==i)});document.querySelectorAll('#onbDots i').forEach(function(d,k){d.classList.toggle('on',k===i)});$('onbNext').textContent=i===2?'Começar':'Continuar';$('onb').classList.toggle('offer',i===3);onbI=i}
function onbOpen(){$('onb').hidden=false;onbShow(0);$('onbNext').focus()}
function onbClose(){$('onb').hidden=true;store('mesai-onboarded',true)}
$('onbNext').onclick=function(){if(onbI>=3||(!PLANOS&&onbI>=2))onbClose();else onbShow(onbI+1)};
var opSel='anual',ofeSel='destaque';
function ofTab(c){$('ofTabC').classList.toggle('on',c);$('ofTabE').classList.toggle('on',!c);$('ofTabC').setAttribute('aria-selected',c);$('ofTabE').setAttribute('aria-selected',!c);$('ofPaneC').hidden=!c;$('ofPaneE').hidden=c;$('ofTitle').innerHTML=c?'A primeira semana<br>é por nossa conta':'Mais gente sentando<br>na sua mesa';$('ofKick').textContent=c?'7 dias grátis para testar tudo':'Planos para donos de estabelecimento'}
$('ofTabC').onclick=function(){ofTab(true)};$('ofTabE').onclick=function(){ofTab(false)};
document.querySelectorAll('.of3-opt').forEach(function(b){b.onclick=function(){var g=b.parentNode;g.querySelectorAll('.of3-opt').forEach(function(x){x.classList.toggle('on',x===b);x.setAttribute('aria-checked',x===b)});if(b.dataset.ofc){opSel=b.dataset.ofc;0}else{ofeSel=b.dataset.ofe;$('onbOfferE').textContent='Quero o plano '+(ofeSel==='premium'?'Premium':'Destaque')}}});
$('onbOfferE').onclick=function(){if(interest.indexOf(ofeSel)<0)interest.push(ofeSel);store('mesai-interest',interest);onbClose();toast('Anotado! Avisamos quando a assinatura para estabelecimentos abrir.')};
$('onbOffer').onclick=function(){trialBegin();renderPlan();onbClose();updateNotifBadge();setTimeout(function(){pushNotify('Seu Mesaí+ está liberado','Até '+trialEndText()+'. O teste termina sozinho, sem cobrança.','trial')},700)};
$('onbFree').onclick=onbClose;$('onbX').onclick=onbClose;
$('onbSkip').onclick=onbClose;$('onbRestore').addEventListener('click',function(){toast('Ainda não há compras nesta versão.')});
(function(){var x0=null,t=$('onb');t.addEventListener('touchstart',function(e){x0=e.touches[0].clientX},{passive:true});t.addEventListener('touchend',function(e){if(x0==null)return;var dx=e.changedTouches[0].clientX-x0;x0=null;if(dx<-50&&onbI<(PLANOS?3:2))onbShow(onbI+1);else if(dx>50&&onbI>0)onbShow(onbI-1)},{passive:true})})();
document.addEventListener('keydown',function(e){if($('onb').hidden)return;if(e.key==='ArrowRight'&&onbI<(PLANOS?3:2))onbShow(onbI+1);if(e.key==='ArrowLeft'&&onbI>0)onbShow(onbI-1)});
function authScreenOpen(){var s=$('authScreen');s.innerHTML='<div class="as-hero"><img loading="lazy" decoding="async" src="assets/places/container-alagoano-ambiente-g1.jpg" alt=""><img loading="lazy" decoding="async" class="as-logo" src="assets/mesai-logo-branco.png" alt="Mesaí"></div><div class="as-sheet">'+authHtml()+'<button class="as-skip" id="authSkip" type="button">Explorar sem conta →</button></div>';s.hidden=false;s.scrollTop=0}
function mzWelcome(n){var o=document.createElement('div');o.className='mz-welcome';o.innerHTML='<div class="mz-chk"><svg viewBox="0 0 52 52"><circle cx="26" cy="26" r="24"/><path d="M15 27l7 7 15-16"/></svg></div><h2>'+(n?'Boas-vindas, '+esc(n.split(' ')[0])+'!':'Tudo pronto!')+'</h2><p>Bora achar onde comer?</p>';document.body.appendChild(o);setTimeout(function(){o.classList.add('out')},1500);setTimeout(function(){o.remove()},1900)}
function authScreenClose(){var s=$('authScreen');if(s.hidden)return;s.hidden=true;s.innerHTML='';if(!load('mesai-onboarded',false))onbOpen()}
document.addEventListener('click',function(e){if(e.target.closest('#authSkip'))authScreenClose()});
(function(){var logged=false;try{logged=!!(typeof API!=='undefined'&&API.user())}catch(e){}
var LUGAR=(new URLSearchParams(location.search)).get('lugar');if(LUGAR&&places.some(function(p){return p.id===LUGAR})){setTimeout(function(){window.LUGAR_LIVRE=true;openDetail(LUGAR)},300)}if(!LUGAR&&!load('mesai-onboarded',false)&&!(typeof API!=='undefined'&&!(API.user()&&API.user().id)))onbOpen()})();

var interest=load('mesai-interest',[]);
/* Teste de 7 dias só começa com aceite explícito (mesai-trial-ok); o antigo mesai-trial era gravado até para quem recusava. */
var trialStart=load('mesai-trial-ok',null);function trialBegin(){if(!trialStart){trialStart=Date.now();store('mesai-trial-ok',trialStart)}}
function trialLeft(){if(!trialStart)return 0;var ms=trialStart+7*86400000-Date.now();return ms>0?Math.ceil(ms/86400000):0}
/* Mesaí+: liberado durante o teste de 7 dias. Assinatura real ainda não existe (mesai-plus fica falso até a cobrança entrar). */
function hasPlus(){if(!PLANOS)return true;return trialLeft()>0||load('mesai-plus',false)===true}
function planWho(c){$('plansC').hidden=!c;$('plansE').hidden=c;$('planC').classList.toggle('on',c);$('planE').classList.toggle('on',!c);$('planC').setAttribute('aria-pressed',c);$('planE').setAttribute('aria-pressed',!c)}
$('planC').onclick=function(){planWho(true)};$('planE').onclick=function(){planWho(false)};
function renderPlan(){var d=trialLeft();if($('rvPlan'))$('rvPlan').textContent=!trialStart?'7 dias grátis':d>0?'Teste · até '+trialEndText():'Teste encerrado';var t=$('trialStatus');if(!t)return;if(!trialStart){t.innerHTML='Seus 7 dias grátis estão disponíveis. Comece quando quiser. <button class="btn" id="trialGo" type="button" style="margin-top:10px;width:100%">Começar 7 dias grátis</button>';$('trialGo').onclick=function(){trialBegin();renderPlan();toast('Mesaí+ liberado até '+trialEndText()+'. Você não precisa cancelar.')}}else t.textContent=d>0?'Seu Mesaí+ vai até '+trialEndText()+'. O teste termina sozinho, sem cobrança.':'Seu teste terminou. Você não foi cobrado. Seus lugares salvos continuam aqui.'}
window.addEventListener('hashchange',route);
renderAll();route();

if('serviceWorker' in navigator&&/^https?:$/.test(location.protocol)){window.addEventListener('load',function(){try{var hadSW=!!navigator.serviceWorker.controller,rl=false;navigator.serviceWorker.addEventListener('controllerchange',function(){if(hadSW&&!rl){rl=true;location.reload()}});navigator.serviceWorker.register('sw.js').then(function(r){r.update();document.addEventListener('visibilitychange',function(){if(!document.hidden)r.update()})}).catch(function(){})}catch(e){}})}

/* Banners da tela inicial: indicador acompanha o arrasto lateral */
(function(){
 var t=document.getElementById('btrack');if(!t)return;
 var dots=document.querySelectorAll('#bdots i'),ticking=false,cur=0;
 function upd(){ticking=false;var w=t.clientWidth||1,i=Math.round(t.scrollLeft/w);i=Math.min(dots.length-1,Math.max(0,i));if(i===cur)return;cur=i;for(var k=0;k<dots.length;k++)dots[k].classList.toggle('on',k===i)}
 t.addEventListener('scroll',function(){if(!ticking){ticking=true;requestAnimationFrame(upd)}},{passive:true});
})();

/* Notificações de exemplo (lista local, ainda sem envio real) */
/* Notificações reais, montadas com o que existe no app (sem exemplos inventados) */
var NOTIFS=[];
function noBairro(p){var r=region(p);return r==='Shopping Pátio'?'no Pátio Shopping':(/^(Cidade|Serraria|Santa)/.test(r)?'na ':/^Antares/.test(r)?'em ':'no ')+r}
function nQuando(at){var f=new Intl.DateTimeFormat('pt-BR',{day:'2-digit',month:'2-digit',timeZone:'America/Maceio'}),d=f.format(new Date(at));return d===f.format(new Date())?'Hoje':d===f.format(new Date(Date.now()-86400000))?'Ontem':d}
function nLinha(p){return noBairro(p)+(p.pr?', '+preco(p).replace(/^A/,'a').replace(/R\$ /g,'R$\u00a0')+' por pessoa':'')+'.'+(openNow(p)===true?' Aberto agora.':'')}
function buildNotifs(){
 var read=load('mesai-notif-read',[]),pp=(typeof pubPlaces==='function'?pubPlaces():[]),out=[];
 var d=new Date(),dia=d.toISOString().slice(0,10),k=(d.getFullYear()*372+d.getMonth()*31+d.getDate())%Math.max(pp.length,1),h=pp[k];
 if(h)out.push({id:'dia-'+dia,k:'dia',t:'Que tal '+dn(h)+' hoje?',p:sing(h.g)+' '+nLinha(h),d:'Hoje',open:h.id,img:pic(h)});
 var w=NSEM[agoraMcz().d],a=w&&w[1],nq=!w?0:(a.indexOf('cat:')===0?pp.filter(function(p){return p.g===a.slice(4)}):comFlags(pp,a.slice(3).split(','))).length;
 if(nq>=3)out.push({id:'sem-'+dia,k:'sem',t:w[0],p:nq+' '+w[3]+'.',d:'Hoje',ir:a,img:'assets/cat-'+w[2]+'-26.webp'});
 if(notif.novos!==false&&hasPlus()){var nv=newAlerts().filter(function(a){var x=byId(a.id);return x&&visible(x)&&inBairro(x)}).sort(function(a,b){return b.at-a.at});
  nv.slice(0,6).forEach(function(a){var x=byId(a.id);out.push({id:'novo-'+x.id,k:'lugar',t:dn(x).replace(/ - (Serraria|Graciliano Ramos|Antares)$/,''),novo:1,p:(NFR[x.g]||'Lugar novo no guia')+' '+nLinha(x),d:nQuando(a.at),open:x.id,img:pic(x)})});
  if(nv.length>6)out.push({id:'novos-'+nv.length+'-'+nv[0].id,k:'mais',t:'Mais '+(nv.length-6)+(nv.length===7?' lugar novo':' lugares novos'),p:'Veja a lista completa no Mesaí.',d:nQuando(nv[6].at),ir:'cat:Tudo',ic:'pin'})}
 if(PLANOS&&trialStart)out.push({id:'trial-start',k:'trial',t:trialLeft()>0?'Seu Mesaí+ está liberado':'Seus 7 dias grátis terminaram',p:trialLeft()>0?'Até '+trialEndText()+'. O teste termina sozinho, sem cobrança.':'Você não foi cobrado. Seus lugares salvos continuam aqui.',d:nQuando(trialStart),ic:'check'});
 var pts=points();if(pts>0)out.push({id:'pts-'+pts,k:'pontos',t:'Você já tem '+pts+' pontos',p:'Cada check-in em um lugar soma 10. Continue juntando.',d:'',sheet:'points',coin:1});
 out.forEach(function(n){n.u=read.indexOf(n.id)<0});
 NOTIFS=out;return out}
function notifsHtml(){buildNotifs();var un=NOTIFS.filter(function(n){return n.u}).length;
 return '<div class="nhead"><span>'+(un?un+(un===1?' não lida':' não lidas'):'Tudo lido')+'</span>'+(un?'<button class="link" data-notif-read>Marcar todas como lidas</button>':'')+'</div><div class="nlist">'+notifItems()+'</div><h3 class="nday">Preferências</h3>'}
function notifItems(){return NOTIFS.map(function(n){
 var im=n.img?'<img src="'+esc(mini(n.img))+'" data-full="'+esc(/^assets\/places\//.test(n.img)?n.img:'')+'" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" data-oe="empty">':n.coin?COIN:ico(n.ic||'food'),
 at=n.open?' data-open="'+esc(n.open)+'"':n.ir?' data-nir="'+esc(n.ir)+'"':n.sheet?' data-sheet="'+n.sheet+'"':'',tg=at?'button':'div';
 return '<'+tg+(at?' type="button"':'')+at+' data-nid="'+esc(n.id)+'" class="nitem k-'+n.k+(n.u?' unread':'')+'"><span class="nico'+(n.img?'':' ntile')+'" aria-hidden="true">'+im+'</span><span class="nbody"><span class="ntop"><b>'+esc(n.t)+'</b>'+(n.d?'<time>'+esc(n.d)+'</time>':'')+'</span><span class="np">'+(n.novo?'<em class="nnovo">Novo</em>':'')+esc(n.p)+'</span></span>'+(n.u?'<span class="ndot" role="img" aria-label="Não lida"></span>':'')+'</'+tg+'>'}).join('')}
/* Tocar em um aviso marca só ele como lido; as sugestões abrem a busca já filtrada */
document.addEventListener('click',function(e){var b=e.target.closest('[data-nid]');if(!b)return;var r=load('mesai-notif-read',[]);if(r.indexOf(b.dataset.nid)<0){store('mesai-notif-read',r.concat([b.dataset.nid]).slice(-80));updateNotifBadge()}
 var v=b.dataset.nir;if(!v)return;closeOverlays();resetSearch();if(v.indexOf('cat:')===0)S.cat=v.slice(4);else S.flags=v.slice(3).split(',');S.mode='list';renderSearch();go('buscar')},true);
/* Créditos das fotos (Perfil > Sobre): saíram de cima das imagens e ficam reunidos aqui */
function creditosHtml(){return '<p class="sheet-copy">As fotos são de clientes e dos próprios lugares, publicadas no Google Maps, no Instagram e no Restaurant Guru. Alguma foto é sua e você quer tirar? Escreva para <a href="mailto:beyonddesign.empresa@gmail.com?subject=Foto%20no%20Mesa%C3%AD">beyonddesign.empresa@gmail.com</a>.</p><div class="creds">'+pubPlaces().slice().sort(function(a,b){return a.n.localeCompare(b.n)}).map(function(p){if(p.fonteColeta)return '<p><b>'+esc(dn(p))+'</b><a href="'+esc(p.fonteColeta)+'" target="_blank" rel="noopener noreferrer">Restaurant Guru</a></p>';var g=[],o=0;photos(p).forEach(function(u){var a=p.fa&&p.fa[u];if(a&&!/^Instagram/.test(a)){if(g.indexOf(a)<0)g.push(a)}else o=1});var x=g.length?g.join(', ')+' (Google Maps)':'';if(o)x+=(x?' e ':'')+'divulgação do lugar';return x?'<p><b>'+esc(dn(p))+'</b>'+esc(x)+'</p>':''}).join('')+'</div>'}


/* Alertas de lugar novo (Mesaí+): compara os lugares publicados com os que este aparelho já conhecia.
   Primeira vez = só marca o que já existe (sem alerta). Depois, todo lugar publicado que aparecer no bairro vira alerta por 14 dias. */
function newAlerts(){var now=Date.now();return load('mesai-new-alerts',[]).filter(function(a){return a&&a.id&&now-a.at<14*86400000})}
function checkNewPlaces(){
 var seen=load('mesai-seen-places',null),ids=places.filter(visible).map(function(p){return p.id});
 if(!seen){store('mesai-seen-places',ids);return 0}
 var fresh=ids.filter(function(id){return seen.indexOf(id)<0});
 if(!fresh.length)return 0;
 store('mesai-seen-places',seen.concat(fresh));
 var al=newAlerts(),now=Date.now();
 fresh.forEach(function(id){if(!al.some(function(a){return a.id===id}))al.push({id:id,at:now})});
 store('mesai-new-alerts',al.slice(-10));
 var mine=fresh.filter(function(id){var x=byId(id);return x&&inBairro(x)});
 if(mine.length&&notif.novos!==false&&hasPlus()){updateNotifBadge();toast(mine.length===1?'Lugar novo no guia: '+byId(mine[0]).n:mine.length+' lugares novos no guia')}
 return mine.length}
/* Contador de notificações não lidas no sininho */
function updateNotifBadge(){buildNotifs();var n=notif.app===false?0:NOTIFS.filter(function(x){return x.u}).length,b=document.getElementById('nBadge');if(!b)return;b.textContent=n>9?'9+':String(n);b.hidden=!n;b.setAttribute('aria-label',n+' notificações não lidas');var rn=document.getElementById('rvNotif');if(rn){rn.textContent=n?(n>9?'9+':String(n)):'';rn.hidden=!n;rn.setAttribute('aria-label',n+' não lidas')}}
(function(){if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',updateNotifBadge);else updateNotifBadge()})();

/* Saudação na home: bom dia / boa tarde / boa noite + nome */
function updateGreet(){var g=document.getElementById('greet');if(!g)return;var hr=parseInt(new Intl.DateTimeFormat('pt-BR',{hour:'numeric',hour12:false,timeZone:'America/Maceio'}).format(new Date()),10)||0,p=(hr<5||hr>=18)?'Boa noite':hr<12?'Bom dia':'Boa tarde';var nm=(S2.on&&API.user()&&S2.name)||'';g.textContent=nm?p+', '+nm.split(' ')[0]+'!':p+'!';g.hidden=!document.body.classList.contains('is-home')}

/* Exemplos que se revezam no campo de busca (param quando a pessoa foca ou digita, e com "reduzir movimento") */
(function(){var ex=['caldinho','pizza barata','espetinho','feijoada','aniversário','música ao vivo','carne de sol'],i=0,ins=[$('homeInput'),$('searchInput')].filter(Boolean);
 if(!ins.length||(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches))return;
 setInterval(function(){i=(i+1)%ex.length;ins.forEach(function(el){if(document.activeElement!==el&&!el.value)el.placeholder='Buscar “'+ex[i]+'”'})},3500)})();
/* Se o servidor demorar, mostra o cadastro local em vez de ficar carregando */
if(LOADING)setTimeout(function(){if(LOADING){LOADING=false;renderAll()}},2500);

/* Galeria do detalhe do lugar: carrossel com troca automática e tela cheia ao tocar */
var GAL={t:null,last:0};
function allPhotos(p){var l=(Array.isArray(p.fotos)?p.fotos:[]).filter(Boolean);if(!l.length&&pic(p))l=[pic(p)];return l.slice(0,8)}
function galHtml(p){var l=allPhotos(p);if(!l.length)return photo(p,'dph');var c=COV[p.g]||['#efe9df','#5c564e'];
 return '<div class="gal" style="--c1:'+c[0]+';--c2:'+c[1]+'"><div class="gal-track" data-galtrack>'+l.map(function(u,i){return '<button type="button" class="gal-s" data-galopen="'+i+'" aria-label="Ver foto '+(i+1)+' de '+l.length+' em tela cheia"><img src="'+esc(u)+'" alt="Foto '+(i+1)+' de '+esc(p.n)+'" '+(i?'loading="lazy" ':'')+'referrerpolicy="no-referrer" data-oe="parent">'+'</button>'}).join('')+'</div>'+(l.length>1?'<div class="gal-dots" aria-hidden="true">'+l.map(function(u,i){return '<i'+(i?'':' class="on"')+'></i>'}).join('')+'</div>':'')+'</div>'}
function galStart(){clearInterval(GAL.t);var t=document.querySelector('[data-galtrack]');if(!t||t.children.length<2)return;if(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 GAL.t=setInterval(function(){var t=document.querySelector('[data-galtrack]');if(!t||!t.offsetParent||document.querySelector('.lb')){if(!t)clearInterval(GAL.t);return}
  if(Date.now()-GAL.last<7000)return;var w=t.clientWidth,i=Math.round(t.scrollLeft/w),n=t.children.length;t.scrollTo({left:((i+1)%n)*w,behavior:'smooth'})},3500)}
function galDots(t){var i=Math.round(t.scrollLeft/Math.max(1,t.clientWidth)),d=t.parentNode.querySelectorAll('.gal-dots i'),hc=t.closest('.dhero'),cn=hc&&hc.querySelector('[data-galcount]');if(cn)cn.textContent=(i+1)+' / '+t.children.length;d.forEach(function(x,k){x.classList.toggle('on',k===i)})}
function lbOpen(srcs,i){var o=document.createElement('div');o.className='lb';o.setAttribute('role','dialog');o.setAttribute('aria-label','Fotos do lugar');
 o.innerHTML='<button type="button" class="lb-x" data-lbx aria-label="Fechar fotos"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg></button><div class="lb-track">'+srcs.map(function(u){return '<div class="lb-s"><img loading="lazy" decoding="async" src="'+esc(u)+'" alt="" referrerpolicy="no-referrer"></div>'}).join('')+'</div><div class="lb-n"></div>';
 document.body.appendChild(o);var t=o.querySelector('.lb-track'),n=o.querySelector('.lb-n');
 function upd(){n.textContent=srcs.length>1?(Math.round(t.scrollLeft/Math.max(1,t.clientWidth))+1)+' / '+srcs.length:''}
 t.addEventListener('scroll',upd);t.scrollLeft=i*t.clientWidth;upd();
 o.addEventListener('click',function(e){if(e.target.closest('[data-lbx]')||e.target.classList.contains('lb-s')||e.target===t)lbClose()})}
function lbClose(){var o=document.querySelector('.lb');if(o)o.remove()}
document.addEventListener('keydown',function(e){if(e.key==='Escape')lbClose()});
document.addEventListener('scroll',function(e){var t=e.target;if(t&&t.matches&&t.matches('[data-galtrack]')){galDots(t);GAL.last=Date.now()}},true);
document.addEventListener('pointerdown',function(e){if(e.target.closest&&e.target.closest('[data-galtrack]'))GAL.last=Date.now()},true);
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('[data-galopen]');if(!b)return;var t=b.parentNode;var s=[].map.call(t.querySelectorAll('img'),function(x){return x.getAttribute('src')});lbOpen(s,[].indexOf.call(t.children,b))});
try{new MutationObserver(function(){galStart()}).observe(document.getElementById('detail'),{childList:true})}catch(e){}

/* Notificação dentro do app (aparece no topo, como um push) */
function trialEndText(){var d=new Date(trialStart+7*86400000);return d.toLocaleString('pt-BR',{timeZone:'America/Maceio',day:'2-digit',month:'2-digit',hour:'2-digit',minute:'2-digit'}).replace(', ',', às ')}
var PN={t:null};
function pushNotify(title,body,kind){var old=document.querySelector('.pushn');if(old)old.remove();clearTimeout(PN.t);
 var n=document.createElement('button');n.type='button';n.className='pushn';n.setAttribute('role','status');
 n.innerHTML='<span class="pn-ico"><img loading="lazy" decoding="async" src="img/logo-app.png" alt=""></span><span class="pn-b"><span class="pn-h"><b>Mesaí</b><small>agora</small></span><strong>'+esc(title)+'</strong><span class="pn-t">'+esc(body)+'</span></span>';
 document.body.appendChild(n);requestAnimationFrame(function(){requestAnimationFrame(function(){n.classList.add('in')})});
 function bye(){n.classList.remove('in');setTimeout(function(){n.remove()},350)}
 n.addEventListener('click',function(){bye();try{store('mesai-notif-read',(load('mesai-notif-read',[])).concat([kind==='trial'?'trial-start':kind]));}catch(e){}openSheet('notif');updateNotifBadge()});
 var y0=null;n.addEventListener('touchstart',function(e){y0=e.touches[0].clientY},{passive:true});n.addEventListener('touchmove',function(e){if(y0!==null&&e.touches[0].clientY-y0<-24){y0=null;bye()}},{passive:true});
 PN.t=setTimeout(bye,6000)}

/* Ícones automáticos nos botões (consistência visual em todas as telas) */
(function(){
 var MAP=[[/^(Baixar)/,'download'],[/^Enviar sugest/,'send'],[/^(Sugerir)/,'plus'],[/^(Publicar|Confirmei)/,'check'],[/^(Ver todos|Ver detalhes|Ver \d|Nenhum lugar)/,'search'],[/^Abrir no Google Maps/,'pin'],[/^(Entrar|Ir para o login)/,'login'],[/^Sair/,'logout'],[/^(Salvar nova senha|Salvar)$/,'check'],[/^(Excluir|Apagar|Remover|Em uso)/,'trash'],[/^(Rever a introdu|Limpar filtros)/,'refresh'],[/^Usar como capa/,'image']];
 function deco(root){
  var bs=(root||document).querySelectorAll('.btn:not(.act):not(.go):not([data-ico])');
  for(var i=0;i<bs.length;i++){var b=bs[i];b.setAttribute('data-ico','1');
   if(b.querySelector('.i'))continue;
   var t=(b.textContent||'').trim(),n=null;
   for(var k=0;k<MAP.length;k++){if(MAP[k][0].test(t)){n=MAP[k][1];break}}
   if(n)b.insertAdjacentHTML('afterbegin',ico(n))}}
 var busy=false;
 function run(){if(busy)return;busy=true;try{deco(document)}finally{busy=false}}
 function start(){run();try{new MutationObserver(function(){run()}).observe(document.body,{childList:true,subtree:true})}catch(e){}}
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();

/* Falha de imagem sem JS inline (compatível com CSP): cada <img loading="lazy" decoding="async" data-oe=...> escolhe o tratamento. */
document.addEventListener('error',function(e){var t=e.target;if(!t||t.tagName!=='IMG'||!t.dataset||!t.dataset.oe)return;if(t.dataset.full){t.src=t.dataset.full;delete t.dataset.full;return}var k=t.dataset.oe,s=t.parentNode;if(k==='rm')t.remove();else if(k==='vph'){t.remove();if(s&&!s.querySelector('img'))s.classList.add('empty')}else if(k==='empty'){t.remove();if(s)s.classList.add('empty')}else if(k==='dim')t.style.opacity=.25;else if(k==='parent'&&s)s.remove()},true);

/* Anti-spam no aparelho (o servidor também limita): intervalo mínimo, limite por janela e texto repetido. */
function spamUndo(k,txt){try{var key='mesai-rl-'+k,h=String(txt).toLowerCase().replace(/\s+/g,' ').trim(),a=JSON.parse(localStorage.getItem(key)||'[]').filter(function(x){return x.h!==h});localStorage.setItem(key,JSON.stringify(a))}catch(er){}}
function netErr(err){return !navigator.onLine||!err||!err.status}
function spamOk(k,txt){try{var key='mesai-rl-'+k,now=Date.now(),R={post:[30000,5,600000],sug:[60000,5,86400000]}[k],a=JSON.parse(localStorage.getItem(key)||'[]').filter(function(x){return now-x.t<86400000}),last=a[a.length-1];
 if(last&&now-last.t<R[0]){toast('Calma! Espere alguns segundos para enviar de novo.');return false}
 if(a.filter(function(x){return now-x.t<R[2]}).length>=R[1]){toast('Você enviou muitas mensagens. Tente de novo mais tarde.');return false}
 var h=String(txt).toLowerCase().replace(/\s+/g,' ').trim();if(a.some(function(x){return x.h===h&&now-x.t<3600000})){toast('Você já enviou isso.');return false}
 a.push({t:now,h:h});localStorage.setItem(key,JSON.stringify(a.slice(-20)));return true}catch(er){return true}}

/* Navegar entre lugares da mesma lista arrastando o cartão (não a foto) */
var NAV={ids:[],i:-1};
function navFrom(btn,id){if(btn.closest('#detail'))return;var el=btn.parentElement,ids=[];while(el&&el!==document.body){var l=[].map.call(el.querySelectorAll('[data-open]'),function(b){return b.dataset.open});ids=l.filter(function(x,k){return l.indexOf(x)===k&&byId(x)});if(ids.length>1||el.matches('.view,section,.sheet,#app'))break;el=el.parentElement}NAV=ids.length>1&&ids.indexOf(id)>-1?{ids:ids,i:ids.indexOf(id)}:{ids:[],i:-1}}
function navHint(id){if(NAV.ids.length<2||NAV.ids[NAV.i]!==id)return '';var n=NAV.ids.length;return '<div class="dnav"><button type="button" data-navstep="-1" aria-label="Lugar anterior"'+(NAV.i?'':' disabled')+'>‹</button><span>'+(NAV.i+1)+' de '+n+'</span><button type="button" data-navstep="1" aria-label="Próximo lugar"'+(NAV.i<n-1?'':' disabled')+'>›</button></div>'}
function navStep(d){var j=NAV.i+d;if(j<0||j>=NAV.ids.length)return;NAV.i=j;openDetail(NAV.ids[j]);var dt=$('detail');if(dt){dt.scrollTop=0;var c=dt.querySelector('.dcard');if(c){c.classList.add(d>0?'nav-in-r':'nav-in-l')}}}
(function(){var x0=null,y0=0;document.addEventListener('touchstart',function(e){var c=e.target.closest&&e.target.closest('#detail .dcard');if(!c||e.target.closest('.leaflet-container,.hscroll,input,textarea')){x0=null;return}x0=e.touches[0].clientX;y0=e.touches[0].clientY},{passive:true});document.addEventListener('touchend',function(e){if(x0===null)return;var dx=e.changedTouches[0].clientX-x0,dy=e.changedTouches[0].clientY-y0;x0=null;if(Math.abs(dx)>70&&Math.abs(dy)<45&&NAV.ids.length>1)navStep(dx<0?1:-1)},{passive:true})})();

document.addEventListener('submit',function(e){if(e.target.id!=='donoForm')return;e.preventDefault();var f=new FormData(e.target),b=e.target.querySelector('[type=submit]'),zi=e.target.zap,zd=String(f.get('zap')||'').replace(/\D/g,'');if(zd.length<10||zd.length>13){fieldErr(zi,'Digite o WhatsApp com DDD, por exemplo (82) 99999-9999.');return}fieldErr(zi,'');b.disabled=true;
 API.ownerClaim({place_id:DONO,owner_name:String(f.get('nome')||'').trim(),role:String(f.get('cargo')||'').trim()||null,whatsapp:String(f.get('zap')||'').trim(),hours:String(f.get('hor')||'').trim()||null,difs:f.getAll('dif').map(String),message:String(f.get('msg')||'').trim()||null})
 .then(function(){draftClear('dono-hor');draftClear('dono-msg');closeOverlays();toast('Recebemos! Vamos conferir e falar com você.');openDetail(DONO)}).catch(function(err){b.disabled=false;toast(netErr(err)?'Sem conexão. Seus dados continuam aqui; tente de novo quando a internet voltar.':err.status===400?'Confira os campos e tente de novo':'Não deu para enviar agora. Tente de novo em instantes.')})});
function fieldErr(inp,msg){if(!inp)return;var id=inp.name+'-err',el=document.getElementById(id);if(!msg){if(el)el.remove();inp.removeAttribute('aria-invalid');return}if(!el){el=document.createElement('small');el.id=id;el.className='ferr';el.setAttribute('role','alert');inp.insertAdjacentElement('afterend',el)}el.textContent=msg;inp.setAttribute('aria-invalid','true');inp.setAttribute('aria-describedby',id);inp.focus()}
/* Rascunhos (cenários 02 e 14): só texto livre, nunca contato, e-mail ou senha. Ficam na sessão do app. */
var DRAFT={postText:'#postText','dono-hor':'#donoForm [name=hor]','dono-msg':'#donoForm [name=msg]'};
function draftClear(k){try{sessionStorage.removeItem('mesai-draft-'+k)}catch(er){}}
function draftFill(){Object.keys(DRAFT).forEach(function(k){var el=document.querySelector(DRAFT[k]);if(!el||el.value)return;var v=null;try{v=sessionStorage.getItem('mesai-draft-'+k)}catch(er){}if(v){el.value=v;el.dispatchEvent(new Event('input',{bubbles:true}))}})}
document.addEventListener('input',function(e){Object.keys(DRAFT).forEach(function(k){if(e.target.matches&&e.target.matches(DRAFT[k])){try{sessionStorage.setItem('mesai-draft-'+k,String(e.target.value).slice(0,800))}catch(er){}}})});
/* Reenvio das sugestões guardadas sem internet (cenário 13) */
function flushSug(){var q=load('mesai-sug-q',[]);if(!q.length||!(S2.on&&API.user())||!navigator.onLine)return;var item=q[0];API.suggest(item).then(function(){var r=load('mesai-sug-q',[]);r.shift();store('mesai-sug-q',r);if(!r.length)toast('Sua sugestão guardada foi enviada.');else flushSug()}).catch(function(){})}
window.addEventListener('online',flushSug);setTimeout(flushSug,4000);setTimeout(draftFill,0);
/* Barra de abas encolhe ao rolar para baixo e volta ao subir ou ao tocar */
(function(){var bar=document.querySelector('nav.bottom');if(!bar)return;var last=scrollY,tk=false;
 function upd(){tk=false;var y=scrollY,d=y-last;if(y>60&&d>3)bar.classList.add('min');else if(d<-3||y<60)bar.classList.remove('min');if(Math.abs(d)>3)last=y}
 addEventListener('scroll',function(){if(!tk){tk=true;requestAnimationFrame(upd)}},{passive:true});
 bar.querySelector('.dock').addEventListener('click',function(e){if(bar.classList.contains('min')){e.preventDefault();e.stopPropagation();bar.classList.remove('min')}},true);
 addEventListener('hashchange',function(){bar.classList.remove('min');last=scrollY});})();
/* Entrada escalonada só na 1ª vez que cada tela abre (quanto mais usada, menos animação) */
(function(){var vistos={};function entra(){var v=document.querySelector('.view.on');if(!v||vistos[v.id])return;vistos[v.id]=1;
 var it=v.querySelectorAll('.cw,.hero,.cm-post,.cat,.place,.row');for(var i=0;i<it.length&&i<8;i++){var e=it[i];e.style.setProperty('--i',i);e.classList.remove('mz-in');void e.offsetWidth;e.classList.add('mz-in')}}
 addEventListener('hashchange',function(){setTimeout(entra,30)});setTimeout(entra,400);})();
/* Coração pulsa ao salvar (feedback exagerado só para a ação importante) */
document.addEventListener('click',function(e){var b=e.target.closest('[data-heart]');if(!b)return;setTimeout(function(){var n=document.querySelectorAll('[data-heart="'+b.dataset.heart+'"]');n.forEach(function(x){x.classList.remove('mz-pop');void x.offsetWidth;x.classList.add('mz-pop')})},10)},true);
document.addEventListener('contextmenu',function(e){if(e.target.closest('img,picture,[style*="background-image"]'))e.preventDefault()});
document.addEventListener('dragstart',function(e){if(e.target.tagName==='IMG')e.preventDefault()});
window.MESAI_PRONTO=true;document.dispatchEvent(new Event('mesai-pronto'));

document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('[data-nps]');if(!b)return;var f=b.closest('form');f.querySelectorAll('[data-nps]').forEach(function(x){var on=x===b;x.classList.toggle('on',on);x.setAttribute('aria-checked',on)});f.dataset.score=b.dataset.nps;f.querySelector('[type=submit]').disabled=false});
document.addEventListener('submit',function(e){if(e.target.id!=='npsForm')return;e.preventDefault();var f=e.target,s=+f.dataset.score,w=(f.why.value||'').trim(),bt=f.querySelector('[type=submit]');bt.disabled=true;bt.textContent='Enviando…';
 var ok=function(){npsDone();closeOverlays();toast('Obrigado! Sua opinião ajuda a melhorar o Mesaí.')};
 if(!(window.API&&window.S2&&S2.on)){ok();return}
 API.nps(s,w).then(ok,function(){bt.disabled=false;bt.textContent='Enviar';toast('Sem conexão. Tente enviar de novo.')})});
npsAsk();

function themePref(){try{return localStorage.getItem('mesai-theme')||'light'}catch(e){return 'light'}}
document.addEventListener('change',function(e){var x=e.target;if(x&&x.name==='th'){try{localStorage.setItem('mesai-theme',x.value)}catch(_){}if(window.mesaiTheme)mesaiTheme();var l=document.getElementById('themeVal');if(l)l.textContent={light:'Claro',dark:'Escuro',auto:'Automático'}[x.value]}});
document.addEventListener('DOMContentLoaded',function(){var l=document.getElementById('themeVal');if(l)l.textContent={light:'Claro',dark:'Escuro',auto:'Automático'}[themePref()]});

/* Distância nos cartões: só quando a pessoa já liberou a localização (não pede sozinho) */
(function(){function go(){try{NATIVE.locate().then(function(){refreshOpen()}).catch(function(){})}catch(e){}}
function go2(){try{NATIVE.locate().then(function(){try{localStorage.setItem('mesai-loc','1')}catch(e){}refreshOpen()}).catch(function(){try{localStorage.setItem('mesai-loc','0')}catch(e){}})}catch(e){}}
var st=null;try{st=localStorage.getItem('mesai-loc')}catch(e){}
if(st==='1')go2();else{var lt=0;try{lt=+localStorage.getItem('mesai-loc-later')||0}catch(e){}
 if((st===null||(st==='later'&&Date.now()-lt>3*864e5))&&!/primeiro-acesso/.test(location.search))setTimeout(function pede(){var o=document.getElementById('onb'),au=$('authScreen');/* espera sair da entrada e do login */if(document.getElementById('wlScreen')||(au&&!au.hidden)||(o&&!o.hidden)){setTimeout(pede,1500);return}if(!document.body.classList.contains('is-home')||document.getElementById('locAsk'))return;
  var c=document.createElement('div');c.id='locAsk';c.className='locask';c.setAttribute('role','dialog');c.setAttribute('aria-label','Usar sua localização');
  c.innerHTML='<div class="la-ic"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></svg></div><div class="la-tx"><b>Ver a distância até cada lugar?</b><span>Mostramos quantos km faltam e o que está mais perto de você.</span></div><div class="la-bt"><button type="button" class="la-no">Agora não</button><button type="button" class="la-yes">Permitir</button></div>';
  document.body.appendChild(c);requestAnimationFrame(function(){c.classList.add('show')});
  function fecha(){c.classList.remove('show');setTimeout(function(){c.remove()},300)}
  c.querySelector('.la-yes').addEventListener('click',function(){fecha();go2()});
  c.querySelector('.la-no').addEventListener('click',function(){fecha();try{localStorage.setItem('mesai-loc','later');localStorage.setItem('mesai-loc-later',String(Date.now()))}catch(e){}});
 },2500)}
document.addEventListener('click',function(){setTimeout(function(){if(window.NATIVE&&NATIVE.here()){try{localStorage.setItem('mesai-loc','1')}catch(e){}refreshOpen()}},1500)},true)})();

function waNum(t){var d=String(t||'').replace(/\D/g,'');if(d.indexOf('55')===0&&d.length>=12)d=d.slice(2);if(d.charAt(0)==='0')d=d.slice(1);return (d.length===11&&d.charAt(2)==='9')?'55'+d:''}

/* Foto no post da Comunidade */
var CMPHOTO=null;
function cmPhotoClear(){CMPHOTO=null;var i=$('cmPhotoIn');if(i)i.value='';var p=$('cmPhotoPrev');if(p)p.hidden=true;var im=$('cmPhotoImg');if(im&&im.src.indexOf('blob:')===0){URL.revokeObjectURL(im.src);im.removeAttribute('src')}}
function cmShrink(file){return new Promise(function(ok,no){var u=URL.createObjectURL(file),im=new Image();im.onload=function(){var m=1280,w=im.naturalWidth,h=im.naturalHeight,k=Math.min(1,m/Math.max(w,h)),c=document.createElement('canvas');c.width=Math.round(w*k);c.height=Math.round(h*k);c.getContext('2d').drawImage(im,0,0,c.width,c.height);URL.revokeObjectURL(u);c.toBlob(function(b){b?ok(b):no(new Error('foto'))},'image/jpeg',.82)};im.onerror=function(){URL.revokeObjectURL(u);no(new Error('foto'))};im.src=u})}
document.addEventListener('change',function(e){if(e.target.id!=='cmPhotoIn')return;var f=e.target.files&&e.target.files[0];if(!f)return;
 if(!/^image\//.test(f.type)){toast('Escolha uma imagem.');cmPhotoClear();return}
 cmShrink(f).then(function(b){if(b.size>1500000){toast('Essa foto é grande demais. Tente outra.');cmPhotoClear();return}CMPHOTO=b;$('cmPhotoImg').src=URL.createObjectURL(b);$('cmPhotoPrev').hidden=false;cmOpen()}).catch(function(){toast('Não deu para abrir essa foto.');cmPhotoClear()})});
document.addEventListener('click',function(e){if(e.target.closest('#cmPhotoX')){cmPhotoClear();return}
 var z=e.target.closest('[data-cmzoom]');if(z){var o=document.createElement('div');o.className='cm-zoom';o.setAttribute('role','dialog');o.setAttribute('aria-label','Foto do post');o.innerHTML='<img alt="Foto do post"><button type="button" aria-label="Fechar">×</button>';o.querySelector('img').src=z.dataset.cmzoom;o.addEventListener('click',function(){o.remove()});document.body.appendChild(o)}});

/* Meus pontos: check-in diário */
var PTS_DIA=[5,5,10,10,15,15,30],DST=null;
function ptsNivel(n){var a=NIVEIS[0],b=null;NIVEIS.forEach(function(x,i){if(n>=x[0]){a=x;b=NIVEIS[i+1]||null}});return {a:a,b:b}}
function ptsHtml(){var on=S2.on&&API.user(),pt=on?(DST&&DST.points!=null?DST.points:S2.points):points(),nv=ptsNivel(pt),st=DST||{done:false,streak:0,total:0},
 hoje=st.done?st.streak:(st.streak>=7?1:st.streak+1),pc=nv.b?Math.min(100,Math.round((pt-nv.a[0])/(nv.b[0]-nv.a[0])*100)):100;
 var 
  OK='<svg class="pd-ok" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10" fill="#C4101C"/><path d="M7.5 12.3l3 3 6-6.3" stroke="#fff" stroke-width="2.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  I=function(d){return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+d+'</svg>'},
  CAL=I('<rect x="3.5" y="5" width="17" height="15" rx="3"/><path d="M3.5 10h17M8 3v4M16 3v4"/>'),PIN=I('<path d="M12 21s-6.5-5.4-6.5-11a6.5 6.5 0 0 1 13 0c0 5.6-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.3"/>'),FIRE=I('<path d="M12 21c-3.9 0-6.5-2.6-6.5-6.2 0-3.4 2.6-5.4 3.9-8.3.6 1.9 1.6 3 2.8 3.6.2-2.5 1.4-4.6 3.3-6.1-.2 2.8 3 5.5 3 9.6 0 4.3-2.7 7.4-6.5 7.4z"/>');
 var dias=PTS_DIA.map(function(v,i){var d=i+1,s=d<hoje||(st.done&&d===hoje)?'ok':d===hoje?'now':'';return '<div class="pd-d '+s+'"><small>'+(d===hoje&&!st.done?'Hoje':'Dia '+d)+'</small>'+(s==='ok'?OK:COIN)+'<b>+'+v+'</b></div>'}).join('');
 return '<section class="pd-hero2"><img src="assets/pontos-hero.svg" alt="" aria-hidden="true"></section>'
 +'<div class="pd-card3"><div class="pd-c3"><span class="pd-coins" aria-hidden="true">'+COIN+COIN+'</span><div class="pd-c3t"><small>Total de pontos</small><b>'+pt+' <em>• '+esc(nv.a[1])+'</em></b></div></div>'
 +(nv.b?'<div class="pd-lvl"><div class="pd-bar2"><i style="width:'+pc+'%"></i></div><small>Faltam '+(nv.b[0]-pt)+' pts para '+esc(nv.b[1])+'</small></div>':'')
 +'<div class="pd-c3b"><span>'+CAL+(st.total||0)+' Check-in'+((st.total||0)===1?'':'s')+'</span><i></i><span>'+PIN+checkins.length+' Luga'+(checkins.length===1?'r':'res')+'</span></div></div>'
 +'<div class="pd-sec"><h3>Check-in diário</h3><p>Entre todo dia e ganhe mais. O 7º dia seguido vale 30 pontos.</p></div><div class="pd-days">'+dias+'</div>'
 +'<button class="btn pd-go" type="button" data-dailyck'+(st.done?' disabled':'')+'>'+(st.done?'Check-in de hoje feito':'Fazer check-in')+'</button>'+(st.done?'<p class="pd-tm">Volte amanhã para manter a sequência.</p>':'')
 +'<div class="pd-sec"><h3>Mais formas de ganhar</h3></div><div class="pd-ms"><div class="pd-m"><span class="pd-si">'+PIN+'</span><div><b>Estive aqui</b><small>Marque presença em um lugar do Mesaí</small></div><em>+10</em></div>'
 +'<div class="pd-m"><span class="pd-si">'+FIRE+'</span><div><b>Semana completa</b><small>Check-in diário por 7 dias seguidos</small></div><em>+90</em></div></div>'
 +'<div class="pd-sec"><h3>Perguntas frequentes</h3></div><div class="pd-faq"><details><summary>Quantas vezes posso fazer o check-in por dia?</summary><p>Uma vez por dia. O dia vira à meia-noite, no horário de Maceió.</p></details><details><summary>Os pontos mudam conforme o dia do check-in?</summary><p>Sim. A sequência vale 5, 5, 10, 10, 15, 15 e 30 pontos do 1º ao 7º dia. Depois do 7º dia, começa uma semana nova.</p></details><details><summary>O que acontece se eu perder um dia?</summary><p>A sequência volta para o Dia 1. Os pontos que você já ganhou continuam com você.</p></details><details><summary>Como ganho pontos com o “Estive aqui”?</summary><p>Abra a ficha de um lugar do Mesaí e toque em “Estive aqui”. Vale 10 pontos, uma vez por lugar a cada dia.</p></details><details><summary>Os pontos vencem?</summary><p>Não. Seus pontos ficam na sua conta enquanto ela existir.</p></details><details><summary>Posso trocar meus pontos por prêmios?</summary><p>Ainda não. Por enquanto os pontos mostram sua participação e seu nível. Eles não valem dinheiro e não podem ser trocados ou vendidos.</p></details><details><summary>Quais são os níveis?</summary><p>Chegando (0), Frequentador (50), Da casa (150) e Embaixador da parte alta (400 pontos).</p></details></div>'+'<p class="pd-foot">Os pontos mostram sua participação na comunidade. Não valem dinheiro e não podem ser trocados ou vendidos.</p>'}
function ptsLoad(){if(!(S2.on&&API.user())||!API.dailyStatus)return;API.dailyStatus().then(function(s){DST=s;if(s&&s.points!=null)S2.points=s.points;var b=$('infoBody');if(b&&$('infoOverlay').classList.contains('open')&&b.querySelector('.pd-days'))b.innerHTML=ptsHtml()}).catch(function(){})}
document.addEventListener('click',function(e){var b=e.target.closest('[data-dailyck]');if(!b||b.disabled)return;
 if(!(S2.on&&API.user())){closeOverlays();pedirConta('Crie sua conta para ganhar pontos',function(){openSheet('points')});return}
 b.disabled=true;var antes=S2.points||0;API.dailyCheckin().then(function(s){DST=s;S2.points=s.points;$('infoBody').innerHTML=ptsHtml();toast('+'+Math.max(0,s.points-antes)+' pontos! Volte amanhã para ganhar mais.');if(window.renderPoints)renderPoints()}).catch(function(){b.disabled=false;toast('Não deu para fazer o check-in agora. Tente de novo.')})});

