// Versión de publicación para Google Play: firma de subida, versionCode/versionName y nivel de SDK
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { bloqueGradle, nivelesSdk, SDK_MINIMO } from '../scripts/android-publicacion.mjs';

test('bloque de gradle: firma por variables de entorno y versión', () => {
  const b = bloqueGradle(1042, '0.4.17');
  assert.match(b, /versionCode 1042\b/);
  assert.match(b, /versionName "0\.4\.17"/);
  assert.match(b, /System\.getenv\("ANDROID_KEYSTORE_PASS"\)/);
  assert.match(b, /signingConfig signingConfigs\.subida/);
  assert.doesNotMatch(b, /password\s+"/i); // nunca contraseñas escritas
  assert.throws(() => bloqueGradle('12a', '1.0.0'));
  assert.throws(() => bloqueGradle(5, '1.0'));
});

test('nivel de SDK', () => {
  assert.deepEqual(nivelesSdk('ext {\n compileSdkVersion = 36\n targetSdkVersion = 36\n}'), { compileSdk: 36, targetSdk: 36 });
  assert.ok(SDK_MINIMO >= 35);
});

test('los 4 workflows Android llaman a la publicación con su paquete', () => {
  const apps = {
    'app-reyman-android.yml': ['es.talleresreyman.app', 'ANDROID_REYMAN_', 'aab-app'],
    'diag-android.yml': ['es.talleresreyman.diag', 'ANDROID_DIAG_', 'aab-diag'],
    'connect-android.yml': ['es.talleresreyman.connect', 'ANDROID_CONNECT_', 'aab-connect'],
    'revisiones-android.yml': ['es.talleresreyman.revisiones', 'ANDROID_REVISIONES_', 'aab-revisiones'],
  };
  for (const [f, [paquete, secreto, rama]] of Object.entries(apps)) {
    const y = fs.readFileSync(new URL(`../.github/workflows/${f}`, import.meta.url), 'utf8');
    assert.match(y, /uses: \.\/\.github\/workflows\/android-publicar\.yml/, f);
    assert.ok(y.includes(`paquete: ${paquete}`), f);
    assert.ok(y.includes(`${secreto}KEYSTORE_B64`), f);
    assert.ok(y.includes(`rama: ${rama}`), f);
    assert.match(y, /default: 'no'/, f); // por defecto solo compila
    assert.match(y, /assembleDebug/, f);  // el APK de prueba sigue
  }
});

test('sin secretos: AAB sin firmar (se firma luego con jarsigner)', () => {
  const b = bloqueGradle(1001, '1.0.0', false);
  assert.match(b, /versionCode 1001\b/);
  assert.doesNotMatch(b, /signingConfig/);
});
