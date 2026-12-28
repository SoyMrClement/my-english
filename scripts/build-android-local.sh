#!/usr/bin/env bash
# Build the standalone Android app using only the Android SDK and JDK (no Gradle network).
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
: "${ANDROID_HOME:?Set ANDROID_HOME to the Android SDK directory}"
: "${JAVA_HOME:?Set JAVA_HOME to JDK 17+ directory}"
: "${MY_ENGLISH_KEYSTORE:?Set the path to your existing private signing keystore}"
: "${MY_ENGLISH_STORE_PASSWORD:?Provide the signing password through the environment}"
export MY_ENGLISH_KEY_PASSWORD="${MY_ENGLISH_KEY_PASSWORD:-$MY_ENGLISH_STORE_PASSWORD}"
BT="${ANDROID_BUILD_TOOLS:-$ANDROID_HOME/build-tools/35.0.0}"
JAR="$ANDROID_HOME/platforms/android-35/android.jar"
OUT="${1:-$ROOT/android/app/build/manual}"
mkdir -p "$OUT"
OUT="$(cd "$OUT" && pwd)"
BUILD="$(mktemp -d)"
trap 'rm -rf "$BUILD"' EXIT
mkdir -p "$BUILD/assets" "$BUILD/classes" "$BUILD/dex" "$BUILD/gen"
for f in index.html styles.css data.js b1-data.js b1-ipa.js b1-app.js teacher.js app.js native-download.js manifest.webmanifest assets; do
  cp -r "$ROOT/$f" "$BUILD/assets/"
done
sed 's/<manifest /<manifest package="org.mrclement.myenglish" /' "$ROOT/android/app/src/main/AndroidManifest.xml" > "$BUILD/AndroidManifest.xml"
"$BT/aapt2" compile --dir "$ROOT/android/app/src/main/res" -o "$BUILD/resources.zip"
"$BT/aapt2" link -I "$JAR" --manifest "$BUILD/AndroidManifest.xml" --min-sdk-version 26 --target-sdk-version 35 --version-code 40 --version-name 0.4.0 --java "$BUILD/gen" -A "$BUILD/assets" -R "$BUILD/resources.zip" -0 mp3 --auto-add-overlay -o "$BUILD/base.apk"
mapfile -t FILES < <(find "$ROOT/android/app/src/main/java" "$BUILD/gen" -name '*.java')
"$JAVA_HOME/bin/javac" -source 8 -target 8 -bootclasspath "$BT/core-lambda-stubs.jar:$JAR" -d "$BUILD/classes" "${FILES[@]}"
mapfile -t CLASSES < <(find "$BUILD/classes" -name '*.class')
"$BT/d8" --lib "$JAR" --min-api 26 --output "$BUILD/dex" "${CLASSES[@]}"
(cd "$BUILD/dex" && zip -q "$BUILD/base.apk" classes*.dex)
"$BT/zipalign" -P 16 -f 4 "$BUILD/base.apk" "$BUILD/aligned.apk"
"$BT/apksigner" sign --ks "$MY_ENGLISH_KEYSTORE" --ks-key-alias "${MY_ENGLISH_KEY_ALIAS:-myenglish}" --ks-pass env:MY_ENGLISH_STORE_PASSWORD --key-pass env:MY_ENGLISH_KEY_PASSWORD --out "$OUT/My-English-0.4.0-Android.apk" "$BUILD/aligned.apk"
"$BT/apksigner" verify --verbose "$OUT/My-English-0.4.0-Android.apk"
"$BT/zipalign" -c -P 16 4 "$OUT/My-English-0.4.0-Android.apk"
