# 🔧 Guía de Instalación y Despliegue

## Dame Mi Cambio - Instalación Completa

Esta guía cubre todo lo necesario para instalar, ejecutar y desplegar la aplicación.

---

## 📋 Requisitos

- **Navegador moderno**: Chrome, Firefox, Safari, Edge o Opera
- **JavaScript habilitado**
- **Conexión a internet**: Solo para descargar la app (luego funciona offline)

## ⚡ Opción 1: Uso Inmediato (Recomendado)

### Paso 1: Descargar archivos
```bash
# Clona o descarga todos los archivos del proyecto
# Asegúrate de mantener la estructura de carpetas:
DameMiCambio/
├── index.html
├── css/styles.css
├── js/*.js
└── README.md
```

### Paso 2: Abrir en el navegador
```bash
# Opción A: Doble-clic en index.html
# Opción B: Arrastra index.html al navegador
# Opción C: Haz clic derecho → Abrir con ... → Navegador
```

### Paso 3: ¡A Jugar!
- Selecciona dificultad
- Haz clic en "Comenzar Partida"

**No requiere instalación adicional**

---

## 🖥️ Opción 2: Servidor Local (Para Desarrollo)

### Usando Python 3

```bash
# Abre terminal en la carpeta DameMiCambio
cd /ruta/a/DameMiCambio

# Inicia servidor
python -m http.server 8000

# Accede a: http://localhost:8000
```

### Usando Python 2

```bash
python -m SimpleHTTPServer 8000
```

### Usando Node.js y http-server

```bash
# Instala globalmente
npm install -g http-server

# Inicia servidor
http-server

# Accede a: http://localhost:8080
```

### Usando PHP

```bash
# Abre terminal en DameMiCambio
php -S localhost:8000

# Accede a: http://localhost:8000
```

### Usando Ruby

```bash
ruby -run -ehttpd . -p8000
```

---

## 🌐 Opción 3: Despliegue Online (Sitios Recomendados)

### A. GitHub Pages (Gratis, Recomendado)

**Ventajas**: Gratis, rápido, HTTPS automático

```bash
# 1. Crea cuenta en github.com

# 2. Crea repositorio llamado: nameusuario.github.io

# 3. Copia archivos:
git clone https://github.com/tuusuario/tuusuario.github.io
cd tuusuario.github.io
cp -r DameMiCambio/* .

# 4. Sube cambios
git add .
git commit -m "Dame Mi Cambio"
git push origin main

# 5. Accede a: https://tuusuario.github.io
```

### B. Netlify (Gratis, Fácil)

**Ventajas**: Drag & drop, HTTPS gratis

```bash
# 1. Ve a netlify.com
# 2. Arrastra carpeta DameMiCambio
# 3. Se publica automáticamente
# 4. Recibes URL: https://xxx-yyy.netlify.app
```

### C. Vercel (Gratis)

**Ventajas**: Optimizado, edge caching

```bash
# 1. Instala CLI
npm install -g vercel

# 2. Despliega
cd DameMiCambio
vercel

# 3. Sigue instrucciones
```

### D. Firebase Hosting (Gratis)

**Ventajas**: Google, confiable

```bash
# 1. Instala Firebase CLI
npm install -g firebase-tools

# 2. Autentica
firebase login

# 3. Inicializa proyecto
firebase init hosting

# 4. Despliega
firebase deploy

# 5. URL: https://tuproyecto.web.app
```

### E. 000webhost (Gratis con anuncios)

**Ventajas**: No requiere terminal

```bash
# 1. Ve a 000webhost.com
# 2. Crea cuenta gratuita
# 3. Sube archivos por FTP
# 4. Recibes URL: https://nombretuyo.000webhostapp.com
```

---

## 📦 Estructura Esperada

```
DameMiCambio/
├── index.html              (Principal)
├── css/
│   └── styles.css          (Estilos)
├── js/
│   ├── main.js
│   ├── utils.js
│   ├── game.js
│   ├── ui.js
│   └── extras.js
├── README.md
├── QUICKSTART.md
├── TECHNICAL.md
└── SUMMARY.txt
```

**Importante**: Respeta esta estructura para que los paths relativos funcionen

---

## ⚙️ Configuración (Opcional)

### Cambiar Puerto en Servidor Local

```bash
# Python (puerto 3000)
python -m http.server 3000

# Node (puerto 5000)
http-server -p 5000

# PHP (puerto 9000)
php -S localhost:9000
```

### Habilitar Modo Oscuro por Defecto

