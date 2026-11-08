# Invitación de XV años (Next.js + Vercel)

Invitación digital con portada de sobre animado, música, confirmación de asistencia guardada en Google Sheets y un generador de links personalizados por familia.

## Probar localmente

```bash
npm install
cp .env.example .env.local   # y edita los valores
npm run dev
```

Abre http://localhost:3000. Para probar un link personalizado: http://localhost:3000/?f=Familia%20López&n=4

Antes de subir cambios conviene correr `npm run build` para detectar errores.

---

## 1. Editar los datos del evento (`lib/config.ts`)

**Todo** el contenido sale del objeto `CONFIG`: nombres, fechas, textos, lugar, colores reservados, regalos, música, fotos y metadatos (título y descripción al compartir el link). Los componentes no tienen datos del evento escritos a mano; si cambias `nombre`, se actualiza la tarjeta del sobre, el hero, los metadatos, los mensajes de WhatsApp, etc.

| Campo | Qué es |
|---|---|
| `nombre` | Nombre grande en letra script. Se declara arriba (`const nombre = …`) porque varios textos lo reutilizan |
| `nombreCompleto` | Se muestra en cursiva bajo el nombre (si es igual a `nombre`, se oculta) |
| `sello` | Texto del sello de cera del sobre |
| `fechaISO` | Fecha y hora con zona horaria, por ejemplo `2026-12-12T18:00:00-06:00`. La usan la cuenta regresiva y el calendario |
| `fechaTexto`, `fechaCorta` | Cómo se escribe la fecha en pantalla |
| `fechaLimiteRSVP` | Después de esta fecha se cierra el formulario y solo queda el contacto por WhatsApp |
| `padres`, `padrinos` | Listas de nombres (si una lista está vacía, su grupo se oculta) |
| `frase`, `oracion` | La oración aparece al tocar "Leer completa" |
| `itinerario` | Hora, título e ícono de cada momento |
| `lugar` | Nombre, dirección, coordenadas (`lat`, `lng`), `mismoLugar` y `foto` (deja `foto: ""` para ocultarla) |
| `vestimenta` | Tipo, nota y colores reservados (círculos) |
| `regalos` | Texto, banco, titular y CLABE. **Si `clabe` está vacía, no se muestra el botón de transferencia** |
| `hashtag`, `familiaFirma` | Hashtag con botón de copiar y firma del pie |
| `whatsappOrganizador` | Número con código de país y sin signos (`5233…`). Recibe las confirmaciones por WhatsApp |
| `musica` | Ruta del audio dentro de `/public` (deja `""` para quitar la música) |
| `retrato`, `galeria` | Rutas de las fotos |
| `urlSitio` | Dirección pública, por ejemplo `https://xv-miguelito.vercel.app` (sin `/` final). Se usa en los links del generador, el calendario y Open Graph. Si la dejas vacía se usa la dirección de Vercel |
| `lugaresSinLink` | Cuántas personas puede confirmar alguien que abre la invitación sin `?n=` |
| `textos` | Todos los títulos, botones y mensajes de la página, agrupados por sección |

Las coordenadas se obtienen en Google Maps: clic derecho sobre el lugar → el primer renglón son `lat, lng`.

## 2. Imágenes

