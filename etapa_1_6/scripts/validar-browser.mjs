import assert from 'node:assert/strict';
import {createServer} from 'node:http';
import {readFile,writeFile,mkdir} from 'node:fs/promises';
import {createRequire} from 'node:module';
import {fileURLToPath} from 'node:url';
import {resolve,extname} from 'node:path';
import * as old from '../../etapa_1_5/src/life.mjs';
import {life,go,until,musicReady} from '../tests/helpers.mjs';
const require=createRequire(import.meta.url);
const {chromium}=require(process.env.CODEX_PRIMARY_RUNTIME_NODE_MODULES?`${process.env.CODEX_PRIMARY_RUNTIME_NODE_MODULES}/playwright`:'playwright');
const root=fileURLToPath(new URL('../../docs/',import.meta.url)),out=new URL('../evidencias/interface/',import.meta.url),KEY='fantasy-life-vida-1.4';
await mkdir(out,{recursive:true});
const server=createServer(async(req,res)=>{
 try{const path=decodeURIComponent(new URL(req.url,'http://localhost').pathname),file=resolve(root,'.'+path+(path.endsWith('/')?'index.html':''));assert.ok(file.startsWith(root));res.setHeader('Content-Type',extname(file)==='.html'?'text/html; charset=utf-8':'application/octet-stream');res.end(await readFile(file));}catch{res.statusCode=404;res.end('Não encontrado');}
});
await new Promise(r=>server.listen(0,'127.0.0.1',r));
const url=`http://127.0.0.1:${server.address().port}/`,browser=await chromium.launch({headless:true,...(process.env.FANTASY_LIFE_CHROMIUM?{executablePath:process.env.FANTASY_LIFE_CHROMIUM}:{}),args:['--no-sandbox']}),report={date:'2026-11-28',browser:'Chromium local headless',version:'0.7.0',layouts:[],flows:[],errors:[]};
function observe(page){page.on('pageerror',error=>report.errors.push(error.message));}
const readState=page=>page.evaluate(key=>JSON.parse(localStorage.getItem(key)),KEY);
const clickAction=(page,name)=>page.locator('#local-actions').getByRole('button',{name,exact:true}).click();
const choose=(page,name)=>page.locator('#composer-options').getByRole('button',{name:new RegExp('^'+name)}).click();
const next=page=>page.locator('#passage-controls').getByRole('button',{name:'Continuar',exact:true}).click();
const exit=(page,name)=>page.locator('#exit-actions').getByRole('button',{name:new RegExp('^'+name)}).click();
try{
 for(const [width,height]of [[320,568],[360,640],[412,915],[1280,800]]){
  const ctx=await browser.newContext({viewport:{width,height},deviceScaleFactor:1}),page=await ctx.newPage();observe(page);
  await page.goto(url);await page.locator('#creator > details > summary').click();await page.locator('#seed').fill('42');await page.getByRole('button',{name:'Começar aventura',exact:true}).click();
  const metrics=await page.evaluate(()=>{const rect=id=>{const r=document.getElementById(id).getBoundingClientRect();return {x:r.x,y:r.y,width:r.width,height:r.height,bottom:r.bottom};};return {width:innerWidth,height:innerHeight,scrollWidth:document.documentElement.scrollWidth,title:rect('story-title'),copy:rect('story-copy'),header:rect('mobile-header'),needs:[...document.querySelectorAll('#quick-needs button')].map(b=>({height:b.getBoundingClientRect().height,label:b.getAttribute('aria-label')}))};});
  assert.ok(metrics.scrollWidth<=width,`Overflow em ${width}`);assert.ok(metrics.copy.bottom<height,`Narrativa fora da primeira tela em ${width}`);
  if(width<900){assert.equal(metrics.needs.length,4);assert.ok(metrics.needs.every(n=>n.height>=44&&n.label));assert.ok(metrics.title.y>=metrics.header.bottom);}
  await page.screenshot({path:fileURLToPath(new URL(`entrada-${width}.png`,out))});
  await page.locator(width<900?'#quick-map':'#desktop-nav-map').click();
  await page.locator('#map-varzea').click();
  const map=await page.locator('#map-panel').boundingBox();assert.ok(map.width<=width);assert.ok(map.height<=height);
  const nodes=await page.locator('#map-graphic button').evaluateAll(nodes=>nodes.map(n=>{const r=n.getBoundingClientRect();return {left:r.left,right:r.right,top:r.top,bottom:r.bottom};}));
  for(let i=0;i<nodes.length;i++)for(let j=i+1;j<nodes.length;j++)assert.ok(nodes[i].right<=nodes[j].left||nodes[j].right<=nodes[i].left||nodes[i].bottom<=nodes[j].top||nodes[j].bottom<=nodes[i].top,'Alvos do mapa sobrepostos');
  await page.locator('#close-map').click();
  if(width<900){await page.locator('#quick-need-food').click();await page.locator('#close-needs').click();await page.locator('#menu').click();await page.locator('#mobile-nav-skills').click();await page.locator('#close-character').click();}
  assert.equal((await readState(page)).day,480);report.layouts.push({...metrics,map,targetsDoNotOverlap:true});await ctx.close();
 }
 // Percurso de água inteiramente pela interface, com recursos iniciais normais.
 const ctx=await browser.newContext({viewport:{width:360,height:640}}),page=await ctx.newPage();observe(page);await page.goto(url);await page.locator('#creator > details > summary').click();await page.locator('#seed').fill('42');await page.getByRole('button',{name:'Começar aventura',exact:true}).click();
 await exit(page,'Praça da ponte');await exit(page,'Oficina de Maíra');await clickAction(page,'Uma técnica de oficina');await choose(page,'Aprender Mãos livres');await next(page);assert.equal((await readState(page)).flags.tecnica_maos_livres,true);
 await exit(page,'Partilha dos Canais');await clickAction(page,'Examinar a distribuição de água');await choose(page,'Comparar as marcas');await next(page);await clickAction(page,'Examinar a distribuição de água');await choose(page,'Ouvir a comporta');await next(page);
 await clickAction(page,'Escolher uma solução para os canais');await page.screenshot({path:fileURLToPath(new URL('escolha-agua-360.png',out))});await choose(page,'Reparar com um apoio');await next(page);
 assert.equal((await readState(page)).life.community.water.ending,'reparo');assert.match(await page.locator('#story-copy').innerText(),/segura a pressão/);
 await exit(page,'Horta das Cobertas');await page.locator('#nearby-people').getByRole('button',{name:'Sabela',exact:true}).click();await choose(page,'Contar o que fez');await next(page);assert.equal((await readState(page)).money,22);
 await page.screenshot({path:fileURLToPath(new URL('horta-reparada-360.png',out))});const waterRaw=await page.evaluate(key=>localStorage.getItem(key),KEY);await writeFile(new URL('../evidencias/vidas/interface-agua.json',import.meta.url),waterRaw+'\n');report.flows.push({flow:'água pela interface, sem recursos inseridos',day:(await readState(page)).day,ending:'reparo',money:22});await ctx.close();
 // O estado de entrada foi obtido por ações do motor, inclusive esperar o horário.
 const show=musicReady('acordo');go(show,'patio');until(show,show.life.community.music.at);
 const musicCtx=await browser.newContext({viewport:{width:360,height:640}});await musicCtx.addInitScript(({key,raw})=>localStorage.setItem(key,raw),{key:KEY,raw:life.save(show)});const musicPage=await musicCtx.newPage();observe(musicPage);await musicPage.goto(url);await clickAction(musicPage,'Fazer parte da apresentação');await choose(musicPage,'Ajudar durante vinte minutos');assert.equal((await readState(musicPage)).money,21);report.flows.push({flow:'apoio ao espetáculo',payment:6});await musicCtx.close();
 // Jogar a cópia 0.6 não altera o save 0.7 nem seu backup original.
 const raw=old.save(old.createLife(42)),migrationCtx=await browser.newContext({viewport:{width:360,height:640}});await migrationCtx.addInitScript(({key,raw})=>{if(!localStorage.getItem('initialized')){localStorage.setItem(key,raw);localStorage.setItem('initialized','true');}},{key:KEY,raw});const migrationPage=await migrationCtx.newPage();observe(migrationPage);await migrationPage.goto(url);const current=await migrationPage.evaluate(key=>localStorage.getItem(key),KEY);assert.equal(JSON.parse(current).life.revision,3);assert.equal(await migrationPage.evaluate(key=>localStorage.getItem(key+'-antes-0.7'),KEY),raw);
 await migrationPage.goto(url+'legado-0-6/');await clickAction(migrationPage,'Cuidar de si');await choose(migrationPage,'Comer pão e caldo');assert.equal(await migrationPage.evaluate(key=>localStorage.getItem(key),KEY),current);assert.equal(await migrationPage.evaluate(key=>localStorage.getItem(key+'-antes-0.7'),KEY),raw);assert.equal(await migrationPage.evaluate(key=>JSON.parse(localStorage.getItem(key+'-legado-0.6')).day,KEY),500);report.flows.push({flow:'migração e recuperação 0.6 isoladas',originalBackupUnchanged:true,currentSaveUnchanged:true});await migrationCtx.close();
 assert.deepEqual(report.errors,[]);report.passed=true;
}finally{await writeFile(new URL('resultado-browser.json',out),JSON.stringify(report,null,2)+'\n');await browser.close();await new Promise(r=>server.close(r));}
console.log(JSON.stringify(report,null,2));
