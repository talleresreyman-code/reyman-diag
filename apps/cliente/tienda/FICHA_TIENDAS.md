# Reyman Connect · ficha para Google Play y App Store

Preparada el 29/11/2026 para la versión **0.8.2**. Todo lo que va entre los bloques grises se copia y se pega tal cual.
Capturas y gráficos: `node scripts/capturas-tienda.cjs` (después de `npm run demo`) → `tienda/capturas/` (no se guardan en el repositorio).

---

## 1. Textos comunes

**Nombre de la app** (Play: máx. 30 · Apple: máx. 30)
```
Reyman Connect
```

**Descripción breve** (Play, máx. 80)
```
Tu taller en el móvil: citas, ITV, revisiones, facturas y averías de tu coche.
```

**Subtítulo** (Apple, máx. 30)
```
Tu taller, en el móvil
```

**Texto promocional** (Apple, máx. 170; se puede cambiar sin nueva versión)
```
Pide cita, sigue la reparación y ten a mano facturas, presupuestos y el libro de mantenimiento de tus coches. Todo por WhatsApp, como siempre, pero más fácil.
```

**Descripción completa** (Play y Apple, máx. 4000)
```
Reyman Connect es la app de Talleres Reyman (Arganda del Rey, Madrid) para sus clientes. Todo lo que necesitas de tu taller, en el móvil y sin usuario ni contraseña.

TU COCHE EN EL TALLER
• Mira en qué punto está la reparación y cuándo puedes pasar a recogerlo.
• Responde a los presupuestos desde la app.

PIDE LO QUE NECESITES EN UN TOQUE
• Mantenimiento, una avería, un presupuesto, una consulta técnica o una duda con una factura.
• Contesta unas preguntas con botones y la app prepara el mensaje para WhatsApp. Tú solo pulsas Enviar y, si quieres, añades fotos, un vídeo o una nota de voz.
• Prediagnóstico orientativo de averías: cuéntanos qué le pasa al coche y te damos una primera idea de la causa y de qué hacer.

TUS COCHES, SIEMPRE AL DÍA
• ITV con aviso cuando se acerca la fecha.
• Libro de mantenimiento de cada coche: próxima revisión, cómo está cada cosa e historial de visitas.
• Última visita, kilómetros y datos de cada coche.

FACTURAS Y PRESUPUESTOS A MANO
• Consulta y descarga en PDF tus facturas, presupuestos y órdenes de reparación.
• Filtra por coche y por tipo de documento.

DIAGNÓSTICO DESDE EL MÓVIL (OPCIONAL)
• Con un adaptador OBD (Bluetooth o Wi-Fi) enchufado en el coche, la app lee las averías y te las explica en lenguaje claro, con lo urgente que es cada una.
• Comprueba la batería y el alternador.
• Si nos das permiso, el taller puede revisar tu coche a distancia mientras tú lo ves en la pantalla.

TUS DATOS, PROTEGIDOS
• Para tener tu ficha en la app solo necesitas el enlace que te enviamos por WhatsApp.
• La ficha se guarda cifrada en tu móvil y se abre con Face ID, huella o el código del móvil.
• Puedes quitarla de la app cuando quieras.

La app es gratis, sin anuncios y sin suscripciones. Las respuestas del prediagnóstico son orientativas: el diagnóstico y el presupuesto en firme los hace siempre el taller, viendo el coche.

Talleres Reyman · Camino del Puente Viejo, 1D · 28500 Arganda del Rey · 665 942 470
```

**Palabras clave** (Apple, máx. 100, separadas por comas sin espacios)
```
taller,coche,mecánico,ITV,revisión,OBD,averías,diagnóstico,cita,mantenimiento,presupuesto,Arganda
```

**Novedades de esta versión** (Play y Apple)
```
Primera versión en la tienda.
```

**Datos de contacto**
- Correo: `talleresreyman@gmail.com`
- Teléfono: `+34 665 942 470`
- Web / URL de soporte / URL de marketing: `https://talleresreyman.com`
- Política de privacidad: `https://talleresreyman.com/politica-de-privacidad`
- Copyright (Apple): `2026 Talleres Reyman SL`

