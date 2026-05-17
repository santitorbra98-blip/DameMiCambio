# 💰 Dame Mi Cambio - Juego de Bingo Interactivo

Una aplicación web completa que simula un juego de bingo centrado en el cálculo de cambios de dinero. ¡Pon a prueba tus habilidades matemáticas de forma divertida!

## 🎮 Características Principales

### 🧩 Mecánica del Juego

- **Mesa Redonda**: 5 jugadores visibles en una mesa redonda realista
- **Cartones de Bingo**: Cada jugador tiene entre 1 y 10 cartones con precios variables
- **Dinero Dinámico**: Combinaciones aleatorias de monedas (0.5€, 1€, 2€) y billetes (5€, 10€, 20€, 50€, 100€)
- **Sistema de Cambio**: Determina correctamente el cambio a devolver

### ⏱️ Sistema de Dificultad

- **Fácil**: Sin límite de tiempo para calcular el cambio
- **Difícil**: 1 minuto por ronda para mayor desafío

### 😡 Cliente Molesto (Feature Especial)

Cada 5 rondas, el cliente puede estar molesto y exigir información adicional:
- ¿Cuánto dinero tenía inicialmente?
- ¿Cuánto pagó?
- ¿Cuánto cambio recibió?

### 📊 Sistema de Puntuación

- Número de rondas jugadas
- Respuestas correctas
- Porcentaje de acierto
- Tiempo total empleado
- Mensajes motivacionales personalizados

## 🚀 Cómo Usar

### Requisitos
- Navegador web moderno (Chrome, Firefox, Safari, Edge)
- JavaScript habilitado

### Instalación

1. Descarga o clona los archivos del proyecto
2. Abre el archivo `index.html` en tu navegador
3. ¡Haz clic en "Comenzar Partida" para empezar!

### Flujo del Juego

1. **Pantalla Inicial**: Selecciona la dificultad (Fácil o Difícil)
2. **Pantalla del Juego**: 
   - Verás una mesa con 5 jugadores
   - Para cada jugador, calcula el cambio correcto
   - Ingresa el monto en el input y presiona "Enviar Respuesta"
3. **Cliente Molesto**: Si aparece, responde las preguntas adicionales
4. **Resultado Final**: Ve tus estadísticas y tu porcentaje de acierto

## 🎨 Interfaz y Diseño

### Características Visuales

- **Diseño Moderno**: Colores vibrantes y animaciones suaves
- **Mesa Realista**: Visualización de mesa de madera redonda con jugadores
- **Dinero Visual**: Representación clara de monedas y billetes
- **Animaciones**: Transiciones suaves y feedback visual en cada acción
- **Responsive**: Adaptado para diferentes tamaños de pantalla

### Atajo de Teclado

- `Ctrl + D`: Activar/desactivar modo oscuro

## 📁 Estructura del Proyecto

```
DameMiCambio/
├── index.html           # Estructura HTML principal
├── css/
│   └── styles.css       # Estilos y animaciones
├── js/
│   ├── main.js          # Punto de entrada
│   ├── utils.js         # Funciones de cálculo y utilidad
│   ├── game.js          # Lógica principal del juego
│   ├── ui.js            # Renderizado de interfaz
│   └── README.md        # Este archivo
└── README.md
```

## 🧠 Lógica Implementada

### utils.js
- Generación aleatoria de dinero y jugadores
- Cálculos de cambio
- Validación de respuestas
- Funciones de formato y conversión

### game.js
- Clase `BingoGame` para manejar el estado del juego
- Lógica de rondas y cambio de jugadores
- Temporizador para modo difícil
- Sistema de puntuación

### ui.js
- Clase `GameUI` para renderizado visual
- Gestión de pantallas (inicio, juego, game over)
- Actualización de elementos en tiempo real
- Manejo de eventos del usuario

## 💡 Cómo Funciona el Cambio

1. **Precio a Pagar**: Se muestra el costo de los cartones del jugador
2. **Dinero Pagado**: El cantidad exacta que el jugador entrega
3. **Cambio Correcto**: La diferencia que debes calcular

**Fórmula**: `Cambio = Dinero Pagado - Precio a Pagar`

## 🎯 Valoración Final

Al terminar la partida, recibirás un mensaje basado en tu porcentaje:

- 🏆 100% - ¡PERFECTO! ¡Eres un maestro del dinero!
- ⭐ 80-99% - ¡Excelente trabajo! Muy buen desempeño.
- 👍 60-79% - ¡Buen trabajo! Sigue practicando.
- 💪 40-59% - ¡Vas mejorando! Necesitas más práctica.
- 📚 0-39% - Necesitas practicar más. ¡Adelante!

## 🌙 Modo Oscuro

La aplicación incluye un modo oscuro que:
- Se activa con `Ctrl + D`
- Se guarda automáticamente en localStorage
- Mejora la comodidad visual en ambientes oscuros

## 🔄 Estado del Juego

El juego mantiene un seguimiento de:
- Ronda actual
- Jugador activo
- Respuestas correctas
- Tiempo empleado
- Temporizador (en modo difícil)

## 📱 Compatibilidad

- ✅ Desktop (Chrome, Firefox, Safari, Edge)
- ✅ Tablet
- ✅ Mobile (con ajustes responsivos)

## 🛠️ Tecnologías Utilizadas

- **HTML5**: Estructura semántica
- **CSS3**: Grid, Flexbox, Gradientes, Animaciones
- **JavaScript (Vanilla)**: Sin dependencias externas
- **LocalStorage**: Para persistencia de preferencias

## 🐛 Conocidos Limitaciones

- El juego requiere JavaScript habilitado
- Los datos de progreso se pierden al recargar (sin persistencia entre sesiones)

## 📝 Notas de Desarrollo

### Generación Aleatoria
- Dinero suficiente garantizado para cada transacción
- Precios variados cada 5 rondas
- Cliente molesto con probabilidad controlada

### Validación
- Tolerancia de ±0.01€ para evitar errores de redondeo
- Formatos flexibles (acepta . o , como separador decimal)

### Performance
- Actualización de UI cada 100ms
- Optimización de animaciones CSS
- Limpieza de timers en transiciones

## 🚀 Posibles Mejoras Futuras

- [ ] Sistema de sonidos (acierto/error)
- [ ] Guardado de puntuaciones
- [ ] Ranking global
- [ ] Más niveles de dificultad
- [ ] Temáticas visuales adicionales
- [ ] Multiplayer online
- [ ] Estadísticas persistentes

## 📄 Licencia

Este proyecto es de código abierto. Siéntete libre de modificarlo y mejorarlo.

## 👨‍💻 Autor

Creado como un juego educativo para practicar cálculo mental y manejo de dinero.

---

**¿Preguntas o sugerencias?** ¡La aplicación está lista para jugar! Abre `index.html` en tu navegador y disfruta. 💰🎮

