#!/usr/bin/env bash
set -eu
cd "$(dirname "$0")"
python3 make.py
mkdir -p ../build/classes
cd ../build
if [ ! -f api.jar ]; then bash ../src/get; fi
if [ ! -f aapt2 ]; then unzip -o aapt.jar aapt2; chmod +x aapt2; fi
java -jar ecj.jar -8 -proc:none -cp api.jar:android.jar:sig.jar -d classes ../src/Main.java
java -jar ecj.jar -17 -proc:none -cp sig.jar -d . ../src/Sign.java
java -cp r8.jar com.android.tools.r8.D8 --min-api 24 --lib api.jar --output . classes/cz/krovak1/vedanek/*.class
./aapt2 compile --dir ../src/res -o res.zip
./aapt2 link -I android.jar --manifest ../src/AndroidManifest.xml -A ../src/assets -o base.apk res.zip
zip -q base.apk classes.dex
if [ ! -e test.p12 ]; then
 umask 077
 openssl rand -hex 24 >test.pass
 export VED_PASS="$(cat test.pass)"
 keytool -genkeypair -storetype PKCS12 -keystore test.p12 -alias vedanek -keyalg RSA -keysize 2048 -validity 3650 -storepass:env VED_PASS -dname "CN=Vedanek Local Beta"
fi
export VED_PASS="$(cat test.pass)"
java -cp .:sig.jar Sign