**Categoría**
- Play: **Automóviles y vehículos** · tipo **Aplicación** · etiquetas: Mantenimiento de coches, Servicios de coches.
- Apple: principal **Utilidades**, secundaria **Estilo de vida**.

**Precio y países**: gratis · solo **España** (se puede ampliar después).

---

## 2. Gráficos

| Dónde | Archivo | Tamaño |
|---|---|---|
| Play · Icono | `play-icono-512.png` | 512×512 |
| Play · Gráfico de funciones | `play-grafico-funciones-1024x500.png` | 1024×500 |
| Play · Capturas de teléfono | `android-1.png` … `android-6.png` | 1080×1920 |
| Apple · iPhone 6,9" | `iphone-6.9-1.png` … `iphone-6.9-6.png` | 1290×2796 |
| Apple · iPad 13" | `ipad-13-1.png` … `ipad-13-6.png` | 2064×2752 |

Las capturas son de la app con datos de ejemplo (cliente «José», coches 1234KLM y 5678BCD), sin datos reales de clientes.

---

## 3. Google Play · Contenido de la app (Play Console → Política → Contenido de la aplicación)

**Política de privacidad**: `https://talleresreyman.com/politica-de-privacidad`

**Acceso a la app**: elegir **«Toda o parte de la funcionalidad está restringida»** → **Añadir instrucciones**:
```
Nombre: Ficha de prueba
Instrucciones: La app no tiene usuario ni contraseña. Para ver la ficha de un cliente:
1. Abre la app, acepta las condiciones y pulsa «Pegar mi enlace de WhatsApp».
2. Pega este enlace: [ENLACE DE PRUEBA]
3. Pulsa «Entrar». La app pedirá el bloqueo del móvil (huella o código) para guardar la ficha.
Sin enlace, «Entrar sin mi ficha» permite usar las solicitudes y el diagnóstico.
El diagnóstico necesita un adaptador OBD enchufado en un coche; sin él, esa pantalla solo muestra la explicación.
```
→ **[ENLACE DE PRUEBA]**: un enlace de «Mi taller» de un cliente de prueba (no real), creado justo antes de enviar a revisión (caduca a los 30 días).

**Anuncios**: No contiene anuncios.

**Clasificación del contenido** (cuestionario IARC): correo `talleresreyman@gmail.com` · categoría **Utilidades, productividad, comunicación u otros**. Todas las preguntas **No** (violencia, sexo, lenguaje, drogas, apuestas, compras digitales). A «¿Los usuarios pueden interactuar o intercambiar contenido?» → **No** (lo que se envía va por WhatsApp, fuera de la app). Resultado esperado: PEGI 3.

**Público objetivo**: **18 años o más** únicamente. No atrae a niños.

**Aplicación de noticias**: No. **Apps de salud**: No. **Funciones financieras**: Ninguna. **Gobierno**: No. **COVID**: No.

**Seguridad de los datos**:
- ¿Recoge o comparte datos? **Sí recoge**. ¿Cifrados en tránsito? **Sí** (todo por HTTPS). ¿Se pueden pedir que se borren? **Sí** (escribiendo al taller; además «Quitar mi ficha» borra todo del móvil).
- **No se comparte** con terceros (los proveedores que trabajan para el taller, como el servicio del prediagnóstico, no cuentan como «compartir»).

| Tipo de dato (Play) | ¿Recogido? | Obligatorio | Para qué |
|---|---|---|---|
| Información personal · Nombre | Sí | Opcional | Funciones de la app |
| Información personal · Número de teléfono | Sí | Opcional | Funciones de la app |
| Información personal · Otra información (matrícula, bastidor, km y averías del coche) | Sí | Opcional | Funciones de la app |
| Fotos y vídeos · Fotos | Sí | Opcional | Funciones de la app |
| Identificadores de dispositivo u otros (nombre del modelo de móvil al vincular) | Sí | Obligatorio al vincular | Funciones de la app, seguridad y prevención de fraude |
| Ubicación, contactos, mensajes, salud, finanzas, historial web | **No** | — | — |

