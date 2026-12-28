// Exports the actual frontend inside an adjustable viewport for design review.
// Audio assets intentionally omitted; preview uses a separate storage key.
import fs from 'node:fs/promises';
import path from 'node:path';
const root=new URL('../',import.meta.url);
const initialTeacher=process.argv.includes('--teacher');
const read=name=>fs.readFile(new URL(name,root),'utf8');
let app=await read('index.html');
const css=await read('styles.css');
app=app.replace(/<link rel="icon"[^>]+>/,'').replace(/<link rel="manifest"[^>]+>/,'').replace('<link rel="stylesheet" href="styles.css">','<style>'+css+'</style>');
for(const name of ['native-download.js','data.js','b1-data.js','b1-ipa.js','b1-app.js','teacher.js','app.js']){
 let js=await read(name);
 if(name==='teacher.js'){
  const png=await fs.readFile(new URL('assets/teacher-ainara.png',root));
  js=js.replace("const TEACHER_IMAGE='assets/teacher-ainara.png';","const TEACHER_IMAGE='data:image/png;base64,"+png.toString('base64')+"';");
 }
 if(name==='app.js'){
  js=js.replace("const STORAGE='aprobar-ingles-v01';","const STORAGE='my-english-design-preview-v040';")
       .replace("if('serviceWorker' in navigator&&location.protocol!=='file:'&&location.protocol!=='myenglish:'&&!window.MyEnglishNative)navigator.serviceWorker.register('./sw.js').catch(()=>{});","// Service worker deliberately disabled in design preview.");
  if(initialTeacher)js=js.replace(/\nroute\(\);\s*$/,"\nlocation.hash='teacher';route();\n");
 }
 app=app.replace('<script src="'+name+'"></script>','<script>'+js.replace(/<\/script/gi,'<\\/script')+'</script>');
}
const source=JSON.stringify(app).replace(/</g,'\\u003c').replace(/\u2028/g,'\\u2028').replace(/\u2029/g,'\\u2029');
const out=`<!doctype html>
<html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>My English · Vista previa del diseño</title>
<style>
*{box-sizing:border-box}body{margin:0;background:#ecefe8;color:#234039;font:15px/1.5 system-ui,sans-serif}
header{background:#fffefa;border-bottom:1px solid #dfe5da;padding:18px 22px;display:flex;align-items:center;justify-content:space-between;gap:14px;flex-wrap:wrap}
header h1{font-size:20px;letter-spacing:-.6px;margin:0}header p{font-size:12px;color:#637368;margin:3px 0 0;max-width:670px}
.controls{display:flex;gap:5px;border-radius:12px;background:#edf1e8;padding:4px}button{border:0;background:none;color:#526b5b;padding:9px 13px;font:inherit;font-weight:650;font-size:13px;border-radius:8px;cursor:pointer;min-height:40px}button[aria-pressed=true]{color:white;background:#2c654f}
main{padding:18px 14px;min-width:0}.stage{display:block;position:relative;margin:0 auto;border-radius:18px;border:1px solid #bec9bb;background:white;overflow:hidden;box-shadow:0 12px 35px #203c2e15;max-width:100%}iframe{display:block;position:absolute;top:0;left:0;transform-origin:top left;border:0;background:#f7f7f1}footer{margin:11px auto 0;color:#627567;font-size:12px;text-align:center;padding:0 10px 12px}button:focus-visible{outline:2px solid #286c59;outline-offset:3px}
@media(max-width:600px){header{padding:14px}.controls{width:100%}.controls button{flex:1}main{padding:10px 8px}header h1{font-size:18px}}
</style></head>
<body><header><div><h1>My English · Vista previa</h1><p>Diseño de v0.4.1 con la interfaz y navegación reales. Los MP3 no están incluidos en esta vista; usa el ZIP completo para estudiar.</p></div><div class="controls" aria-label="Tamaño de pantalla"><button id="desktop" aria-pressed="false">Escritorio</button><button id="mobile" aria-pressed="false">Móvil</button><button id="free" aria-pressed="false">Adaptable</button></div></header>
<main><div class="stage" id="stage"><iframe id="preview" title="Vista previa interactiva de My English" sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-downloads"></iframe></div><footer>Elige una pantalla y navega por la vista previa. El progreso está separado de la instalación principal.</footer></main>
<script>
const appSource=${source};
const frame=document.getElementById('preview'),stage=document.getElementById('stage');let mode=innerWidth<700?'mobile':'desktop';
frame.srcdoc=appSource;
function layout(){const avail=Math.max(280,document.documentElement.clientWidth-30);const w=mode==='desktop'?1240:mode==='mobile'?390:avail;const h=mode==='desktop'?900:mode==='mobile'?844:Math.max(740,innerHeight-115);const scale=Math.min(1,avail/w);frame.style.width=w+'px';frame.style.height=h+'px';frame.style.transform='scale('+scale+')';stage.style.width=Math.floor(w*scale)+'px';stage.style.height=Math.ceil(h*scale)+'px';for(const id of ['desktop','mobile','free'])document.getElementById(id).setAttribute('aria-pressed',mode===id?'true':'false')}
for(const id of ['desktop','mobile','free'])document.getElementById(id).addEventListener('click',()=>{mode=id;layout()});window.addEventListener('resize',layout);layout();
</script></body></html>`;
const output=path.resolve(process.argv[2]||'My_English_Vista_Previa.html');await fs.writeFile(output,out);console.log(output);
