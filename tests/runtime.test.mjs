import {test} from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const root=path.dirname(path.dirname(fileURLToPath(import.meta.url)));
function boot(){
 const elements=new Map(),storage=new Map();const get=s=>{if(!elements.has(s))elements.set(s,{innerHTML:'',textContent:'',getAttribute(){return null},style:{},classList:{toggle(){},remove(){},contains(){return false}},addEventListener(){}});return elements.get(s)};
 const context={document:{querySelector:get,body:get('body'),addEventListener(){},querySelectorAll(){return[]}},localStorage:{getItem:k=>storage.get(k)||null,setItem:(k,v)=>storage.set(k,v)},window:{scrollTo(){},addEventListener(){}},navigator:{},location:{hash:''},setInterval(){},console,Date,Math,URL,Blob};
 vm.createContext(context);vm.runInContext(['data.js','b1-data.js','b1-ipa.js','b1-app.js','teacher.js','app.js'].map(x=>fs.readFileSync(path.join(root,x),'utf8')).join('\n')+'\nglobalThis.testAPI={run:code=>eval(code)}',context);
 const run=code=>context.testAPI.run(code);
 return {run,get,storage};
}
test('all route renders and forms load without runtime errors',()=>{let {run,get}=boot();for(const key of ['home','basics','units','vocab','listening','writing','exam','errors','progress','resources','unit']){run(`view='${key}';render()`);assert.ok(get('#main').innerHTML.length>240,key)}for(const tab of ['overview','vocab','grammar','listen','write']){run(`view='unit';activeUnit=7;selectedTab='${tab}';render()`);assert.ok(get('#main').innerHTML.length>240,tab)}});
test('basic quiz scoring, persistence, error review and vocabulary mastery',()=>{const {run,storage}=boot();run("doAction('basic:0');view='practice';render();answer('am');nextQuestion();answer('is');nextQuestion();answer('are');nextQuestion()");let saved=JSON.parse(storage.get('aprobar-ingles-v01'));assert.equal(saved.attempts[0].score,100);assert.equal(saved.basics[0],true);run("doAction('vocabquiz:1');view='practice';render();answer('incorrect');nextQuestion()");assert.equal(run("session.index"),1);run("markWord('v1-1',false);markWord('v1-1',true);markWord('v1-1',true);save()");assert.equal(run("knownCount(units[0])"),1)});
test('listening and exam render audio; exams hide answers until completion',()=>{const {run,get}=boot();run("doAction('listen:u3-1');view='practice';render()");assert.match(get('#main').innerHTML,/assets\/audio\/u3-1\.mp3/);run("startExam(1);view='practice';render();answer(session.qs[0].answer)");assert.match(get('#questionArea').innerHTML,/Respuesta registrada/);assert.doesNotMatch(get('#questionArea').innerHTML,/¡Correcto!/);run("while(!session.done){if(!session.locked)answer(session.qs[session.index].answer);nextQuestion()}");assert.equal(run("session.score"),100);assert.match(get('#main').innerHTML,/Parte de Writing/)});
test('writing saves review and progress',()=>{const {run,storage}=boot();run("getDraft(7).text='Dear Customer, we are very sorry about the problem with your computer. We will fix it tomorrow.';getDraft(7).checks=[0,1,2,3];doAction('reviewwrite:7')");assert.equal(JSON.parse(storage.get('aprobar-ingles-v01')).drafts[7].completed,true)});
test('flashcards record success and failure',()=>{const {run}=boot();run("startFlash(1);view='flash';render();doAction('reveal');doAction('flashmark:0');doAction('reveal');doAction('flashmark:1')");assert.equal(run("flash.index"),2);assert.equal(run("flash.correct"),1);assert.equal(run("flash.wrong"),1)});
test('every general level and skill tab renders; 36 lesson tabs render',()=>{const {run,get}=boot();for(const level of ['A0','A1','A2','B1'])for(const tab of ['route','vocab','reading','listening','writing','speaking','exam','review']){run(`view='b1';b1Level='${level}';b1Tab='${tab}';render()`);assert.ok(get('#main').innerHTML.length>450,`${level}/${tab}`)}for(let i=1;i<=36;i++)for(const tab of ['overview','grammar','vocab','reading','listening','writing','speaking']){run(`view='b1lesson';b1LessonId='b${i}';b1LessonTab='${tab}';render()`);assert.ok(get('#main').innerHTML.length>300,`b${i}/${tab}`)}});
test('B1 listening, reading, exams, review context, and scores',()=>{const {run,get,storage}=boot();run("doAction('b1reading:b1');view='practice';render()");assert.match(get('#main').innerHTML,/My name is Maya/);run("answer(session.qs[0].answer);nextQuestion();while(!session.done){if(!session.locked)answer(session.qs[session.index].answer);nextQuestion()}");assert.equal(run("session.score"),100);assert.equal(JSON.parse(storage.get('aprobar-ingles-v01')).attempts[0].lesson,'b1');run("doAction('b1listenexam:b27');view='practice';render()");assert.match(get('#main').innerHTML,/assets\/audio\/b27-l.mp3/);assert.doesNotMatch(get('#main').innerHTML,/Mostrar transcripción/);run("doAction('b1exam:reading');view='practice';render()");assert.equal(run('session.qs.length'),32);run("answer(session.qs[0].answer)");assert.match(get('#questionArea').innerHTML,/Respuesta registrada/);run("doAction('b1exam:listening');view='practice';render()");assert.equal(run('session.qs.length'),25)});
test('B1 writing, spaced repetition, separate progress and old backup compatibility',()=>{const {run,storage}=boot();run("state={...defaults(),known:{'v1-1':{correct:2,wrong:0}}};markWord('bw1',true);save()");let saved=JSON.parse(storage.get('aprobar-ingles-v01'));assert.equal(saved.known['v1-1'].correct,2);assert.ok(saved.known.bw1.dueAt>Date.now());run("markWord('bw1',false);save()");assert.ok(run("b1Due(b1Words).some(w=>w.id==='bw1')"));run("b1Draft(getBL('b1')).text='Hello my name is Alex. I am a student.';b1Draft(getBL('b1')).checks=[0,1,2,3,4];doAction('b1savewrite:b1')");assert.equal(JSON.parse(storage.get('aprobar-ingles-v01')).b1Drafts.b1.completed,true);assert.equal(run("knownCount()"),1)});
test('general route links, dictation and diagnostic are connected',()=>{const {run,get}=boot();run("location.hash='#b1/route/A0';route()");assert.match(get('#main').innerHTML,/Academia de inglés/);run("location.hash='#b1lesson/b2/vocab';route()");assert.match(get('#main').innerHTML,/Letras y números/);run("doAction('b1dictation:b2');view='practice';render()");assert.equal(run('session.qs.length'),12);assert.match(get('#main').innerHTML,/Escuchar palabra/);assert.match(get('#main').innerHTML,/typedAnswer/);run("doAction('b1diagnostic');view='practice';render();while(!session.done){if(!session.locked)answer(session.qs[session.index].answer);nextQuestion()}");assert.match(get('#main').innerHTML,/Orientación inicial/);assert.equal(run('session.qs.length'),20)});

