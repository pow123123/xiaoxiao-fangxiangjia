import fs from 'node:fs';
import path from 'node:path';

const androidRoot = path.resolve(process.cwd(), 'android');
const appMainDir = path.join(androidRoot, 'app', 'src', 'main');
const resDir = path.join(appMainDir, 'res');

if (!fs.existsSync(androidRoot)) {
  console.error('❌ android/ directory not found. Run `npx cap add android` first.');
  process.exit(1);
}

// 1. Patch AndroidManifest.xml: lock portrait + add TTS_SERVICE <queries> for Android 11-17 (vivo OriginOS)
const manifestPath = path.join(appMainDir, 'AndroidManifest.xml');
let manifest = fs.readFileSync(manifestPath, 'utf8');

if (!manifest.includes('android:screenOrientation')) {
  manifest = manifest.replace(
    /<activity([^>]*android:name="[^"]*MainActivity"[^>]*)>/,
    '<activity$1\n            android:screenOrientation="portrait">'
  );
}

if (!manifest.includes('android.intent.action.TTS_SERVICE')) {
  const queriesBlock = `
    <queries>
        <intent>
            <action android:name="android.intent.action.TTS_SERVICE" />
        </intent>
    </queries>
</manifest>`;
  manifest = manifest.replace('</manifest>', queriesBlock);
}

fs.writeFileSync(manifestPath, manifest, 'utf8');
console.log('✅ Patched AndroidManifest.xml (portrait lock + TTS_SERVICE query)');

// 2. Patch strings.xml with Chinese app name
const stringsPath = path.join(resDir, 'values', 'strings.xml');
const stringsXml = `<?xml version='1.0' encoding='utf-8'?>
<resources>
    <string name="app_name">小小方向家</string>
    <string name="title_activity_main">小小方向家</string>
    <string name="package_name">com.xiaoxiaofangxiangjia.app</string>
    <string name="custom_url_scheme">com.xiaoxiaofangxiangjia.app</string>
</resources>
`;
fs.mkdirSync(path.dirname(stringsPath), { recursive: true });
fs.writeFileSync(stringsPath, stringsXml, 'utf8');
console.log('✅ Updated res/values/strings.xml');

// 3. Ensure pastel mint splash/window color & crisp vector Adaptive Launcher Icon (vivo X500 Pro / Android 17)
const drawableDir = path.join(resDir, 'drawable');
const mipmapAnyDpiDir = path.join(resDir, 'mipmap-anydpi-v26');
fs.mkdirSync(drawableDir, { recursive: true });
fs.mkdirSync(mipmapAnyDpiDir, { recursive: true });

const icBackgroundXml = `<?xml version="1.0" encoding="utf-8"?>
<vector xmlns:android="http://schemas.android.com/apk/res/android"
    android:width="108dp"
    android:height="108dp"
    android:viewportWidth="108"
    android:viewportHeight="108">
    <path
        android:fillColor="#2EC492"
        android:pathData="M0,0h108v108h-108z" />
</vector>
`;

const icForegroundXml = `<?xml version="1.0" encoding="utf-8"?>
<vector xmlns:android="http://schemas.android.com/apk/res/android"
    android:width="108dp"
    android:height="108dp"
    android:viewportWidth="108"
    android:viewportHeight="108">
    <path
        android:fillColor="#FFFFFF"
        android:pathData="M54,22a32,32 0 1,0 0,64a32,32 0 1,0 0,-64z" />
    <path
        android:fillColor="#F3FBF7"
        android:pathData="M54,26a28,28 0 1,0 0,56a28,28 0 1,0 0,-56z" />
    <!-- North Blue Dot -->
    <path
        android:fillColor="#4DA6FF"
        android:pathData="M54,29a4,4 0 1,0 0,8a4,4 0 1,0 0,-8z" />
    <!-- East Peach Dot -->
    <path
        android:fillColor="#FF8A65"
        android:pathData="M75,50a4,4 0 1,0 0,8a4,4 0 1,0 0,-8z" />
    <!-- South Sunflower Dot -->
    <path
        android:fillColor="#FFB830"
        android:pathData="M54,71a4,4 0 1,0 0,8a4,4 0 1,0 0,-8z" />
    <!-- West Lavender Dot -->
    <path
        android:fillColor="#B589F5"
        android:pathData="M33,50a4,4 0 1,0 0,8a4,4 0 1,0 0,-8z" />
    <!-- North Compass Pointer -->
    <path
        android:fillColor="#4DA6FF"
        android:pathData="M54,36L61,54L54,50L47,54Z" />
    <!-- South Compass Pointer -->
    <path
        android:fillColor="#FF8A65"
        android:pathData="M54,72L61,54L54,58L47,54Z" />
    <!-- Center Medallion -->
    <path
        android:fillColor="#FFB830"
        android:strokeColor="#FFFFFF"
        android:strokeWidth="2"
        android:pathData="M54,49.5a4.5,4.5 0 1,0 0,9a4.5,4.5 0 1,0 0,-9z" />
</vector>
`;

const adaptiveLauncherXml = `<?xml version="1.0" encoding="utf-8"?>
<adaptive-icon xmlns:android="http://schemas.android.com/apk/res/android">
    <background android:drawable="@drawable/ic_launcher_background" />
    <foreground android:drawable="@drawable/ic_launcher_foreground" />
</adaptive-icon>
`;

fs.writeFileSync(path.join(drawableDir, 'ic_launcher_background.xml'), icBackgroundXml, 'utf8');
fs.writeFileSync(path.join(drawableDir, 'ic_launcher_foreground.xml'), icForegroundXml, 'utf8');
fs.writeFileSync(path.join(mipmapAnyDpiDir, 'ic_launcher.xml'), adaptiveLauncherXml, 'utf8');
fs.writeFileSync(path.join(mipmapAnyDpiDir, 'ic_launcher_round.xml'), adaptiveLauncherXml, 'utf8');
console.log('✅ Generated vector Adaptive Launcher Icons');

// 4. Patch app/build.gradle versionCode & versionName
const buildGradlePath = path.join(androidRoot, 'app', 'build.gradle');
if (fs.existsSync(buildGradlePath)) {
  const runNumber = Number.parseInt(process.env.GITHUB_RUN_NUMBER || '1', 10) || 1;
  let gradle = fs.readFileSync(buildGradlePath, 'utf8');
  gradle = gradle.replace(/versionCode\s+\d+/, `versionCode ${runNumber}`);
  gradle = gradle.replace(/versionName\s+"[^"]+"/, `versionName "1.0.${runNumber}"`);
  fs.writeFileSync(buildGradlePath, gradle, 'utf8');
  console.log(`✅ Updated build.gradle versionCode=${runNumber}, versionName=1.0.${runNumber}`);
}

console.log('🎉 Android customization for vivo X500 Pro complete!');
