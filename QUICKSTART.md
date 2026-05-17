# 🚀 Guía de Inicio Rápido

## Dame Mi Cambio - Juego de Bingo Interactivo

¡Bienvenido a **Dame Mi Cambio**, una aplicación web completa diseñada para que practiques cálculo de cambios de dinero de forma divertida!

---

## ⚡ Inicio en 3 Pasos

### Paso 1: Abre el Archivo
Simplemente abre `index.html` en tu navegador web favorito.
```
DameMiCambio/index.html
```

### Paso 2: Selecciona Dificultad
- **🟢 Fácil**: Sin presión de tiempo
- **🔴 Difícil**: 1 minuto por ronda
  
Haz clic en "Comenzar Partida"

### Paso 3: ¡A Jugar!
Calcula el cambio correcto e ingresa tu respuesta.

---

## 🎮 Cómo Se Juega

### La Mesa
Verás 5 jugadores en una mesa redonda. El jugador activo (con borde azul) necesita cambio.

### La Transacción
Se te mostrará:
- **Dinero disponible**: Lo que el jugador tiene
- **Precio a pagar**: Costo de los cartones
- **Dinero pagado**: Lo que el cliente entrega

### Tu Tarea
**Calcula: `Cambio = Dinero Pagado - Precio a Pagar`**

Ejemplo:
```
Dinero pagado: 20.00€
Precio a pagar: 15.50€
━━━━━━━━━━━━━━
Cambio correcto: 4.50€
```

### Validación
- ✅ **Verde**: ¡Correcto!
- ❌ **Rojo**: Intenta de nuevo (puedes reintentar sin penalización)
- 😡 **Cliente Molesto**: Cada 5 rondas, contesta 3 preguntas adicionales

---

## ⏱️ Modos de Juego

### Modo Fácil
- **Tiempo**: Sin límite
- **Ideal para**: Aprender y practicar sin estrés
- **Velocidad**: A tu ritmo

### Modo Difícil
- **Tiempo**: 60 segundos por ronda
- **Ideal para**: Mejorar velocidad y precisión
- **Desafío**: ¡Resuelve antes de que termine el tiempo!

---

## 😡 Cliente Molesto

Cada 5 rondas, al menos una vez, el cliente puede estar molesto y preguntará:

1. **¿Cuánto dinero tenía inicialmente?**
   Ejemplo: `50.00`

2. **¿Cuánto pagó?**
   Ejemplo: `20.00`

3. **¿Cuánto cambio recibió?**
   Ejemplo: `30.00`

Debes responder correctamente las 3 preguntas para avanzar.

---

## 📊 Sistema de Puntuación

Al finalizar, recibirás:

| Porcentaje | Mensaje | Emoji |
|-----------|---------|-------|
| 100% | ¡PERFECTO! ¡Eres un maestro del dinero! | 🏆 |
| 80-99% | ¡Excelente trabajo! Muy buen desempeño. | ⭐ |
| 60-79% | ¡Buen trabajo! Sigue practicando. | 👍 |
| 40-59% | ¡Vas mejorando! Necesitas más práctica. | 💪 |
| 0-39% | Necesitas practicar más. ¡Adelante! | 📚 |

---

## 🌙 Tema Oscuro

Presiona `Ctrl + D` para activar/desactivar el modo oscuro.

Esta preferencia se guarda automáticamente.

---

## 🎯 Consejos para Jugar

### General
1. **Practica con el modo Fácil** primero para acostumbrarte
2. **Lee con atención** cada número
3. **Usa papel si lo necesitas** en modo Fácil
4. **Memoriza combinaciones comunes** de dinero

### Modo Difícil
1. ⚡ **Velocidad**: Practica cálculo mental rápido
2. 🎯 **Precisión**: Mantén focus en los números
3. 📱 **Usa formato decimal**: `4.50` no `4,50`
4. ⏱️ **Gestiona el tiempo**: Tienes 60 segundos

### Cliente Molesto
1. 🧠 **Recuerda los números**: Aparecerán en la pantalla
2. ✍️ **Escribe con cuidado**: Deben ser exactos
3. 💰 **Valida mentalmente**: El cambio siempre debe ser positivo
4. 🔄 **Reintenta si fallas**: No penaliza

---

## 🎨 Funcionalidades Especiales

### Dinero Realista
La aplicación simula dinero real con:
- **Monedas**: 0.50€, 1€, 2€
- **Billetes**: 5€, 10€, 20€, 50€, 100€