test('My English home has two distinct pathways, five skill shortcuts and responsive quick navigation',()=>{
 const {run,get}=boot();run("location.hash='#home';route()");
 const home=get('#main').innerHTML;
 assert.match(home,/Inglés general/);assert.match(home,/Inglés técnico/);
 assert.equal((home.match(/class="skill-tile"/g)||[]).length,5);
 for(const skill of ['vocab','listening','reading','writing','speaking'])assert.match(home,new RegExp('data-action="b1nav:'+skill+':A0"'));
 assert.match(get('#mobile-nav').innerHTML,/Aprender/);assert.match(get('#mobile-nav').innerHTML,/Progreso/);
 run("location.hash='#units';route()");assert.match(get('#mobile-nav').innerHTML,/class="mobile-nav-btn active" data-action="nav:units"/);
 assert.equal(run("STORAGE"),'aprobar-ingles-v01');
});

test('Teacher Ainara help, mascot, both tracks and all eleven guides render',()=>{
 const {run,get}=boot();run("location.hash='#teacher';route()");
 let body=get('#main').innerHTML;
 assert.match(body,/Teacher Ainara/);assert.match(body,/assets\/teacher-ainara\.png/);assert.match(body,/0 de 3 retos completados/);
 assert.equal((body.match(/data-action="teacherstart:/g)||[]).length,3);
 assert.match(get('#mobile-nav').innerHTML,/data-action="nav:teacher"/);
 run("doAction('teachertrack:asir');route()");body=get('#main').innerHTML;
 assert.match(body,/Cinco palabras técnicas/);assert.equal(run("teacherPlan().track"),'asir');
 for(const topic of JSON.parse(run('JSON.stringify(Object.keys(teacherGuides))'))){
  run(`doAction('teachertopic:${topic}')`);assert.match(get('#main').innerHTML,/Ejemplo/);
 }
});

test('Daily mini challenges are stable per date and track, change over dates, and reference valid content',()=>{
 const {run}=boot();
 run("teacherPlan('2026-12-28','general');teacherPlan('2026-12-28','asir')");
 const a=run("JSON.stringify(teacherPlan('2026-12-28','general'))");
 const b=run("JSON.stringify(teacherPlan('2026-12-28','general'))");assert.equal(a,b);
 assert.equal(run("teacherPlan('2026-12-28','general').tasks.length"),3);
 assert.equal(run("teacherPlan('2026-12-28','asir').tasks.length"),3);
 assert.equal(run("teacherPlan('2026-12-28','general').track"),'general');
 run("for(let i=1;i<=12;i++){const day='2027-01-'+String(i).padStart(2,'0');teacherPlan(day,'general');teacherPlan(day,'asir')}");
 const found=JSON.parse(run("JSON.stringify(Object.values(teacherData().days).map(x=>[x.general?.tasks[2]?.type,x.asir?.tasks[2]?.type]))"));
 assert.ok(found.some(x=>x[0]==='speaking'));assert.ok(found.some(x=>x[0]==='writing'));assert.ok(found.some(x=>x[0]==='reading'));assert.ok(found.some(x=>x[0]==='grammar'));assert.ok(found.some(x=>x[1]==='dictation'));
 assert.ok(run("Object.values(teacherData().days).every(b=>Object.values(b).every(p=>p.tasks.every(t=>t.lesson?!!getBL(t.lesson):!!units[t.unit-1])))"));
});

test('Ainara awards objective challenge only on success, never duplicates completion',()=>{
 const {run,get,storage}=boot();run("teacherPlan();doAction('teacherstart:vocab');view='practice';render()");
 assert.equal(run('session.qs.length'),5);assert.ok(run('session.teacherChallenge'));
 run("while(!session.done){if(!session.locked)answer('incorrect');nextQuestion()}");
 assert.equal(run("teacherDone(teacherPlan())"),0);
 assert.match(get('#main').innerHTML,/Sigue intentándolo/);
 run("doAction('teacherstart:vocab');view='practice';render();while(!session.done){if(!session.locked)answer(session.qs[session.index].answer);nextQuestion()}");
 assert.equal(run("teacherDone(teacherPlan())"),1);assert.match(get('#main').innerHTML,/Reto conseguido/);
 assert.equal(JSON.parse(storage.get('aprobar-ingles-v01')).teacher.days[run("teacherLocalDate()")].general.tasks[0].best,5);
 run("doAction('teacherstart:vocab');view='practice';render();while(!session.done){if(!session.locked)answer(session.qs[session.index].answer);nextQuestion()}");
 assert.equal(run("teacherDone(teacherPlan())"),1);
 assert.equal(run("teacherPlan().tasks[0].attempts"),3);
 run("doAction('teacherstart:listen');view='practice';render()");assert.match(get('#main').innerHTML,/assets\/audio\/b/);
 run("while(!session.done){if(!session.locked)answer(session.qs[session.index].answer);nextQuestion()}");
 assert.equal(run("teacherDone(teacherPlan())"),2);
});

test('Ainara ASIR objective challenge uses ASIR word IDs and tracks separately',()=>{
 const {run}=boot();run("teacherData().track='asir';teacherPlan();doAction('teacherstart:vocab');view='practice';render()");
 assert.equal(run("session.unit"),1);assert.ok(run("session.qs.every(q=>q.word.startsWith('v1-'))"));
 run("while(!session.done){if(!session.locked)answer(session.qs[session.index].answer);nextQuestion()}");
 assert.equal(run("teacherDone(teacherPlan())"),1);
 run("teacherData().track='general'");assert.equal(run("teacherDone(teacherPlan())"),0);
});

test('Ainara writing and speaking mini challenges require explicit self-review, not automatic scores',()=>{
 const {run,get}=boot();
 run("teacherPlan().tasks[2]={id:'focus',type:'writing',title:'Mini writing',lesson:'b1',total:0,goal:0,minutes:5,detail:'Presentaciones'};location.hash='#teacher/mini/focus';route()");
 assert.match(get('#main').innerHTML,/teacherDraft/);
 run("doAction('teachersavemini:focus')");assert.equal(run("teacherDone(teacherPlan())"),0);assert.match(get('#teacherMiniStatus').textContent,/al menos/);
 run("teacherPlan().tasks[2].draft='Hello my name is Alex. I study English today.';doAction('teachersavemini:focus')");assert.equal(run("teacherDone(teacherPlan())"),0);
 run("teacherPlan().tasks[2].checks=[0,1,2];doAction('teachersavemini:focus')");assert.equal(run("teacherDone(teacherPlan())"),1);
 assert.equal(run('state.attempts.length'),0);
 run("teacherPlan().tasks[2]={id:'focus',type:'speaking',title:'Mini speaking',lesson:'b1',total:0,goal:0,minutes:3,detail:'Presentaciones'};route()");
 assert.match(get('#main').innerHTML,/teacherTimer/);
 run("doAction('teachersavemini:focus')");assert.equal(run("teacherDone(teacherPlan())"),0);
 run("teacherPlan().tasks[2].checks=[0,1,2];doAction('teachersavemini:focus')");assert.equal(run("teacherDone(teacherPlan())"),1);assert.equal(run('state.attempts.length'),0);
});

test('Ainara streak counts consecutive days at most once even when both tracks are complete',()=>{
 const {run}=boot();
 run("for(const date of ['2026-12-25','2026-12-26','2026-12-27']){for(const track of ['general','asir'])teacherPlan(date,track).tasks.forEach(t=>t.completed=true)}");
 assert.equal(run("teacherStreak('2026-12-28')"),3);
 run("teacherPlan('2026-12-28','general').tasks.forEach(t=>t.completed=true)");assert.equal(run("teacherStreak('2026-12-28')"),4);
 assert.equal(run("teacherStreak('2026-12-30')"),0);
});
