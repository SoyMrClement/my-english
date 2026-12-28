import http from 'node:http';
import fs from 'node:fs/promises';
import {createReadStream} from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import {fileURLToPath} from 'node:url';
const root=path.dirname(fileURLToPath(import.meta.url));
const port=Number(process.env.PORT||8787);
const host=process.env.HOST==='0.0.0.0'?'0.0.0.0':'127.0.0.1';
const publicFiles=new Set(['index.html','styles.css','data.js','b1-data.js','b1-ipa.js','b1-app.js','teacher.js','app.js','manifest.webmanifest','sw.js']);
const types={'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.json':'application/json','.webmanifest':'application/manifest+json','.png':'image/png','.mp3':'audio/mpeg','.md':'text/plain; charset=utf-8'};
const server=http.createServer(async(req,res)=>{
 try{
  const url=new URL(req.url,'http://127.0.0.1');
  let file=path.resolve(root,'.'+decodeURIComponent(url.pathname));
  if(file===root)file=path.join(root,'index.html');
  if(!file.startsWith(root+path.sep)||!types[path.extname(file)]||file.split(path.sep).some(p=>p.startsWith('.')&&p.length>1)){res.writeHead(403);return res.end('Forbidden')}
  const relative=path.relative(root,file).split(path.sep).join('/');
  if(host==='0.0.0.0'&&!publicFiles.has(relative)&&!/^assets\/(?:(?:icon(?:-192|-512)?|teacher-ainara)\.png|(?:words|audio)\/[a-z0-9-]+\.mp3)$/.test(relative)){res.writeHead(403);return res.end('Forbidden')}
  const st=await fs.stat(file);if(!st.isFile())throw Error('Not found');
  const headers={'Content-Type':types[path.extname(file)],'Accept-Ranges':'bytes','Cache-Control':'no-cache','X-Content-Type-Options':'nosniff'};
  if(req.headers.range){const match=/^bytes=(\d+)-(\d*)$/.exec(req.headers.range);if(!match){res.writeHead(416,{'Content-Range':'bytes */'+st.size});return res.end()} const start=+match[1],end=match[2]?Math.min(+match[2],st.size-1):st.size-1;if(start>end||start>=st.size){res.writeHead(416,{'Content-Range':'bytes */'+st.size});return res.end()}res.writeHead(206,{...headers,'Content-Range':`bytes ${start}-${end}/${st.size}`,'Content-Length':end-start+1});if(req.method==='HEAD')return res.end();createReadStream(file,{start,end}).pipe(res);
  }else{res.writeHead(200,{...headers,'Content-Length':st.size});if(req.method==='HEAD')return res.end();createReadStream(file).pipe(res)}
 }catch(e){res.writeHead(404);res.end('Not found')}
});
server.listen(port,host,()=>{console.log('My English · http://127.0.0.1:'+port+'  (Ctrl+C para cerrar)');if(host==='0.0.0.0'){console.log('Red local privada: abre una de estas direcciones en el móvil:');let interfaces={};try{interfaces=os.networkInterfaces()}catch(e){console.log('No se pudo detectar la IP. En Windows ejecuta ipconfig y busca la direccion IPv4 de Wi-Fi.')}for(const ips of Object.values(interfaces))for(const ip of ips||[])if(ip.family==='IPv4'&&!ip.internal&&/^(10\.|192\.168\.|172\.(1[6-9]|2[0-9]|3[01])\.)/.test(ip.address))console.log('http://'+ip.address+':'+port);console.log('HTTP local: micrófono/PWA pueden no estar disponibles. No abras puertos del router.')}});
