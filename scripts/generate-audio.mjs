// Optional development utility, requires FFmpeg with libflite on PATH.
// Run from project root: node scripts/generate-audio.mjs
import fs from 'node:fs/promises';
import vm from 'node:vm';
import path from 'node:path';
import {spawnSync} from 'node:child_process';
const ctx={};vm.createContext(ctx);
vm.runInContext(await fs.readFile('data.js','utf8')+'\n'+await fs.readFile('b1-data.js','utf8')+'\nglobalThis.items=units.flatMap(u=>[...u.listeners.map(l=>({id:l.id,text:l.text,folder:"audio",voice:u.id%2?"slt":"rms"})),...u.vocab.map(w=>({id:w.id,text:w.en,folder:"words",voice:"slt"}))]).concat(b1Words.map(w=>({id:w.id,text:w.en,folder:"words",voice:"slt"})),b1Audios.map((a,i)=>({id:a.id,text:a.text,folder:"audio",voice:i%3===0?"rms":"slt"})))',ctx);
// Use a simple relative temp name to avoid FFmpeg filter escaping for Windows path separators.
const temp=await fs.mkdtemp('audio-build-');
try{
 for(const item of ctx.items){
  const output='assets/'+item.folder+'/'+item.id+'.mp3';
  if(!process.argv.includes('--force')&&await fs.stat(output).then(x=>x.size>1000).catch(()=>false))continue;
  const txt=path.join(temp,item.id+'.txt').replaceAll('\\','/');
  await fs.writeFile(txt,item.text);
  await fs.mkdir('assets/'+item.folder,{recursive:true});
  const args=['-hide_banner','-loglevel','error','-y','-f','lavfi','-i',`flite=textfile=${txt}:voice=${item.voice}`];
  if(item.folder==='audio'&&item.id.startsWith('u'))args.push('-af','loudnorm=I=-18:TP=-1.5:LRA=11');
  args.push('-ar','24000','-ac','1','-b:a','48k',`assets/${item.folder}/${item.id}.mp3`);
  const result=spawnSync('ffmpeg',args,{stdio:'inherit'});if(result.status!==0)throw Error('FFmpeg failed: '+item.id);
 }
 console.log('Verified/generated '+ctx.items.length+' MP3 clips.');
}finally{await fs.rm(temp,{recursive:true,force:true})}
