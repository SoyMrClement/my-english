import {test} from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const root=path.dirname(path.dirname(fileURLToPath(import.meta.url))),ctx={};vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(root,'data.js'),'utf8')+'\nglobalThis.data={units,basics}',ctx);
const {units,basics}=ctx.data;
test('10 units map to the original curriculum',()=>{assert.equal(units.length,10);assert.equal(basics.length,14);assert.deepEqual(Array.from(units,u=>u.id),[1,2,3,4,5,6,7,8,9,10]);assert.equal(units[4].writing.type,'A survey');assert.equal(units[5].writing.type,'A set of instructions')});
test('all lexical entries have unique IDs, translation, IPA and audio',()=>{const words=units.flatMap(u=>u.vocab);assert.equal(words.length,222);assert.equal(new Set(words.map(w=>w.id)).size,222);for(const w of words){assert.ok(w.en&&w.es&&w.ipa);assert.ok(fs.statSync(path.join(root,'assets/words',w.id+'.mp3')).size>1000)}});
test('all listening files and questions exist',()=>{const list=units.flatMap(u=>u.listeners);assert.equal(list.length,20);for(const l of list){assert.ok(l.text&&l.translation);assert.equal(l.questions.length,3);assert.ok(fs.statSync(path.join(root,'assets/audio',l.id+'.mp3')).size>1000);for(const q of l.questions)assert.ok(q.options.includes(q.answer))}});
test('grammar, writing and basics content complete',()=>{for(const u of units){assert.ok(u.grammar&&u.explain&&u.example);assert.equal(u.quiz.length,3);assert.ok(u.writing.model&&u.writing.translation&&u.writing.prompt&&u.writing.check.length>=4)}for(const b of basics){assert.equal(b.length,6);for(const q of b.slice(3))assert.ok(q.options.includes(q.answer))}});
test('PWA asset manifest matches all generated files',()=>{const code=fs.readFileSync(path.join(root,'sw.js'),'utf8');const fake={addEventListener(){}};const c={self:fake};vm.createContext(c);vm.runInContext(code+'\nglobalThis.files=FILES',c);assert.equal(c.files.length,15+fs.readdirSync(path.join(root,'assets/words')).length+fs.readdirSync(path.join(root,'assets/audio')).length);assert.equal(new Set(c.files).size,c.files.length);for(const f of c.files){assert.ok(fs.existsSync(path.resolve(root,f)),f)}});
test('A0–B1 curriculum, audio, lexical bank and original questions are complete',()=>{
 const c={};vm.createContext(c);vm.runInContext(['b1-data.js','b1-ipa.js'].map(x=>fs.readFileSync(path.join(root,x),'utf8')).join('\n')+'\nglobalThis.curriculum={b1Lessons,b1Words,b1Audios,b1Irregular,b1VocabGroups}',c);
 const {b1Lessons,b1Words,b1Audios,b1Irregular,b1VocabGroups}=c.curriculum;
 assert.equal(b1Lessons.length,36);assert.equal(b1Words.length,994);assert.equal(b1Audios.length,72);assert.equal(b1Irregular.length,56);assert.equal(b1VocabGroups.length,8);
 assert.deepEqual(Array.from(['A0','A1','A2','B1'],level=>b1Lessons.filter(l=>l.level===level).length),[6,10,10,10]);
 assert.equal(new Set(b1Words.map(w=>w.id)).size,b1Words.length);
 for(const w of b1Words){assert.ok(w.en&&w.es&&w.ipa&&w.levels.length,w.id);assert.ok(fs.statSync(path.join(root,'assets/words',w.id+'.mp3')).size>1000,w.id)}
 for(const a of b1Audios){assert.ok(a.text&&a.translation);assert.ok(fs.statSync(path.join(root,'assets/audio',a.id+'.mp3')).size>1000,a.id)}
 for(const l of b1Lessons){assert.ok(l.rule&&l.example&&l.title&&l.writing.prompt&&l.writing.model&&l.writing.translation);assert.ok(l.speaking.length>=2);for(const q of [...l.quiz,...l.reading.questions,...l.listening.questions]){assert.ok(q.question&&q.answer&&q.options.length>=3,JSON.stringify(q));assert.equal(new Set(q.options).size,q.options.length);assert.ok(q.options.includes(q.answer))}}
});
