# 📚 Documentación Técnica - Dame Mi Cambio

## Guía Completa para Desarrolladores

### Índice
1. [Arquitectura](#arquitectura)
2. [Módulos](#módulos)
3. [Funciones Principales](#funciones-principales)
4. [Flujo del Juego](#flujo-del-juego)
5. [Ejemplos de Uso](#ejemplos-de-uso)
6. [Extensiones Futuras](#extensiones-futuras)

---

## Arquitectura

### Patrón de Diseño

La aplicación sigue un patrón **Model-View-Controller (MVC)** simplificado:

```
┌─────────────────────────────────────┐
│         interface (HTML/CSS)        │
│         ↕ Eventos del Usuario       │
├─────────────────────────────────────┤
│    UI.JS (Vista - Renderizado)      │
│    ↓                                 │
│    GAME.JS (Controlador - Lógica)   │
│    ↓                                 │
│    UTILS.JS (Modelo - Datos)        │
└─────────────────────────────────────┘
```

### Flujo de Datos

```
Usuario Input → UI.JS → GAME.JS → UTILS.JS → Validación → UI Update
```

---

## Módulos

### 1. **utils.js** - Capa de Datos

Contiene toda la lógica de negocio y cálculo.

#### Constantes
```javascript
COINS = [0.5, 1, 2]           // Monedas disponibles
BILLS = [5, 10, 20, 50, 100]  // Billetes disponibles
TICKET_PRICES = [1.5, 2, 3]   // Precios de cartones
```

#### Funciones Principales

**Generación de Dinero:**
- `generateRandomMoney()` - Dinero aleatorio
- `generateMoneyWithMinimum(amount)` - Dinero con cantidad mínima

**Generación de Jugadores:**
- `generatePlayer()` - Crea un jugador completo
- `generatePlayerName()` - Nombre aleatorio

**Transacciones:**
- `generateTransaction(player)` - Crea una transacción
- `validateChange(userInput, correctChange)` - Valida cambio
- `validateAngryCustomer(answers, transaction)` - Valida cliente molesto

**Utilidades:**
- `parseMoneyInput(input)` - Convierte entrada a número
- `formatMoney(value)` - Formatea para mostrar
- `calculatePlayerPosition(index)` - Posición en mesa redonda

---

### 2. **game.js** - Capa de Control

Clase `BingoGame` que gestiona toda la lógica del juego.

#### Constructor
```javascript
new BingoGame()
```

#### Métodos Principales

```javascript
// Inicialización
initializeGame(difficulty)      // Iniciar nueva partida
generatePlayers()               // Crear 5 jugadores

// Lógica de Rondas
loadNewRound()                  // Cargar siguiente ronda
startRoundTimer()               // Temporizador (modo difícil)
timeoutRound()                  // Terminar por timeout

// Validación
validateUserChange(userChange)  // Valida cambio del usuario
validateAngryCustomer(answers)  // Valida cliente molesto

// Progresión
skipToNextPlayer()              // Siguiente jugador
answerCorrectlyAndContinue()    // Avanzar tras respuesta correcta
endGame()                       // Finalizar partida
getGameState()                  // Obtener estado actual
getTotalGameTime()              // Tiempo total empleado
```

#### Propiedades
```javascript
gameState          // 'menu', 'playing', 'gameOver'
difficulty         // 'easy', 'hard'
players[]          // Array de 5 jugadores
currentPlayerIndex // Índice del jugador activo (0-4)
currentRound       // Ronda actual
correctAnswers     // Respuestas acertadas
hasAngryCustomer   // Si hay cliente molesto
isAnswered         // Si ya respondió esta ronda
```

---

### 3. **ui.js** - Capa de Vista

Clase `GameUI` que maneja toda la interfaz visual.

#### Constructor
```javascript
new GameUI()
```

#### Métodos Principales

```javascript
// Inicialización
init()                          // Configurar la UI
setupEventListeners()           // Listeners de eventos

// Pantallas
showStartScreen()               // Mostrar menú inicial
showGameScreen()                // Mostrar juego
showGameOverScreen()            // Mostrar resultados

// Renderizado
renderGame()                    // Renderizar estado actual
renderPlayers(players, activeIndex)  // Dibujar jugadores
renderTransaction(transaction)  // Mostrar dinero

// Interacción
submitAnswer()                  // Procesar respuesta
skipQuestion()                  // Saltar pregunta
quitGame()                      // Abandonar
backToMenu()                    // Volver al menú

// UI Elements
showAngryCustomer()             // Mostrar cliente molesto
hideAngryCustomer()             // Ocultar cliente molesto
showValidationMessage()         // Mensaje éxito/error
hideValidationMessage()         // Ocultar mensaje
clearInputs()                   // Limpiar campos
disableInputs()                 // Deshabilitar inputs
enableInputs()                  // Habilitar inputs

// Modo Oscuro
toggleDarkMode()                // Activar/desactivar
loadDarkModePreference()        // Cargar del localStorage

// Estadísticas
displayGameOverStats(results)   // Mostrar resultados finales
updateGameUI()                  // Actualización continua
```

---

## Funciones Principales

### Cálculo de Cambio

```javascript
// Entrada
priceToPayExact = 15.50€
moneyPaid = 20.00€

// Cálculo
correctChange = moneyPaid - priceToPayExact
correctChange = 20.00 - 15.50 = 4.50€

// Validación
validateChange('4.50', 4.50) → true
validateChange('4.51', 4.50) → false (error > 0.01€)
validateChange('4.49', 4.50) → false (error > 0.01€)
```

### Generación de Mesa Redonda

```javascript
// Posiciones de 5 jugadores en círculo
calculatePlayerPosition(0) → angle: -90°,  x: 50%, y: 15%
calculatePlayerPosition(1) → angle: 18°,   x: 85%, y: 30%
calculatePlayerPosition(2) → angle: 126°,  x: 85%, y: 70%
calculatePlayerPosition(3) → angle: 234°,  x: 15%, y: 70%
calculatePlayerPosition(4) → angle: 342°,  x: 15%, y: 30%
```

### Validación de Cliente Molesto

Todas las respuestas deben ser exactas:

```javascript
// Transaction
playerInitialMoney: 50.00€
moneyPaid: 20.00€
correctChange: 30.00€

// User Answers
initialMoneyInput: "50.00"
moneyPaidInput: "20.00"
changeReceivedInput: "30.00"

// Validación
validateAngryCustomer(answers, transaction) → true
```

---

## Flujo del Juego

### 1. Inicialización
```
Usuario selecciona dificultad
    ↓
startNewGame(difficulty)
    ↓
BingoGame.initializeGame()
    ↓
Generar 5 jugadores
    ↓
Cargar primera ronda
    ↓
Mostrar pantalla del juego
```

### 2. Ronda Normal
```
loadNewRound()
    ↓
Generar transacción
    ↓
¿Cliente Molesto? → 70% sí
    ↓
Mostrar UI
    ↓
Usuario introduce cambio/respuestas
    ↓
validateChange() / validateAngryCustomer()
    ↓
Mostrar resultado
    ↓
Si correcto: correctAnswers++
    ↓
Siguiente jugador
```

### 3. Cambio de Ronda (Cada 5 rondas)
```
(currentRound - 1) % 5 === 0
    ↓
updateTicketPrices()
    ↓
Generar nuevos precios aleatorios
    ↓
Continuar con el juego
```

### 4. Modo Difícil - Temporizador
```
startRoundTimer()
    ↓
Contar 60 segundos
    ↓
Actualizar UI cada segundo
    ↓
Si llega a 0: timeoutRound()
    ↓
Avanzar sin respuesta correcta
```

---

## Ejemplos de Uso

### Crear y Jugar una Partida

```javascript
// 1. Iniciar el juego
startNewGame('hard'); // 'easy' o 'hard'

// 2. Obtener el juego
const game = getGame();

// 3. Ver estado actual
const state = game.getGameState();
console.log(state.currentPlayer);    // Jugador actual
console.log(state.transaction);      // Dinero de la ronda
console.log(state.currentRound);     // Número de ronda

// 4. Procesar respuesta del usuario
const result = game.validateUserChange('4.50');
console.log(result.correct);  // true o false
console.log(result.message);  // Mensaje para mostrar
```

### Interactuar con la UI

```javascript
// 1. Inicializar
const ui = new GameUI();
ui.init();

// 2. Iniciar juego
ui.startGame();

// 3. Mostrar mensaje de validación
ui.showValidationMessage('¡Correcto!', true);

// 4. Mostrar cliente molesto
ui.showAngryCustomer();

// 5. Finalizar
ui.quitGame();
```

### Crear un Jugador Personalizado

```javascript
const player = {
    id: Math.random(),
    name: 'Juan',
    numberOfTickets: 5,
    currentTicketPrice: 2.00,
    money: {
        coins: { 0.5: 2, 1: 1, 2: 3 },
        bills: { 5: 1, 10: 2 },
        total: 27.00
    }
};

// Generar una transacción para este jugador
const transaction = generateTransaction(player);
console.log(transaction);
// {
//   priceToPayExact: 10.00,
//   moneyPaid: 15.00,
//   correctChange: 5.00,
//   playerInitialMoney: 27.00
// }
```

---

## Extensiones Futuras

### 1. Sistema de Sonidos

```javascript
// En utils.js
const SOUND_CORRECT = new Audio('sounds/correct.mp3');
const SOUND_ERROR = new Audio('sounds/error.mp3');

// En ui.js
if (result.correct) {
    SOUND_CORRECT.play();
}
```

### 2. Persistencia de Datos

```javascript
// En game.js
saveGameProgress() {
    const data = {
        round: this.currentRound,
        correct: this.correctAnswers,
        time: this.getTotalGameTime()
    };
    localStorage.setItem('gameProgress', JSON.stringify(data));
}
```

### 3. Sistema de Ranking

```javascript
// En utils.js
function saveScore(score) {
    const scores = JSON.parse(localStorage.getItem('scores')) || [];
    scores.push({
        percentage: score.percentage,
        rounds: score.rounds,
        time: score.totalTime,
        date: new Date()
    });
    scores.sort((a, b) => b.percentage - a.percentage);
    localStorage.setItem('scores', JSON.stringify(scores.slice(0, 10)));
}
```

### 4. Animaciones Mejoradas

```css
/* En styles.css */
@keyframes correctFlash {
    0% { background-color: white; }
    50% { background-color: #2ecc71; }
    100% { background-color: white; }
}

.validation-message.success {
    animation: correctFlash 0.6s ease;
}
```

### 5. Múltiples Mesas

```javascript
// Jugar en varias mesas simultáneamente
const tables = [
    new BingoGame(),
    new BingoGame(),
    new BingoGame()
];
```

---

## Testing

### Pruebas Unitarias Recomendadas

```javascript
// Probar generación de dinero
test('generateRandomMoney debe crear dinero válido', () => {
    const money = generateRandomMoney();
    expect(money.total).toBeGreaterThan(0);
    expect(money.total).toBeLessThanOrEqual(500);
});

// Probar cálculo de cambio
test('validateChange debe aceptar cambio correcto', () => {
    expect(validateChange('4.50', 4.50)).toBe(true);
});

// Probar posiciones
test('calculatePlayerPosition debe retornar CSS válido', () => {
    const pos = calculatePlayerPosition(0);
    expect(pos.left).toBeDefined();
    expect(pos.top).toBeDefined();
});
```

---

## Performance

### Optimizaciones Implementadas

1. **Actualización de UI**: Cada 100ms (no en cada cambio)
2. **Animaciones CSS**: No JavaScript
3. **Limpieza de Timers**: Se limpian al cambiar de pantalla
4. **Lazy Loading**: Jugadores se renderizan una sola vez

### Métricas Esperadas

- **First Contentful Paint**: < 500ms
- **Time to Interactive**: < 1s
- **Memory Usage**: < 10MB
- **FPS**: 60 (con animaciones)

---

## Solución de Problemas

### Problema: Los inputs no se limpian
**Solución**: Verificar que `clearInputs()` se llama en `loadNewRound()`

### Problema: El temporizador no se detiene
**Solución**: Asegurar que `clearInterval(this.roundTimer)` se llama al cambiar de ronda

### Problema: Las posiciones de jugadores son incorrectas
**Solución**: Verificar que `calculatePlayerPosition()` usa radianes correctamente

---

## Contribuir

Para contribuir al proyecto:

1. Forkea el repositorio
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

---

**Última actualización**: Marzo 2026
**Versión**: 1.0.0
**Estado**: Producción

