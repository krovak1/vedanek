import java.io.*;
import java.util.*;
import java.security.*;
import java.security.cert.X509Certificate;
import com.android.apksig.*;
public class Sign {
 public static void main(String[] args)throws Exception{
  char[] pass=System.getenv("VED_PASS").toCharArray();
  KeyStore ks=KeyStore.getInstance("PKCS12");
  try(InputStream s=new FileInputStream("test.p12")){ks.load(s,pass);}
  ApkSigner.SignerConfig signer=new ApkSigner.SignerConfig.Builder("vedanek",(PrivateKey)ks.getKey("vedanek",pass),Collections.singletonList((X509Certificate)ks.getCertificate("vedanek"))).build();
  File apk=new File("Vedanek-1.0.1.apk");
  new ApkSigner.Builder(Collections.singletonList(signer)).setInputApk(new File("base.apk")).setOutputApk(apk).setMinSdkVersion(24).setV1SigningEnabled(true).setV2SigningEnabled(true).setV3SigningEnabled(true).build().sign();
  ApkVerifier.Result r=new ApkVerifier.Builder(apk).build().verify();
  System.out.println("Verified: "+r.isVerified()+" v2: "+r.isVerifiedUsingV2Scheme()+" v3: "+r.isVerifiedUsingV3Scheme());
  if(!r.isVerified())throw new Exception(r.getErrors().toString());
 }
}