### Cambios Dinámicos
Cada 5 rondas:
- Los precios de cartones cambian aleatoriamente
- New valores entre 1.50€, 2€ y 3€
- Aumenta la dificultad gradualmente

### Interfaz Responsiva
- 💻 Funciona en desktop
- 📱 Se adapta a tablets
- 📲 Compatible con móviles

---

## 🔧 Características Técnicas

### Tecnología
- **HTML5**: Estructura semántica
- **CSS3**: Diseño moderno y animaciones
- **JavaScript Puro**: Sin dependencias

### Características
- ✅ Generación aleatoria de datos
- ✅ Validación con tolerancia de ±0.01€
- ✅ Temporizador configurable
- ✅ Persistencia de preferencias (localStorage)
- ✅ Interfaz completamente responsiva
- ✅ Animaciones suaves

---

## 📁 Estructura de Archivos

```
DameMiCambio/
├── index.html              # Estructura principal
├── README.md              # Documentación completa
├── QUICKSTART.md          # Este archivo
├── TECHNICAL.md           # Documentación técnica
├── css/
│   └── styles.css         # Estilos y animaciones
└── js/
    ├── main.js            # Inicialización
    ├── utils.js           # Funciones de utilidad
    ├── game.js            # Lógica del juego
    ├── ui.js              # Interfaz visual
    └── extras.js          # Características opcionales
```

---

## ⚙️ Configuración del Navegador

La aplicación funciona en cualquier navegador moderno:

- ✅ Chrome 60+
- ✅ Firefox 55+
- ✅ Safari 11+
- ✅ Edge 79+
- ✅ Opera 47+

### Requisitos Mínimos
- JavaScript habilitado
- Soporte para CSS Grid y Flexbox
- localStorage disponible (para guardar preferencias)

---

## 🙋 Preguntas Frecuentes

### ¿Cómo introduzco números con decimales?
Puedes usar punto (`.`) o coma (`,`):
- `4.50` ✅
- `4,50` ✅

### ¿Me penaliza si fallo?
**No** en modo Fácil. Puedes reintentar ilimitadamente.

En modo Difícil, debes responder antes de que termine el tiempo.

### ¿Se guardan mis puntuaciones?
Actualmente **no**. Para agregar esta funcionalidad, ve [TECHNICAL.md](TECHNICAL.md#sistema-de-estadísticas-persistentes).

### ¿Los clientes molesto siempre salen?
**No**. Cada 5 rondas existe una probabilidad del 70% de que aparezca uno.

### ¿Puedo reproducir sonidos?
La aplicación JavaScript está lista en [extras.js](js/extras.js). Descomenta la sección de sonidos.

### ¿Qué pasa si agoto el tiempo?
En modo Difícil, se avanza a la siguiente pregunta automáticamente sin contar como acierto.

---

## 🚀 Próximas Mejoras Planeadas

- [ ] 🔊 Sistema de sonidos
- [ ] 📊 Historial de puntuaciones
- [ ] 🏆 Tabla de líderes
- [ ] 🎵 Música de fondo
- [ ] 🎨 Temas visuales adicionales
- [ ] 🌐 Multiplayer online
- [ ] 📱 App móvil nativa

---

## 💡 Para Desarrolladores

¿Quieres extender la aplicación? Mira [TECHNICAL.md](TECHNICAL.md) para:

- Agregar sonidos
- Sistema de logros
- Estadísticas persistentes
- Modo entrenamiento
- Y mucho más...

Los archivos están bien comentados y son fáciles de modificar.

---

## 📧 Feedback

¿Encontraste un problema? ¿Tienes una sugerencia?

**Steps para contribuir:**
1. Identifica el problema
2. Revisa el código en cuestión
3. Sugiere una solución
4. ¿Quieres programar? ¡Adelante!

---

## 📄 Licencia

Este proyecto es de código abierto. Úsalo libremente para aprender y enseñar.

---

## 🎉 ¡Diviértete!

**Dame Mi Cambio** está diseñado para que aprender sea divertido.

Pruébalo, comparte tu puntuación, ¡y demuestra que eres un maestro del dinero! 💰

---

### Comandos Útiles

| Acción | Tecla |
|--------|-------|
| Confirmar respuesta | `Enter` |
| Activar/Desactivar modo oscuro | `Ctrl + D` |
| Abandonar juego | Click en "Abandonar" |
| Volver al menú | Click en "Nueva Partida" |

---

**Versión**: 1.0.0
**Última actualización**: Marzo 2026
**Estado**: Listo para jugar 🎮

¡Que disfrutes el juego!

