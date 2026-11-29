// Versión de publicación para Google Play (29/11/2026) · lo usa .github/workflows/android-publicar.yml
// después de «npx cap add android» (la carpeta android/ no se guarda en el repositorio):
//  - firma la compilación «release» con la clave de subida (la ruta y las contraseñas llegan por variables de entorno,
//    nunca se escriben en el proyecto),
//  - pone versionCode y versionName,
//  - comprueba que compileSdk y targetSdk llegan al nivel que pide Google Play.
//   node scripts/android-publicacion.mjs <carpeta de la app> <versionCode> <versionName> [sin-firma]
import fs from 'node:fs';
import path from 'node:path';

export const SDK_MINIMO = 36; // Google Play: Android 16 (API 36) para apps nuevas y actualizaciones

export function bloqueGradle(versionCode, versionName, firmar = true) {
  if (!/^\d+$/.test(String(versionCode))) throw new Error('versionCode tiene que ser un número entero');
  if (!/^\d+\.\d+\.\d+$/.test(versionName)) throw new Error('versionName tiene que ser X.Y.Z');
  return `
// --- Publicación en Google Play (scripts/android-publicacion.mjs) ---
android {
    defaultConfig {
        versionCode ${versionCode}
        versionName "${versionName}"
    }
${firmar ? `    signingConfigs {
        subida {
            storeFile file(System.getenv("ANDROID_KEYSTORE_FILE"))
            storePassword System.getenv("ANDROID_KEYSTORE_PASS")
            keyAlias System.getenv("ANDROID_KEY_ALIAS")
            keyPassword System.getenv("ANDROID_KEY_PASS")
        }
    }
    buildTypes {
        release {
            signingConfig signingConfigs.subida
        }
    }
` : ''}}
`;
}

export function nivelesSdk(variables) {
  const leer = (k) => Number((variables.match(new RegExp(`${k}\\s*=\\s*(\\d+)`)) || [])[1] || 0);
  return { compileSdk: leer('compileSdkVersion'), targetSdk: leer('targetSdkVersion') };
}

if (process.argv[1] && path.resolve(process.argv[1]) === path.resolve(new URL(import.meta.url).pathname)) {
  const [dir, versionCode, versionName, modo] = process.argv.slice(2);
  const firmar = modo !== 'sin-firma'; // sin secretos: AAB sin firmar, se firma luego con jarsigner
  if (!dir || !versionCode || !versionName) {
    console.error('Uso: node scripts/android-publicacion.mjs <carpeta de la app> <versionCode> <versionName>');
    process.exit(1);
  }
  const android = path.join(dir, 'android');
  const { compileSdk, targetSdk } = nivelesSdk(fs.readFileSync(path.join(android, 'variables.gradle'), 'utf8'));
  if (compileSdk < SDK_MINIMO || targetSdk < SDK_MINIMO) {
    console.error(`compileSdk ${compileSdk} / targetSdk ${targetSdk}: Google Play pide ${SDK_MINIMO} o más`);
    process.exit(1);
  }
  const gradle = path.join(android, 'app', 'build.gradle');
  let g = fs.readFileSync(gradle, 'utf8');
  if (!g.includes('scripts/android-publicacion.mjs')) g += bloqueGradle(versionCode, versionName, firmar);
  fs.writeFileSync(gradle, g);
  console.log(`build.gradle: ${firmar ? 'firma de subida' : 'SIN firma'}, versionCode ${versionCode}, versionName ${versionName} · SDK ${compileSdk}/${targetSdk}`);
}
