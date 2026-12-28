package org.mrclement.myenglish;

import android.Manifest;
import android.app.Activity;
import android.content.Intent;
import android.content.pm.PackageManager;
import android.net.Uri;
import android.os.Bundle;
import android.util.Base64;
import android.webkit.*;
import android.widget.Toast;
import java.io.*;
import java.util.*;
import java.nio.charset.StandardCharsets;
import java.util.regex.*;

public final class MainActivity extends Activity {
    private static final String HOST = "appassets.androidplatform.net";
    private static final String HOME = "https://" + HOST + "/index.html";
    private static final int PICK_FILE=10, PICK_SAVE=11, MICROPHONE=12;
    private WebView web;
    private ValueCallback<Uri[]> chooser;
    private PermissionRequest microphone;
    private byte[] pendingSave;

    @Override public void onCreate(Bundle saved) {
        super.onCreate(saved);
        web = new WebView(this);
        setContentView(web);
        WebSettings settings = web.getSettings();
        settings.setJavaScriptEnabled(true);
        settings.setDomStorageEnabled(true);
        settings.setAllowFileAccess(false);
        settings.setAllowContentAccess(false);
        settings.setMixedContentMode(WebSettings.MIXED_CONTENT_NEVER_ALLOW);
        settings.setMediaPlaybackRequiresUserGesture(true);
        settings.setSupportZoom(true);
        settings.setBuiltInZoomControls(true);
        settings.setDisplayZoomControls(false);
        web.setWebViewClient(new WebViewClient() {
            @Override public WebResourceResponse shouldInterceptRequest(WebView view, WebResourceRequest request) {
                return response(request);
            }
            @Override public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest request) {
                Uri uri=request.getUrl();
                if (internal(uri)) return false;
                if (request.isForMainFrame() && ("https".equals(uri.getScheme()) || "http".equals(uri.getScheme()))) {
                    try { startActivity(new Intent(Intent.ACTION_VIEW, uri)); }
                    catch (Exception e) { Toast.makeText(MainActivity.this,"No hay navegador disponible.",Toast.LENGTH_SHORT).show(); }
                }
                return true;
            }
        });
        web.setWebChromeClient(new WebChromeClient() {
            @Override public boolean onShowFileChooser(WebView view, ValueCallback<Uri[]> result, FileChooserParams params) {
                if (chooser != null) chooser.onReceiveValue(null);
                chooser=result;
                try { startActivityForResult(params.createIntent(),PICK_FILE); }
                catch (Exception e) { chooser.onReceiveValue(null); chooser=null; }
                return true;
            }
            @Override public void onPermissionRequest(PermissionRequest request) {
                runOnUiThread(() -> {
                    if (!internal(request.getOrigin()) || !Arrays.equals(request.getResources(), new String[]{PermissionRequest.RESOURCE_AUDIO_CAPTURE})) {
                        request.deny(); return;
                    }
                    if (checkSelfPermission(Manifest.permission.RECORD_AUDIO)==PackageManager.PERMISSION_GRANTED)
                        request.grant(new String[]{PermissionRequest.RESOURCE_AUDIO_CAPTURE});
                    else {
                        if (microphone!=null) microphone.deny();
                        microphone=request;
                        requestPermissions(new String[]{Manifest.permission.RECORD_AUDIO},MICROPHONE);
                    }
                });
            }
            @Override public void onPermissionRequestCanceled(PermissionRequest request) {
                if (microphone==request) microphone=null;
            }
        });
        web.addJavascriptInterface(new Saver(), "MyEnglishNative");
        web.loadUrl(HOME);
    }
    private static boolean internal(Uri uri) {
        return "https".equals(uri.getScheme()) && HOST.equals(uri.getHost()) && (uri.getPort()==-1 || uri.getPort()==443);
    }

    private WebResourceResponse response(WebResourceRequest request) {
        Uri uri=request.getUrl();
        if (!internal(uri)) return error(403,"Forbidden");
        String path=uri.getPath();
        if (path==null || "/".equals(path)) path="/index.html";
        if (!path.matches("/[A-Za-z0-9._/-]+") || path.contains("..")) return error(404,"Not Found");
        String name=path.substring(1);
        String mime=mime(name);
        try {
            if (name.endsWith(".mp3")) {
                byte[] data;
                try (InputStream input=getAssets().open(name); ByteArrayOutputStream out=new ByteArrayOutputStream()) {
                    byte[] buf=new byte[8192]; int n;
                    while ((n=input.read(buf))!=-1) out.write(buf,0,n);
                    data=out.toByteArray();
                }
                Map<String,String> headers=new HashMap<>();
                headers.put("Accept-Ranges","bytes");
                String range=null;
                for(Map.Entry<String,String> h:request.getRequestHeaders().entrySet()) if("range".equalsIgnoreCase(h.getKey())) range=h.getValue();
                if (range!=null) {
                    Matcher m=Pattern.compile("bytes=(\\d+)-(\\d*)").matcher(range);
                    if (!m.matches()) return error(416,"Range Not Satisfiable");
                    long start=Long.parseLong(m.group(1)), end=m.group(2).isEmpty()?data.length-1:Math.min(data.length-1,Long.parseLong(m.group(2)));
                    if (start>end || start>=data.length) return error(416,"Range Not Satisfiable");
                    headers.put("Content-Range","bytes "+start+"-"+end+"/"+data.length);
                    headers.put("Content-Length",Long.toString(end-start+1));
                    return new WebResourceResponse(mime,null,206,"Partial Content",headers,new ByteArrayInputStream(data,(int)start,(int)(end-start+1)));
                }
                headers.put("Content-Length",Integer.toString(data.length));
                return new WebResourceResponse(mime,null,200,"OK",headers,new ByteArrayInputStream(data));
            }
            Map<String,String> headers=new HashMap<>();
            headers.put("X-Content-Type-Options","nosniff");
            headers.put("Content-Security-Policy","default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' blob: data:; media-src 'self' blob:; connect-src 'self'; object-src 'none'; frame-src 'none'");
            return new WebResourceResponse(mime,mime.startsWith("text/")||name.endsWith(".js")||name.endsWith(".webmanifest")?"UTF-8":null,200,"OK",headers,getAssets().open(name));
        } catch(Exception e) { return error(404,"Not Found"); }
    }
    private static String mime(String name) {
        if(name.endsWith(".html")) return "text/html";
        if(name.endsWith(".css")) return "text/css";
        if(name.endsWith(".js")) return "application/javascript";
        if(name.endsWith(".webmanifest")) return "application/manifest+json";
        if(name.endsWith(".png")) return "image/png";
        if(name.endsWith(".mp3")) return "audio/mpeg";
        return "application/octet-stream";
    }
    private static WebResourceResponse error(int code,String reason) {
        return new WebResourceResponse("text/plain","UTF-8",code,reason,Collections.emptyMap(),new ByteArrayInputStream(reason.getBytes(StandardCharsets.UTF_8)));
    }
    private final class Saver {
        @JavascriptInterface public void saveFile(String name,String mime,String data) {
            if (data==null || data.length()>44_000_000) return;
            if (!(mime.equals("application/json") || mime.startsWith("audio/"))) return;
            byte[] bytes;
            try { bytes=Base64.decode(data,Base64.DEFAULT); } catch(Exception e) { return; }
            runOnUiThread(() -> {
                if(pendingSave!=null) return;
                pendingSave=bytes;
                Intent intent=new Intent(Intent.ACTION_CREATE_DOCUMENT);
                intent.addCategory(Intent.CATEGORY_OPENABLE);
                intent.setType(mime.split(";")[0]);
                intent.putExtra(Intent.EXTRA_TITLE,name.replaceAll("[^A-Za-z0-9._ -]","_"));
                try { startActivityForResult(intent,PICK_SAVE); }
                catch (Exception e) { pendingSave=null;Toast.makeText(MainActivity.this,"No se pudo abrir el selector.",Toast.LENGTH_SHORT).show(); }
            });
        }
    }
    @Override protected void onActivityResult(int requestCode,int resultCode,Intent data) {
        super.onActivityResult(requestCode,resultCode,data);
        if(requestCode==PICK_FILE && chooser!=null) {
            chooser.onReceiveValue(WebChromeClient.FileChooserParams.parseResult(resultCode,data)); chooser=null;
        } else if(requestCode==PICK_SAVE) {
            byte[] bytes=pendingSave; pendingSave=null;
            if(resultCode==RESULT_OK && data!=null && data.getData()!=null && bytes!=null) {
                try(OutputStream out=getContentResolver().openOutputStream(data.getData())) {
                    if (out==null) throw new IOException("No output");out.write(bytes);
                    Toast.makeText(this,"Archivo guardado.",Toast.LENGTH_SHORT).show();
                } catch(Exception e) { Toast.makeText(this,"No se pudo guardar el archivo.",Toast.LENGTH_LONG).show(); }
            }
        }
    }
    @Override public void onRequestPermissionsResult(int code,String[] permissions,int[] results) {
        super.onRequestPermissionsResult(code,permissions,results);
        if(code==MICROPHONE && microphone!=null) {
            PermissionRequest r=microphone;microphone=null;
            if(results.length>0&&results[0]==PackageManager.PERMISSION_GRANTED)r.grant(new String[]{PermissionRequest.RESOURCE_AUDIO_CAPTURE});else r.deny();
        }
    }
    @Override public void onBackPressed() {
        if(web.canGoBack()) web.goBack(); else super.onBackPressed();
    }
    @Override protected void onDestroy() {
        if(chooser!=null) chooser.onReceiveValue(null);
        if(microphone!=null) microphone.deny();
        web.removeJavascriptInterface("MyEnglishNative");web.destroy();
        super.onDestroy();
    }
}
