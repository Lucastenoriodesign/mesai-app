// Busca por prato/preço/ocasião, "Decide pra mim", ficha sem conta, miniaturas e exclusão de fotos.
const fs=require('fs'),path=require('path');const {chromium}=require(process.env.PW||'playwright');
const BASE=process.env.BASE||'http://localhost:8127';let falhas=0;const ok=(c,m)=>{console.log((c?'OK    ':'FALHA ')+m);if(!c)falhas++};
(async()=>{
 const raiz=path.join(__dirname,'..'),s=fs.readFileSync(raiz+'/js/data.js','utf8'),D=JSON.parse(s.slice(s.indexOf('['),s.lastIndexOf(']')+1)).filter(p=>p.pub);
 const falta=[];D.forEach(p=>((p.fotos&&p.fotos.length?p.fotos.slice(0,3):[p.foto])).filter(u=>/^assets\/places\//.test(u||'')).forEach(u=>{const m=u.replace('assets/places/','assets/thumbs/').replace(/\.\w+$/,'.webp');if(!fs.existsSync(raiz+'/'+m))falta.push(m)}));
 ok(!falta.length,'toda capa tem miniatura'+(falta.length?': falta '+falta.slice(0,3):''));
 ok(D.every(p=>!p.pr||(p.pr[0]>0&&(p.pr[1]===null||p.pr[1]>=p.pr[0]))),'faixas de preço coerentes');
 const b=await chromium.launch(process.env.CHANNEL?{channel:process.env.CHANNEL}:{});
 const abre=async(sess)=>{const c=await b.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true,serviceWorkers:'block'});
  await c.addInitScript(x=>{localStorage.setItem('mesai-onboarded','true');localStorage.setItem('mesai-loc','later');localStorage.setItem('mesai-loc-later',String(Date.now()));if(x)localStorage.setItem('mesai-session',JSON.stringify(x));else localStorage.setItem('mesai-teste-sem-login','1')},sess||null);
  const p=await c.newPage();p.erros=[];p.on('pageerror',e=>p.erros.push(e.message));return p};
 let p=await abre();await p.goto(BASE+'/#/inicio');await p.waitForTimeout(3800);
 const n=q=>p.evaluate(q=>{S.q=q;const r=pubPlaces().filter(match);S.q='';return r.map(x=>x.n)},q);
 for(const q of ['caldinho','sushi','barato','pizza barata','aniversário','música ao vivo','bar com música ao vivo','aceita pets','caldinho no Graciliano'])ok((await n(q)).length>0,'busca "'+q+'" encontra lugares');
 ok(!(await n('pet')).some(x=>/Petiscaria/.test(x)),'"pet" não confunde com petiscaria');ok((await n('zzzz')).length===0,'palavra sem sentido não acha nada');
 ok(await p.evaluate(()=>{S.q='barato';const r=pubPlaces().filter(match).every(x=>x.pr&&x.pr[1]<=40);S.q='';return r}),'"barato" só traz até R$ 40');
 await p.click('.dxcard');await p.click('[data-dx="f:piz"]');await p.click('[data-dxgo]');await p.waitForTimeout(400);
 const r=await p.evaluate(()=>[...document.querySelectorAll('.dxr')].map(e=>byId(e.dataset.open).g));ok(r.length>0&&r.length<=3&&r.every(g=>g==='Pizzarias'),'"Decide pra mim" respeita a fome (até 3 pizzarias)');
 await p.click('.dxr');await p.waitForTimeout(500);ok(await p.evaluate(()=>document.getElementById('detailOverlay').classList.contains('open')),'sugestão abre a ficha');
 ok(await p.evaluate(()=>!document.querySelector('[data-resgatar],#wlPhone')),'sem botões que não fazem nada');ok(!p.erros.length,'sem erros de JavaScript '+p.erros.slice(0,2));
 // sem conta: a ficha abre, salvar pede conta
 p=await abre();await p.addInitScript(()=>localStorage.removeItem('mesai-teste-sem-login'));await p.goto(BASE+'/#/inicio');await p.waitForTimeout(4200);
 await p.evaluate(()=>{const x=document.getElementById('wlX');if(x)x.click()});await p.waitForTimeout(500);await p.evaluate(()=>openDetail(pubPlaces()[0].id));await p.waitForTimeout(500);
 ok(await p.evaluate(()=>document.getElementById('detailOverlay').classList.contains('open')&&!document.getElementById('wlScreen')),'ver um lugar não pede conta');
 await p.click('#saveBtn');await p.waitForTimeout(500);ok(await p.evaluate(()=>!!document.getElementById('wlScreen')),'salvar pede conta');
 // exclusão: a foto sai antes do post e da conta
 const uid='11111111-1111-4111-8111-111111111111',U='https://qheadmopevmckkmugugy.supabase.co/storage/v1/object/public/comment-photos/'+uid+'/a.jpg';
 p=await abre({access_token:'x',refresh_token:'y',expires_at:Date.now()+36e5,user:{id:uid,email:'t@e.com'}});const cham=[];let quebra=false;
 await p.route('**/*.supabase.co/**',rt=>{const q=rt.request(),u=q.url(),m=q.method();if(/comment-photos|delete_my_account/.test(u)||(m==='DELETE'&&/comments/.test(u)))cham.push(m+' '+u.split('.co')[1].split('?')[0]);
  if(quebra&&m==='DELETE'&&/comment-photos/.test(u))return rt.fulfill({status:500,body:'{}'});
  let body='[]';if(/select=photo_url/.test(u))body=JSON.stringify([{photo_url:U}]);if(/object\/list/.test(u))body=JSON.stringify([{name:'a.jpg'},{name:'b.jpg'}]);rt.fulfill({status:200,contentType:'application/json',headers:{'access-control-allow-origin':'*'},body})});
 await p.goto(BASE+'/#/inicio');await p.waitForTimeout(2500);cham.length=0;
 await p.evaluate(()=>API.delComment('c1'));ok(/storage.*comment-photos/.test(cham[0]||'')&&/DELETE \/rest\/v1\/comments/.test(cham[1]||''),'excluir post apaga a foto antes: '+cham.join(' > '));
 cham.length=0;quebra=true;const rej=await p.evaluate(()=>API.delComment('c1').then(()=>false,()=>true));ok(rej&&!cham.some(x=>/rest\/v1\/comments/.test(x)),'se a foto não sair, o post não é apagado');quebra=false;
 cham.length=0;await p.evaluate(()=>API.deleteAccount());ok(cham.findIndex(x=>/DELETE.*comment-photos/.test(x))>-1&&cham.findIndex(x=>/DELETE.*comment-photos/.test(x))<cham.findIndex(x=>/delete_my_account/.test(x)),'excluir conta apaga as fotos antes: '+cham.join(' > '));
 await b.close();console.log(falhas?falhas+' falha(s)':'tudo certo');process.exit(falhas?1:0)})().catch(e=>{console.error(e);process.exit(1)});
