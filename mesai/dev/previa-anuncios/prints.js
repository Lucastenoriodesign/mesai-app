// Uso: (em mesai/v2) python3 -m http.server 8127 &  depois  NODE_PATH=$(npm root -g) node ../dev/previa-anuncios/prints.js PASTA_DE_SAIDA
const {chromium}=require('playwright'),fs=require('fs'),path=require('path');const O=process.argv[2],B=process.env.BASE||'http://localhost:8127/';
(async()=>{const b=await chromium.launch();await Promise.all(['light','dark'].map(async th=>{const c=await b.newContext({viewport:{width:390,height:844},deviceScaleFactor:2,isMobile:true,hasTouch:true,serviceWorkers:'block'});
await c.route('**/rest/v1/app_events*',r=>r.fulfill({status:201,body:''}));await c.route('**/previa/*',r=>r.fulfill({path:path.join(__dirname,path.basename(r.request().url())),contentType:'image/webp'}));
await c.addInitScript(th=>{const s=(k,v)=>localStorage.setItem(k,JSON.stringify(v));s('mesai-onboarded',true);localStorage.setItem('mesai-loc','later');localStorage.setItem('mesai-loc-later',String(Date.now()));s('mesai-theme',th)},th);
const p=await c.newPage(),er=[];p.setDefaultTimeout(8000);p.on('pageerror',e=>er.push(e.message));await p.goto(B);await p.waitForTimeout(4000);await p.evaluate(()=>{const x=document.getElementById('wlX');x&&x.click()});await p.waitForTimeout(400);
await p.addStyleTag({content:fs.readFileSync(__dirname+'/anuncios.css','utf8')});await p.addScriptTag({content:fs.readFileSync(__dirname+'/anuncios.js','utf8')});await p.evaluate(th=>document.documentElement.dataset.theme=th,th);await p.waitForTimeout(800);
const f=n=>p.screenshot({path:`${O}/ad-${th}${n}.png`});
await p.evaluate(()=>{const s=document.querySelector('.ofs');scrollTo(0,s.getBoundingClientRect().top+scrollY-330)});await p.waitForTimeout(600);await f(0);
await p.evaluate(()=>{resetSearch();S.cat='Pizzarias';renderSearch();go('buscar')});await p.waitForTimeout(700);await p.evaluate(()=>scrollTo(0,0));await p.waitForTimeout(400);await f(1);
await p.click('#list .ad [data-open]');await p.waitForTimeout(1000);await f(2);
await p.click('.ck');await p.waitForTimeout(900);await f(3);
console.log(th,'corta texto:',await p.evaluate(()=>[...document.querySelectorAll('.cp *,.of *,.ck *,.ad-strip *')].filter(x=>x.scrollWidth>x.clientWidth+1&&x.clientWidth&&x.className!=='c').map(x=>x.className||x.tagName).slice(0,5)));
await p.click('[data-usar]');await p.waitForTimeout(500);await f(4);console.log(th,'erros',er);await c.close()}));await b.close()})();
