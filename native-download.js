'use strict';
// Native Android saves use the system file picker; normal browsers and Electron keep standard downloads.
async function saveMyEnglishFile(blob, name) {
  if (window.MyEnglishNative?.saveFile) {
    if (blob.size > 32*1024*1024) { alert('El archivo supera el límite de 32 MB.'); return; }
    try {
      const encoded=await new Promise((resolve,reject)=>{
        const reader=new FileReader();
        reader.onload=()=>resolve(String(reader.result).split(',')[1]);
        reader.onerror=reject;reader.readAsDataURL(blob);
      });
      window.MyEnglishNative.saveFile(name, blob.type||'application/json', encoded);
    } catch (e) { alert('No se pudo preparar el archivo.'); }
  } else {
    const url=URL.createObjectURL(blob),el=document.createElement('a');
    el.href=url;el.download=name;el.click();
    setTimeout(()=>URL.revokeObjectURL(url),2000);
  }
}
