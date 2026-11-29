// Reyman Connect · capturas para Google Play y App Store (29/11/2026)
// Abre la demostración (dist/reyman-connect-demo.html, con datos de ejemplo), hace las pantallas y las monta con su titular.
//   npm run demo && node scripts/capturas-tienda.cjs      → sale en tienda/capturas/
// Formatos: Android 1080×1920, iPhone 6,9" 1290×2796, iPad 13" 2064×2752, gráfico de Play 1024×500 e icono 512.
const { chromium } = require('playwright');
const fsx = require('fs');
const path = require('path');
const APP = path.join(__dirname, '..');
const DEMO = 'file://' + path.join(APP, 'dist', 'reyman-connect-demo.html');
const S = path.join(APP, 'tienda', 'capturas', 'pantallas') + '/';
const OUT = path.join(APP, 'tienda', 'capturas');
fsx.mkdirSync(S, { recursive: true });
const uri = (f) => 'data:image/png;base64,' + fsx.readFileSync(f).toString('base64');
const abrir = async function abrir(vp, dsf) {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: vp, deviceScaleFactor: dsf });
  p.on('dialog', d => d.accept('https://talleresreyman.com/mi-taller/?t=DemoDemoDemoDemoDemoDemo1234'));
  await p.goto(DEMO);
  await p.waitForTimeout(1200);
  await p.check('#c-priv'); await p.check('#c-ia');
  await p.locator('button', { hasText: 'Aceptar y continuar' }).click(); await p.waitForTimeout(800);
  await p.locator('button', { hasText: 'Pegar mi enlace' }).click(); await p.waitForTimeout(2500);
  await p.locator('button', { hasText: 'Entrar' }).first().click(); await p.waitForTimeout(1500);
  await p.addStyleTag({ content: '.demo{display:none!important}' });
  return { b, p };
};
const arriba = (p) => p.evaluate(() => { scrollTo(0,0); document.querySelectorAll('*').forEach(e => { if (e.scrollTop) e.scrollTop = 0; }); });
const caps = [
  ['1inicio', 'Tu taller, en el móvil', 'Sigue la reparación y pide cita en un toque'],
  ['2coches', 'Tus coches, siempre al día', 'ITV, última visita y kilómetros'],
  ['3libro', 'Sabe cuándo toca la revisión', 'El libro de mantenimiento de cada coche'],
  ['4docs', 'Facturas y presupuestos a mano', 'Descarga los PDF cuando quieras'],
  ['5diag', 'Comprueba tu coche tú mismo', 'Con un adaptador OBD (opcional)'],
  ['6averias', 'Averías explicadas en claro', 'Y qué hacer con cada una'],
];
const formatos = [ // nombre, ancho, alto, captura, tamaño título
  ['android', 1080, 1920, 'm', 78],
  ['iphone-6.9', 1290, 2796, 'm', 96],
  ['ipad-13', 2064, 2752, 't', 120],
];
(async () => {

  for (const [tag, vp, dsf] of [['m', { width: 390, height: 844 }, 3], ['t', { width: 1032, height: 1376 }, 2]]) {
    const { b, p } = await abrir(vp, dsf);
    await p.waitForTimeout(4500);
    const tab = async (t) => { await p.locator('button', { hasText: t }).last().click(); await p.waitForTimeout(1200); await arriba(p); await p.waitForTimeout(300); };
    await arriba(p); await p.screenshot({ path: S + `${tag}-1inicio.png` });
    await tab('Mis coches'); await p.screenshot({ path: S + `${tag}-2coches.png` });
    await p.locator('button', { hasText: 'Libro de mantenimiento' }).first().click(); await p.waitForTimeout(1200); await arriba(p);
    await p.screenshot({ path: S + `${tag}-3libro.png` });
    await tab('Documentos'); await p.screenshot({ path: S + `${tag}-4docs.png` });
    await tab('Diagnóstico');
    await p.locator('button', { hasText: 'Ya tengo un adaptador' }).click(); await p.waitForTimeout(1200);
    await p.locator('select').first().selectOption('diesel'); await p.waitForTimeout(400);
    await p.click('#comprobar'); await p.waitForTimeout(9000); await p.addStyleTag({ content: '.demo-ctl{display:none!important}' }); await arriba(p);
    await p.screenshot({ path: S + `${tag}-5diag.png` });
    await p.click('[data-ir=averias]'); await p.waitForTimeout(1200); await arriba(p);
    await p.screenshot({ path: S + `${tag}-6averias.png` });
    await b.close();
  }


  const b = await chromium.launch();
  for (const [nom, W, H, src, fs] of formatos) {
    const p = await b.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: 1 });
    for (const [i, [f, t, s]] of caps.entries()) {
      const img = uri(S + src + '-' + f + '.png');
      await p.setContent(`<html><head><link href="https://fonts.googleapis.com/css2?family=Barlow:wght@600;800&display=swap" rel="stylesheet"></head>
      <body style="margin:0;width:${W}px;height:${H}px;overflow:hidden;background:linear-gradient(160deg,#2a6cc4 0%,#1D57A5 45%,#143f7a 100%);font-family:Barlow,Arial,sans-serif;color:#fff;display:flex;flex-direction:column;align-items:center">
        <div style="height:${Math.round(H*0.19)}px;display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;padding:0 6%">
          <div style="font-weight:800;font-size:${fs}px;line-height:1.05">${t}</div>
          <div style="font-weight:600;font-size:${Math.round(fs*0.5)}px;opacity:.85;margin-top:${Math.round(fs*0.25)}px">${s}</div>
        </div>
        <img src="${img}" style="height:${Math.round(H*0.77)}px;border-radius:${Math.round(W*0.045)}px;box-shadow:0 30px 80px rgba(0,0,0,.45);border:${Math.round(W*0.012)}px solid #0d2a52">
      </body></html>`, { waitUntil: 'networkidle' }).catch(() => {});
      await p.waitForTimeout(500);
      await p.screenshot({ path: OUT + '/' + `${nom}-${i + 1}.png` });
    }
    await p.close();
  }
  // Gráfico de funciones (Play) 1024x500
  const p = await b.newPage({ viewport: { width: 1024, height: 500 }, deviceScaleFactor: 1 });
  const icon = uri(path.join(APP, 'assets', 'icono-1024.png'));
  await p.setContent(`<html><head><link href="https://fonts.googleapis.com/css2?family=Barlow:wght@600;800&display=swap" rel="stylesheet"></head>
  <body style="margin:0;width:1024px;height:500px;overflow:hidden;background:linear-gradient(135deg,#2a6cc4,#143f7a);font-family:Barlow,Arial,sans-serif;color:#fff;display:flex;align-items:center;gap:56px;padding:0 70px;box-sizing:border-box">
    <img src="${icon}" style="width:230px;height:230px;border-radius:48px;box-shadow:0 20px 50px rgba(0,0,0,.4)">
    <div><div style="font-weight:800;font-size:70px;line-height:1">Reyman Connect</div>
    <div style="font-weight:600;font-size:34px;opacity:.9;margin-top:18px;line-height:1.25">Tu taller de confianza,<br>en el móvil</div></div>
  </body></html>`, { waitUntil: 'networkidle' }).catch(() => {});
  await p.waitForTimeout(500);
  await p.screenshot({ path: OUT + '/play-grafico-funciones-1024x500.png' });

  // Icono de Play 512×512
  const pi = await b.newPage({ viewport: { width: 512, height: 512 } });
  await pi.setContent(`<body style="margin:0"><img src="${icon}" style="width:512px;height:512px;display:block"></body>`);
  await pi.screenshot({ path: OUT + '/play-icono-512.png' });
  await b.close();
  console.log('Capturas en', OUT);
})();