En `ui.js`, línea ~360:

```javascript
// loadDarkModePreference() se ejecuta automáticamente
// Cambia localStorage para que dark mode sea default:

localStorage.setItem('darkMode', 'true');
```

### Agregar Sonidos

Descomenta la sección en `extras.js` (líneas 10-60)

---

## 🐛 Solución de Problemas

### "No se carga el CSS"
- ✅ Verifica que styles.css esté en `css/styles.css`
- ✅ Usa un servidor local si es necesario
- ✅ Recarga la página (Ctrl+F5)

### "El juego no responde"
- ✅ Abre consola (F12) y busca errores
- ✅ Verifica que JavaScript esté habilitado
- ✅ Prueba en otro navegador

### "Los inputs no aceptan entrada"
- ✅ Verifica que JavaScript esté activo
- ✅ Recarga la página
- ✅ Borra caché (Ctrl+Shift+Delete)

### "Funciona local pero no online"
- ✅ Verifica permisos de archivos
- ✅ Asegúrate de subir TODOS los archivos
- ✅ Prueba acceso directo a files (css/styles.css)

---

## 🚀 Optimización para Producción

### Minificar archivos (Opcional)

```bash
# Instala minificador
npm install -g uglify-js clean-css-cli

# Minifica JS
uglifyjs js/utils.js -o js/utils.min.js

# Minifica CSS
cleancss css/styles.css -o css/styles.min.css

# Actualiza index.html para usar ***.min.js
```

### Comprimir imágenes (Si agregaste)

```bash
# Usa ImageOptim o similar
# Las aplicaciones suelen estar optimizadas ya
```

### Habilitar caché

Agregar a `.htaccess` (si usas Apache):

```apache
<IfModule mod_headers.c>
  Header set Cache-Control "public, max-age=3600"
</IfModule>
```

---

## 📱 Verificación Offline

La aplicación funciona 100% offline después de cargar:

```bash
# En navegador:
# 1. Abre DevTools (F12)
# 2. Application → Service Workers
# 3. Desactiva "Update on reload"
# 4. Apaga el internet
# 5. ¡Sigue jugando!
```

---

## 🔐 Seguridad

La aplicación no envía datos a internet:
- ✅ Todos los cálculos ocurren localmente
- ✅ No hay cookies de rastreo
- ✅ No recopilamos datos personales
- ✅ Completamente privado

---

## 📊 Analítica (Opcional)

Para agregar Google Analytics:

```html
<!-- En index.html, antes de </body> -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_ID');
</script>
```

Reemplaza `GA_ID` con tu ID de Google Analytics.

---

## 🎨 Personalización

### Cambiar colores

En `css/styles.css`, líneas 10-20:

```css
:root {
    --primary-color: #4a90e2;      /* Azul */
    --success-color: #2ecc71;      /* Verde */
    --danger-color: #e74c3c;       /* Rojo */
    --warning-color: #f39c12;      /* Naranja */
    ...
}
```

### Cambiar textos

En `index.html`, busca `<h1>` y `<p>` y modifica

### Agregar sonidos

Descomenta `extras.js` líneas 10-60

---

## 🔄 Actualizaciones

Para actualizar a nuevas versiones:

```bash
# Descarga nuevos archivos
# Copia sobre los existentes (backup primero)
# Recarga en navegador (Ctrl+Shift+Delete)
```

---

## 📚 Recursos Adicionales

- [MDN Web Docs](https://developer.mozilla.org/en-US/docs/Web/)
- [CSS Tricks](https://css-tricks.com/)
- [JavaScript.info](https://javascript.info/)

---

## ✅ Checklist de Instalación

- [ ] Descargué todos los archivos
- [ ] Mantuve la estructura de carpetas
- [ ] Abrí index.html en navegador
- [ ] El juego carga correctamente
- [ ] Puedo seleccionar dificultad
- [ ] Puedo jugar sin errores
- [ ] CSS se ve correctamente
- [ ] Animaciones funcionan
- [ ] Modo oscuro (Ctrl+D) funciona
- [ ] Cliente molesto aparece

---

## 🎉 ¡Listo!

La aplicación está instalada y lista para usar.

Para inicio rápido: Ve a [QUICKSTART.md](QUICKSTART.md)
Para desarrollo: Ve a [TECHNICAL.md](TECHNICAL.md)

---

**Versión**: 1.0.0
**Última actualización**: Marzo 2026
**Soporte**: Fully functional, no support needed for basic usage