Nota: la huella / Face ID se usa solo en el móvil (el sistema no le pasa nada a la app) → **no se declara**.

**Permisos de Android que usa** (para la revisión): Bluetooth (adaptador OBD, sin ubicación), Wi-Fi local (adaptador WiCAN), huella (bloqueo de la ficha), Internet.

---

## 4. App Store · App Store Connect

**Privacidad de la app** (App Store Connect → Privacidad de la app → Empezar):
- ¿Recoges datos? **Sí**.
- **Información de contacto · Nombre** → Funcionalidad de la app · vinculado a la identidad: **Sí** · rastreo: **No**.
- **Información de contacto · Teléfono** → Funcionalidad de la app · vinculado: **Sí** · rastreo: **No**.
- **Contenido del usuario · Fotos o vídeos** → Funcionalidad de la app · vinculado: **Sí** · rastreo: **No**.
- **Contenido del usuario · Otro contenido del usuario** (datos y averías del coche) → Funcionalidad de la app · vinculado: **Sí** · rastreo: **No**.
- **Identificadores · ID del dispositivo** → Funcionalidad de la app · vinculado: **Sí** · rastreo: **No**.
- Ubicación, salud, finanzas, contactos, historial, compras, diagnósticos de uso: **No**.

**Clasificación por edades**: todo **Ninguno / No** → 4+. «Acceso web sin restricciones»: **No**. «Contenido generado por usuarios»: **No**.

**Cifrado** (exportación): ya va en la app (`ITSAppUsesNonExemptEncryption = NO`, solo HTTPS del sistema).

**Información para la revisión de la app**:
- Nombre: José del Rey · teléfono `+34 665 942 470` · correo `talleresreyman@gmail.com`.
- Inicio de sesión necesario: **No** (marcar la casilla de que no hace falta cuenta) y poner en Notas:
```
Reyman Connect is the customer app of Talleres Reyman, a car repair shop in Arganda del Rey (Spain). There is no username or password.
- Without a customer link, tap "Entrar sin mi ficha" to use the request forms (they open WhatsApp with a prefilled message) and the diagnostics section.
- To see a customer file (cars, MOT date, invoices, maintenance book), tap "Pegar mi enlace de WhatsApp" and paste this test link: [ENLACE DE PRUEBA]. The app will ask for Face ID / passcode to store the file encrypted on the device.
- Vehicle diagnostics need an OBD-II adapter (Bluetooth LE or Wi-Fi) plugged into a car. Without the adapter, that screen only shows the explanation. Bluetooth is used only to talk to the adapter; location is not used.
- The fault pre-diagnosis is informative only; the final diagnosis is always made by the workshop.
```

**Dispositivos**: iPhone e iPad (las capturas de iPad son obligatorias si la app se instala en iPad).

---

## 5. Pendiente antes de enviar

1. **Política de privacidad** (borrador en `docs/POLITICA_PRIVACIDAD.md`, vale para las 4 apps, falta el CIF y la revisión de Antonio Quesada) publicada en `talleresreyman.com/politica-de-privacidad`: que nombre la app Reyman Connect y cubra lo de arriba (nombre, móvil, datos del coche, fotos del cuadro, prediagnóstico con IA, Bluetooth y Face ID/huella solo en el móvil) y cómo pedir el borrado. Pendiente de revisión de Antonio Quesada (protección de datos).
2. **Enlace de prueba** para Google y Apple: cliente de prueba (no real) en el área de clientes, enlace creado el mismo día que se envía.
3. **Vendedor en Apple**: la cuenta de desarrollador de Apple es **particular** (sale el nombre de José en la tienda). Para que salga «Talleres Reyman SL» hay que pasarla a organización (con el D-U-N-S 472385962) o abrir otra de organización. No impide publicar.
