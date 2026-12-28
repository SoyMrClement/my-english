import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import {createRequire} from 'node:module';
import {fileURLToPath} from 'node:url';
const root=fileURLToPath(new URL('../',import.meta.url));
const require=createRequire(import.meta.url);
function handler(){
  const scheme={};
  const source=fs.readFileSync(path.join(root,'desktop/main.cjs'),'utf8');
  const box={
    require:id=>id==='electron'?{app:{isPackaged:false,requestSingleInstanceLock:()=>false,quit(){}},protocol:{registerSchemesAsPrivileged:x=>scheme.x=x},BrowserWindow:{},session:{},shell:{}}:require(id),
    __dirname:root, URL, Response, Request, process, console
  };
  vm.createContext(box);
  // Point the resource handler to the unbundled source tree in this test only.
  vm.runInContext(source.replace("const ROOT=path.join(__dirname,'web');","const ROOT=__dirname;")+"\nglobalThis.localResource=localResource;",box);
  return {request:box.localResource,scheme};
}
test('Windows native protocol serves secure local content and partial MP3',async()=>{
  const {request,scheme}=handler();
  assert.equal(scheme.x[0].privileges.secure,true);
  const html=await request(new Request('myenglish://app/index.html'));
  assert.equal(html.status,200);
  assert.match(await html.text(),/My English/);
  const audio=await request(new Request('myenglish://app/assets/audio/b1-l.mp3',{headers:{Range:'bytes=0-31'}}));
  assert.equal(audio.status,206);
  assert.equal((await audio.arrayBuffer()).byteLength,32);
  assert.match(audio.headers.get('Content-Range'),/^bytes 0-31\//);
  assert.equal((await request(new Request('myenglish://app/assets/audio/b1-l.mp3',{headers:{Range:'bytes=999999999-'}}))).status,416);
});
test('Windows native protocol rejects remote, path traversal and write requests',async()=>{
  const {request}=handler();
  assert.equal((await request(new Request('https://example.com/index.html'))).status,403);
  assert.equal((await request(new Request('myenglish://app/%2e%2e%2f.git/config'))).status,404);
  assert.equal((await request(new Request('myenglish://app/index.html',{method:'POST'}))).status,403);
});
test('Android manifest, packaging and local backup bridge are explicitly included',()=>{
  const manifest=fs.readFileSync(path.join(root,'android/app/src/main/AndroidManifest.xml'),'utf8');
  assert.match(manifest,/RECORD_AUDIO/);
  assert.doesNotMatch(manifest,/android.permission.INTERNET/);
  const gradle=fs.readFileSync(path.join(root,'android/app/build.gradle'),'utf8');
  assert.match(gradle,/minSdk 26/);assert.match(gradle,/native-download\.js/);
  const native=fs.readFileSync(path.join(root,'native-download.js'),'utf8');
  assert.match(native,/MyEnglishNative\.saveFile/);
});
