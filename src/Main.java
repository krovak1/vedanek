package cz.krovak1.vedanek;
import android.app.Activity;
import android.content.Intent;
import android.os.Bundle;
import android.webkit.*;
import android.speech.tts.TextToSpeech;
import android.widget.Toast;
import java.io.*;
import java.util.Locale;
import org.json.JSONObject;
public class Main extends Activity {
 WebView w;
 TextToSpeech t;
 boolean ready;
 String data;
 public void onCreate(Bundle state){
  super.onCreate(state);
  w=new WebView(this);setContentView(w);
  getWindow().setStatusBarColor(0xff172447);
  WebSettings cfg=w.getSettings(); cfg.setJavaScriptEnabled(true);cfg.setDomStorageEnabled(true);
  cfg.setAllowContentAccess(false);cfg.setAllowFileAccess(false);cfg.setAllowUniversalAccessFromFileURLs(false);cfg.setAllowFileAccessFromFileURLs(false);cfg.setBlockNetworkLoads(true);
  w.setWebViewClient(new WebViewClient(){public boolean shouldOverrideUrlLoading(WebView w,String url){return true;}});
  w.setWebChromeClient(new WebChromeClient());w.addJavascriptInterface(new Bridge(),"Phone");
  t=new TextToSpeech(this,status->{if(status==TextToSpeech.SUCCESS)ready=t.setLanguage(Locale.forLanguageTag("cs-CZ"))>=0;});
  w.loadUrl("file:///android_asset/index.html");
 }
 void toast(String msg){Toast.makeText(this,msg,Toast.LENGTH_LONG).show();}
 public class Bridge{
  @JavascriptInterface public void speak(String s){runOnUiThread(()->{if(ready)t.speak(s,TextToSpeech.QUEUE_FLUSH,null,"ota");else toast("Zkontroluj český hlas v nastavení syntézy řeči.");});}
  @JavascriptInterface public void stop(){runOnUiThread(()->{if(t!=null)t.stop();});}
  @JavascriptInterface public void backup(String s){runOnUiThread(()->{data=s;pick(1);});}
  @JavascriptInterface public void restore(){runOnUiThread(()->pick(2));}
 }
 void pick(int code){try{Intent i=new Intent(code==1?Intent.ACTION_CREATE_DOCUMENT:Intent.ACTION_OPEN_DOCUMENT);i.setType(code==1?"application/json":"*/*");i.addCategory(Intent.CATEGORY_OPENABLE);if(code==1)i.putExtra(Intent.EXTRA_TITLE,"Vedanek-zaloha.json");startActivityForResult(i,code);}catch(Exception e){toast("Výběr souboru není dostupný.");}}
 protected void onActivityResult(int code,int result,Intent i){
  super.onActivityResult(code,result,i);if(result!=RESULT_OK||i==null||i.getData()==null)return;
  try{
   if(code==1&&data!=null){try(OutputStream o=getContentResolver().openOutputStream(i.getData(),"wt")){o.write(data.getBytes("UTF-8"));}toast("Záloha uložena.");}
   else if(code==2){try(InputStream in=getContentResolver().openInputStream(i.getData());ByteArrayOutputStream out=new ByteArrayOutputStream()){
    byte[] buf=new byte[8192];int n;while((n=in.read(buf))!=-1){if(out.size()+n>5000000)throw new IOException();out.write(buf,0,n);}
    w.evaluateJavascript("importData("+JSONObject.quote(out.toString("UTF-8"))+")",null);
   }}
  }catch(Exception e){toast("Soubor se nepodařilo zpracovat.");}finally{data=null;}
 }
 public void onBackPressed(){w.evaluateJavascript("back()",v->{if(!"true".equals(v))finish();});}
 protected void onPause(){if(t!=null)t.stop();super.onPause();}
 protected void onDestroy(){if(t!=null)t.shutdown();w.destroy();super.onDestroy();}
}
