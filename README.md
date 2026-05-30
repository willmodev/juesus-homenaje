# Homenaje "Mar eterno" — Jesús David Andrade Guerra

Landing memorial de una sola vista (100dvh, sin scroll) pensada para abrirse al
escanear un QR en un llavero conmemorativo. Hecha con **HTML + CSS + JavaScript
vanilla** (sin frameworks ni dependencias en runtime).

- **Sitio en producción:** https://jesus-homenaje.vercel.app

---

## 📂 Estructura

```
jesus-homenaje/
├── index.html          # Estructura de la página
├── styles.css          # Estilos, paleta y animaciones (CSS a mano)
├── app.js              # Lógica de audio + pantalla de entrada
├── fotografia.png      # Foto principal del homenajeado
├── homenaje.mp3        # Audio recortado que reproduce la página
├── cancion.mp3         # Pista original sin recortar (NO se sube)
├── qr-homenaje*.png/svg# Códigos QR para imprimir (NO se suben)
├── .vercelignore       # Archivos excluidos del deploy
└── .gitignore          # Archivos excluidos del repo
```

---

## ▶️ Cómo correr la app localmente

Es un sitio **estático**: basta servir la carpeta con cualquier servidor HTTP.
(No se puede abrir con doble clic `file://` porque el navegador bloquea el
audio y algunas rutas).

**Opción A — Python (ya viene en muchos equipos):**

```bash
python -m http.server 8765
```

Luego abre: <http://localhost:8765>

**Opción B — Node (sin instalar nada global):**

```bash
npx serve .
```

Para detener el servidor: `Ctrl + C`.

---

## 🛠️ Comandos de mantenimiento

### ✂️ Recortar el audio (ffmpeg)

La página usa `homenaje.mp3`, que es un recorte de `cancion.mp3`.
Recorte actual: del **0:33** al **3:26**.

```bash
ffmpeg -y -i cancion.mp3 -ss 00:00:33 -to 00:03:26 -c:a libmp3lame -b:a 192k homenaje.mp3
```

- `-ss` = inicio del recorte · `-to` = fin (ambos en `HH:MM:SS`).
- `-b:a 192k` = calidad del MP3.
- Para mover el inicio/fin, cambia los tiempos y vuelve a ejecutarlo.

Verificar la duración del resultado:

```bash
ffprobe -v error -show_entries format=duration -of default=noprint_wrappers=1:nokey=1 homenaje.mp3
```

### 🔳 Generar el código QR

Usa el paquete `qrcode` vía `npx` (no requiere instalación previa).

```bash
# Clásico negro/blanco (máxima compatibilidad de escaneo)
npx qrcode -e H -w 1200 -o qr-homenaje.png "https://jesus-homenaje.vercel.app"

# Versión con la paleta (navy sobre crema)
npx qrcode -e H -w 1200 -d 081120 -l F8F6F2 -o qr-homenaje-navy.png "https://jesus-homenaje.vercel.app"

# Vectorial (ideal para imprenta, escala sin perder calidad)
npx qrcode -e H -t svg -d 081120 -l F8F6F2 -o qr-homenaje.svg "https://jesus-homenaje.vercel.app"
```

- `-e H` = corrección de errores alta (resiste rayones/desgaste).
- `-w` = ancho en px · `-d` = color oscuro · `-l` = color claro · `-t` = formato.

### 🚀 Desplegar a Vercel

Requiere el [Vercel CLI](https://vercel.com/docs/cli) (`npm i -g vercel`) y haber
iniciado sesión (`vercel login`).

```bash
# Despliegue a PRODUCCIÓN (la URL del QR no cambia entre despliegues)
vercel --prod

# Despliegue de PREVIEW (URL temporal para revisar antes de publicar)
vercel
```

> Tip: `vercel --yes --prod` omite las preguntas interactivas y usa la
> configuración ya guardada del proyecto.

---

## 🎨 Referencia rápida

**Paleta:**
`#081120` navy profundo · `#0D2A40` azul de mar (fondo) · `#0F3D5E` océano ·
`#F8F6F2` blanco cálido · `#C7A86D` dorado · `#A8ADB4` gris suave.

**Tipografías (Google Fonts):**
Cormorant Garamond (frase y nombre) · Inter (UI) · Great Vibes (frase íntima).

**Nota sobre el audio:** los navegadores móviles no permiten reproducir sonido
sin un gesto del usuario; por eso la pantalla de entrada ("Ver homenaje")
captura ese primer toque para iniciar la música.