Todas van en `public/img/` en formato **WebP** (puedes convertir en https://squoosh.app). El proyecto trae imágenes provisionales con los mismos nombres; reemplázalas por las reales.

| Archivo | Tamaño recomendado | Notas |
|---|---|---|
| `retrato.webp` | 800 × 1000 (4:5) | Foto principal con marco de arco |
| `galeria-1.webp` … `galeria-6.webp` | 800 × 1000 (4:5) | Puedes poner más o menos; edita la lista `galeria` en CONFIG |
| `lugar.webp` | 1200 × 750 (16:10) | Foto del salón (opcional) |
| `ic-iglesia.webp`, `ic-cena.webp`, `ic-vals.webp`, `ic-fiesta.webp` | 256 × 256, fondo transparente | Íconos de acuarela del itinerario |
| `enredadera.webp` | 92 × 400, fondo transparente | Se repite hacia abajo: el borde inferior debe continuar en el superior |

Además, en la carpeta `app/`:

| Archivo | Tamaño |
|---|---|
| `app/opengraph-image.jpg` | 1200 × 630 (vista previa al compartir el link) |
| `app/icon.png` | 512 × 512 (ícono de la pestaña) |
| `app/apple-icon.png` | 180 × 180 (ícono en iPhone) |

Música: coloca `public/musica.mp3` (idealmente menos de 3 MB).

`npm run imagenes` crea las imágenes que falten sin tocar las que ya existen. `npm run imagenes -- --og` vuelve a generar `opengraph-image.jpg` con el nombre y la fecha de CONFIG (útil si cambiaste el nombre y no tienes un diseño propio).

## 3. Google Apps Script (guardar confirmaciones en Google Sheets)

1. Crea una hoja nueva en https://sheets.google.com (por ejemplo "Confirmaciones XV").
2. Menú **Extensiones → Apps Script**.
3. Borra el código de ejemplo y pega todo el contenido de [`docs/apps-script.gs`](docs/apps-script.gs). Guarda (ícono del disco).
4. Clic en **Implementar → Nueva implementación**.
5. En el engrane de "Seleccionar tipo", elige **Aplicación web**.
6. Configura:
   - **Ejecutar como:** Yo (tu cuenta)
   - **Quién tiene acceso:** Cualquier usuario
7. Clic en **Implementar** y autoriza los permisos (Google mostrará un aviso de "app no verificada": entra a *Configuración avanzada → Ir a … (no seguro)*; es tu propio script).
8. Copia la **URL de la aplicación web** (termina en `/exec`). Esa es tu `RSVP_SCRIPT_URL`.
9. Comprueba que funciona abriendo esa URL en el navegador: debe responder `{"ok":true,"mensaje":"Registro de confirmaciones activo"}`.

La primera confirmación crea la pestaña **Confirmaciones** con las columnas: fecha, familia, lugares, asiste, total, adultos, adolescentes, niños, invitados, cumpleañero, restricciones, mensaje. Si una familia vuelve a confirmar, se actualiza su fila (no se duplica).

> Si modificas el script más adelante, usa **Implementar → Administrar implementaciones → editar (lápiz) → Versión: Nueva versión**. Así la URL no cambia.

La URL del script nunca llega al navegador: la página envía a `/api/rsvp`, que valida los datos, aplica un campo trampa contra bots y un límite de envíos por IP, y reenvía desde el servidor.

## 4. Variables de entorno en Vercel

En el proyecto de Vercel: **Settings → Environment Variables**, agrega:

| Variable | Valor |
|---|---|
| `RSVP_SCRIPT_URL` | La URL `/exec` del paso anterior |
| `GENERADOR_PIN` | Un PIN para entrar al generador (usa al menos 6 dígitos) |

Marca los entornos *Production* (y *Preview* si lo usas) y vuelve a desplegar (**Deployments → … → Redeploy**) para que tomen efecto. En local, ponlas en `.env.local` (ver `.env.example`).

## 5. Generar los links personalizados

1. Entra a `https://tu-sitio/generador` y escribe el PIN. La sesión dura 12 horas (cookie httpOnly). La página no aparece en buscadores.
2. En Excel, selecciona dos columnas — **familia** y **lugares** — y pégalas en el cuadro. Ejemplo:

   ```
   Familia López	4
   Familia Hernández	2
   ```

   También acepta `;` o `,` como separador. Las líneas que no se puedan leer se listan abajo.
3. Por cada familia obtienes: link personalizado, botón **Enviar por WhatsApp** con el mensaje prellenado (el texto está en `CONFIG.textos.whatsapp.invitacion`), botón de copiar y un QR (toca el QR para descargarlo en PNG).
4. **Exportar CSV** descarga todo en un archivo que abre bien en Excel.

El link tiene la forma `https://tu-sitio/?f=Familia%20López&n=4`. La página limpia ambos valores: `f` solo admite letras, números, espacios y `. ' & -` (máximo 50 caracteres) y `n` va de 1 a 20.

## 6. Subir a Vercel

1. Sube esta carpeta a un repositorio de GitHub.
2. En vercel.com → **Add New → Project** → importa el repositorio. Vercel detecta Next.js solo.
3. Agrega las variables de entorno (paso 4) y despliega.

O desde la terminal: `npx vercel` (y `npx vercel --prod` para producción).

---

## Estructura

```
app/
  layout.tsx            fuentes y metadatos (generateMetadata usa CONFIG)
  page.tsx              arma las secciones (componente de servidor)
  globals.css           paleta, fondo, títulos, tarjetas, botones, .reveal
  api/rsvp/route.ts     valida y reenvía la confirmación al Apps Script
  api/generador/route.ts  valida el PIN y pone la cookie de sesión
  generador/            generador de links (protegido con PIN)
components/
  EnvelopeIntro.tsx     portada del sobre
  IntroConMusica.tsx    sobre + música + botón flotante
  Invitacion.tsx        conecta el sobre con la página (clase html.abierta) y monta Ambiente
  Ambiente.tsx          mariposas, pétalos, destellos, estrellas fugaces y fuegos artificiales
  Revelar.tsx           sección que aparece al hacer scroll (usa hooks/useReveal.ts)
  secciones/            una sección por archivo
lib/
  config.ts             datos del evento
  utilidades.ts         sanitizado, WhatsApp, Google Calendar, .ics, mapas
  rsvp.ts               tipos y validación de la confirmación
  confeti.ts            confeti en canvas
  sesion.ts             cookie del generador
docs/apps-script.gs     código para Google Apps Script
scripts/imagenes.mjs    genera imágenes provisionales
```

### Detalles del sobre

- Colores: variables `--sobre-*`, `--sello-*`, `--tinta`, etc. al inicio de `.portada` en `components/EnvelopeIntro.module.css`.
- Tiempos: `TIEMPO_ANIMACION` y `TIEMPO_SALIDA` en `EnvelopeIntro.tsx` deben coincidir con las transiciones del CSS.
- Cuando el sobre termina, `IntroConMusica` llama a `alTerminar`; `Invitacion.tsx` agrega la clase `abierta` a `<html>`, lo que inicia las animaciones del hero y monta los efectos ambientales.

### Accesibilidad y movimiento

- Con *reducir movimiento* activado en el sistema se quitan las estrellas fugaces, los fuegos artificiales, el confeti y las animaciones de flotar.
- Los efectos ambientales se pausan cuando la pestaña no está visible.
