'use strict';
const {app, BrowserWindow, protocol, session, shell}=require('electron');
const path=require('node:path');
const fs=require('node:fs');
const {Readable}=require('node:stream');
const ROOT=path.join(__dirname,'web');
const ORIGIN='myenglish://app';
const CSP="default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' blob: data:; media-src 'self' blob:; connect-src 'self'; object-src 'none'; frame-src 'none'";
protocol.registerSchemesAsPrivileged([{scheme:'myenglish',privileges:{standard:true,secure:true,supportFetchAPI:true,stream:true,codeCache:true}}]);
if(process.platform==='win32'&&app.isPackaged){
  const local=path.join(path.dirname(process.execPath),'My English Data');
  try{fs.mkdirSync(local,{recursive:true});fs.accessSync(local,fs.constants.W_OK);app.setPath('userData',local)}catch{}
}
const mime={'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'application/javascript; charset=utf-8','.png':'image/png','.mp3':'audio/mpeg','.webmanifest':'application/manifest+json'};
function own(url){try{const u=new URL(url);return u.protocol==='myenglish:'&&u.hostname==='app'&&!u.port}catch{return false}}
function browse(url){try{const u=new URL(url);if(u.protocol==='https:'||u.protocol==='http:')shell.openExternal(u.href).catch(()=>{})}catch{}}
async function localResource(request){
  try{
    if(!own(request.url)||!['GET','HEAD'].includes(request.method))return new Response('Forbidden',{status:403});
    const url=new URL(request.url),rel=decodeURIComponent(url.pathname==='/'?'/index.html':url.pathname).slice(1);
    if(!/^[A-Za-z0-9._/-]+$/.test(rel)||rel.split('/').includes('..'))return new Response('Not found',{status:404});
    const file=path.resolve(ROOT,rel);
    if(!file.startsWith(path.resolve(ROOT)+path.sep))return new Response('Forbidden',{status:403});
    const stat=await fs.promises.stat(file);
    if(!stat.isFile())return new Response('Not found',{status:404});
    const headers={'Content-Type':mime[path.extname(file)]||'application/octet-stream','Content-Security-Policy':CSP,'X-Content-Type-Options':'nosniff','Accept-Ranges':'bytes','Content-Length':String(stat.size)};
    let start=0,end=stat.size-1,status=200;
    const range=request.headers.get('range');
    if(range){
      const m=/^bytes=(\d+)-(\d*)$/.exec(range);
      if(!m)return new Response(null,{status:416,headers:{'Content-Range':'bytes */'+stat.size}});
      start=Number(m[1]);end=m[2]?Math.min(Number(m[2]),end):end;
      if(start>end||start>=stat.size)return new Response(null,{status:416,headers:{'Content-Range':'bytes */'+stat.size}});
      headers['Content-Range']='bytes '+start+'-'+end+'/'+stat.size;headers['Content-Length']=String(end-start+1);status=206;
    }
    const body=request.method==='HEAD'||!stat.size?null:Readable.toWeb(fs.createReadStream(file,{start,end}));
    return new Response(body,{status,headers});
  }catch{return new Response('Not found',{status:404})}
}
function createWindow(){
  const win=new BrowserWindow({width:1250,height:840,minWidth:380,minHeight:480,autoHideMenuBar:true,backgroundColor:'#f7f7f1',icon:path.join(ROOT,'assets','icon-192.png'),title:'My English',webPreferences:{nodeIntegration:false,contextIsolation:true,sandbox:true,webSecurity:true}});
  win.webContents.setWindowOpenHandler(({url})=>{browse(url);return {action:'deny'}});
  win.webContents.on('will-navigate',(e,url)=>{if(!own(url)){e.preventDefault();browse(url)}});
  win.loadURL(ORIGIN+'/index.html');
}
const single=app.requestSingleInstanceLock();
if(!single)app.quit();
else{
  app.on('second-instance',()=>{const win=BrowserWindow.getAllWindows()[0];if(win){if(win.isMinimized())win.restore();win.focus()}});
  app.whenReady().then(()=>{
    protocol.handle('myenglish',localResource);
    session.defaultSession.setPermissionRequestHandler((wc,p,cb,d)=>cb(p==='media'&&own(d.requestingUrl||wc.getURL())&&(d.mediaTypes||[]).length===1&&d.mediaTypes[0]==='audio'));
    session.defaultSession.setPermissionCheckHandler((wc,p,origin,d)=>p==='media'&&own(origin)&&d.mediaType==='audio');
    createWindow();
  });
  app.on('window-all-closed',()=>app.quit());
}
