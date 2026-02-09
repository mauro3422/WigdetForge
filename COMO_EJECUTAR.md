# CÓMO EJECUTAR WIDGETFORGE

## ⚠️ PROBLEMA PRINCIPAL

**NO abras el archivo directamente con doble click.**

Los módulos ES6 de JavaScript (los `import` statements) no funcionan cuando abres un archivo HTML directamente con `file://`.

## ✅ SOLUCIÓN: Usar un Servidor Local

### Opción 1: Live Server (VS Code) - RECOMENDADO

1. Abre VS Code
2. Ve a la pestaña de Extensiones (Ctrl+Shift+X)
3. Busca "Live Server" de Ritwick Dey
4. Instálalo
5. Abre la carpeta `C:/dev/WidgetForge` en VS Code
6. Haz clic derecho en `index.html`
7. Selecciona "Open with Live Server"
8. Se abrirá en `http://127.0.0.1:5500` (o similar)

### Opción 2: Python (si tienes Python instalado)

Abre terminal en la carpeta del proyecto y ejecuta:

```bash
cd C:/dev/WidgetForge

# Python 3
python -m http.server 8000

# Python 2
python -m SimpleHTTPServer 8000
```

Luego abre: `http://localhost:8000`

### Opción 3: Node.js (si tienes Node instalado)

```bash
cd C:/dev/WidgetForge
npx serve
```

Luego abre la URL que te muestre (generalmente `http://localhost:3000`)

### Opción 4: PHP (si tienes PHP instalado)

```bash
cd C:/dev/WidgetForge
php -S localhost:8000
```

## 🧪 Verificar que funciona

Cuando lo abras correctamente con un servidor, en la consola deberías ver:

```
⏳ Waiting for DOMContentLoaded...
📍 Current URL: http://127.0.0.1:5500/index.html
🔧 Protocol: http:
📄 DOM Content Loaded
🏗️ Creating WidgetForgeApp instance...
✅ WidgetForgeApp instance created
🚀 Initializing WidgetForge Dashboard...
🎨 Initializing ThemeManager...
✅ ThemeManager initialized
🔊 Initializing AudioManager...
...
```

## ❌ Si ves esto, está mal:

```
📍 Current URL: file:///C:/dev/WidgetForge/index.html
🔧 Protocol: file:
⚠️ ATENCIÓN: Estás abriendo el archivo directamente (file://)
```

## 📁 Ubicación del proyecto

`C:/dev/WidgetForge/`

## 🎨 ¿Qué verás cuando funcione?

- Menú lateral con texto visible (Headers, Statistics, Skills, etc.)
- Fondo con efecto Matrix Rain
- 24 widgets cargados y visibles
- Cada widget con su código SVG animado
- Botones para copiar XML y descargar PNG

## 🆘 Si sigue sin funcionar

1. Abre la consola del navegador (F12 → Console)
2. Copia TODO el contenido de la consola
3. Envíamelo para ver los errores específicos
