// Regenerate static cache manifest after editing content or adding audio.
import fs from 'node:fs/promises';
const base=['./','./index.html','./styles.css','./data.js','./b1-data.js','./b1-ipa.js','./b1-app.js','./teacher.js','./app.js','./native-download.js','./manifest.webmanifest','./assets/icon.png','./assets/icon-192.png','./assets/icon-512.png','./assets/teacher-ainara.png'];
const audio=[];
for(const folder of ['audio','words'])for(const name of (await fs.readdir('assets/'+folder)).sort())if(name.endsWith('.mp3'))audio.push('./assets/'+folder+'/'+name);
const file=await fs.readFile('sw.js','utf8');
await fs.writeFile('sw.js',file.replace(/^const FILES=.*;$/m,'const FILES='+JSON.stringify([...base,...audio])+';'));
console.log('Cached paths: '+(base.length+audio.length));
