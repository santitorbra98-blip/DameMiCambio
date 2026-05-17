/**
 * UTILS.JS
 * Módulo con funciones de cálculo y utilidades
 */

// ==========================================
// Constantes
// ==========================================

const COINS = [0.5, 1, 2]; // Monedas disponibles
const BILLS = [5, 10, 20, 50, 100]; // Billetes disponibles
const TICKET_PRICES = [1.5, 2, 3]; // Precios de cartones
const DEFAULT_PLAYER_PHOTOS = [
    'assets/avatars/avatar-1.svg',
    'assets/avatars/avatar-2.svg',
    'assets/avatars/avatar-3.svg',
    'assets/avatars/avatar-4.svg',
    'assets/avatars/avatar-5.svg',
    'assets/avatars/avatar-6.svg',
    'assets/avatars/avatar-7.svg',
    'assets/avatars/avatar-8.svg'
];

let playerPhotoEntries = DEFAULT_PLAYER_PHOTOS.map(path => ({
    path,
    title: formatPhotoTitle(path)
}));

// ==========================================
// Generación de Dinero Aleatorio
// ==========================================

/**
 * Genera una combinación aleatoria de dinero (monedas y billetes)
 * @returns {Object} Dinero generado
 */
function generateRandomMoney() {
    const money = {
        coins: {},
        bills: {},
        total: 0
    };

    // Agregar monedas
    COINS.forEach(coin => {
        const amount = Math.floor(Math.random() * 5); // 0-4 de cada moneda
        if (amount > 0) {
            money.coins[coin] = amount;
            money.total += coin * amount;
        }
    });

    // Agregar billetes
    BILLS.forEach(bill => {
        const amount = Math.floor(Math.random() * 3); // 0-2 de cada billete
        if (amount > 0) {
            money.bills[bill] = amount;
            money.total += bill * amount;
        }
    });

    // Si no tiene dinero suficiente, completar con valores base
    if (money.total < 15) {
        const missing = 15 - money.total;
        const tenUnits = Math.floor(missing / 10);
        if (tenUnits > 0) {
            money.bills[10] = (money.bills[10] || 0) + tenUnits;
            money.total += tenUnits * 10;
        }

        if (money.total < 15) {
            money.bills[5] = (money.bills[5] || 0) + 1;
            money.total += 5;
        }
    }

    return money;
}

/**
 * Genera dinero suficiente para pagar un monto específico
 * @param {number} minimumAmount - Cantidad mínima que debe tener
 * @returns {Object} Dinero generado
 */
function generateMoneyWithMinimum(minimumAmount) {
    let money = generateRandomMoney();

    while (money.total < minimumAmount) {
        money = generateRandomMoney();
    }

    return money;
}

// ==========================================
// Generación de Jugadores
// ==========================================

/**
 * Genera un jugador con dinero y cartones
 * @param {number|null} globalTicketPrice
 * @param {number} maxTicketsPerPlayer
 * @returns {Object} Objeto jugador
 */
function generatePlayer(globalTicketPrice = null, maxTicketsPerPlayer = 10) {
    const ticketPrice = globalTicketPrice ?? getRandomElement(TICKET_PRICES);
    const safeMaxTickets = Math.max(1, Math.floor(Number(maxTicketsPerPlayer) || 10));
    const numberOfTickets = Math.floor(Math.random() * safeMaxTickets) + 1;
    const minimumMoney = Math.max(ticketPrice * numberOfTickets * 1.5, 15); // Mínimo 15€ inicial
    const photoEntry = getRandomPlayerPhotoEntry();

    return {
        id: Math.random(),
        name: photoEntry.title,
        photo: photoEntry.path,
        numberOfTickets: numberOfTickets,
        currentTicketPrice: ticketPrice,
        money: generateMoneyWithMinimum(minimumMoney)
    };
}

/**
 * Genera un nombre de jugador aleatorio
 * @returns {string}
 */
function generatePlayerName() {
    const names = [
        'Juan', 'María', 'Carlos', 'Ana', 'Pedro',
        'Rosa', 'Luis', 'Carmen', 'Diego', 'Elena'
    ];
    return getRandomElement(names);
}

/**
 * Carga fotos disponibles desde la carpeta de avatares
 * @returns {Promise<Array>}
 */
async function loadPlayerPhotoEntries() {
    try {
        const configuredEntries = Array.isArray(window.PLAYER_PHOTO_MAP)
            ? window.PLAYER_PHOTO_MAP
            : [];

        const validEntries = configuredEntries
            .filter(entry => entry && typeof entry.path === 'string' && isSupportedImageFile(entry.path))
            .map(entry => ({
                path: entry.path,
                title: String(entry.title || formatPhotoTitle(entry.path)).replace(/\.[^.]+$/, '').trim() || formatPhotoTitle(entry.path)
            }));

        const customEntries = validEntries.filter(entry => !isDefaultAvatarPath(entry.path));
        const finalEntries = customEntries.length > 0 ? customEntries : validEntries;

        if (finalEntries.length > 0) {
            playerPhotoEntries = finalEntries;
        }
    } catch (error) {
        playerPhotoEntries = DEFAULT_PLAYER_PHOTOS.map(path => ({
            path,
            title: formatPhotoTitle(path)
        }));
    }

    return playerPhotoEntries;
}

function getRandomPlayerPhotoEntry() {
    if (!playerPhotoEntries.length) {
        return {
            path: DEFAULT_PLAYER_PHOTOS[0],
            title: generatePlayerName()
        };
    }

    return getRandomElement(playerPhotoEntries);
}

function isSupportedImageFile(filePath) {
    return /\.(png|jpe?g|gif|svg)$/i.test(filePath);
}

function formatPhotoTitle(filePath) {
    const fileName = decodeURIComponent(String(filePath).split('/').pop() || 'Jugador');
    return fileName.replace(/\.[^.]+$/, '').trim() || 'Jugador';
}

function isDefaultAvatarPath(filePath) {
    return /\/avatar-\d+\.svg$/i.test(filePath);
}

// ==========================================
// Generación de Transacciones
// ==========================================

/**
 * Genera una transacción basada en un jugador
 * @param {Object} player - Jugador
 * @returns {Object} Transacción generada
 */
function generateTransaction(player) {
    const priceToPayExact = player.currentTicketPrice * player.numberOfTickets;
    const playerMoney = player.money.total;

    return {
        priceToPayExact: roundToTwoDecimals(priceToPayExact),
        moneyPaid: 0,
        correctChange: 0,
        playerInitialMoney: roundToTwoDecimals(playerMoney)
    };
}

// ==========================================
// Validación de Cambio
// ==========================================

/**
 * Valida si el cambio introducido es correcto
 * @param {string|number} userInput - Cambio introducido por el usuario
 * @param {number} correctChange - Cambio correcto
 * @returns {boolean}
 */
function validateChange(userInput, correctChange) {
    const userValue = parseMoneyInput(userInput);
    const tolerance = 0.01; // Tolerancia de 1 centavo

    return Math.abs(userValue - correctChange) < tolerance;
}

/**
 * Valida información del cliente molesto
 * @param {Object} userAnswers - Respuestas del usuario
 * @param {Object} transaction - Datos de la transacción
 * @returns {boolean}
 */
function validateAngryCustomer(userAnswers, transaction) {
    const tolerance = 0.01;

    const expectedInitialMoney = roundToTwoDecimals(transaction.playerInitialMoney);
    const expectedAvailableMoney = roundToTwoDecimals(transaction.playerInitialMoney - transaction.moneyPaid);
    const initialMoneyValue = parseMoneyInput(userAnswers.initialMoney);

    const initialMoneyCorrect =
        Math.abs(initialMoneyValue - expectedInitialMoney) < tolerance ||
        Math.abs(initialMoneyValue - expectedAvailableMoney) < tolerance;

    const moneyPaidCorrect = 
        Math.abs(parseMoneyInput(userAnswers.moneyPaid) - transaction.moneyPaid) < tolerance;

    const changeReceivedCorrect = 
        Math.abs(parseMoneyInput(userAnswers.changeReceived) - transaction.correctChange) < tolerance;

    return initialMoneyCorrect && moneyPaidCorrect && changeReceivedCorrect;
}

// ==========================================
// Funciones de Utilidad
// ==========================================

/**
 * Convierte entrada de dinero a número
 * @param {string|number} input - Entrada del usuario (puede usar . o ,)
 * @returns {number}
 */
function parseMoneyInput(input) {
    if (typeof input === 'number') return roundToTwoDecimals(input);
    
    const cleaned = String(input).trim().replace(',', '.');
    const value = parseFloat(cleaned);
    
    return isNaN(value) ? 0 : roundToTwoDecimals(value);
}

/**
 * Redondea a dos decimales
 * @param {number} value
 * @returns {number}
 */
function roundToTwoDecimals(value) {
    return Math.round(value * 100) / 100;
}

/**
 * Formatea dinero para mostrar
 * @param {number} value - Valor a formatear
 * @returns {string}
 */
function formatMoney(value) {
    return roundToTwoDecimals(value).toLocaleString('es-ES', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    });
}

/**
 * Obtiene un elemento aleatorio de un array
 * @param {Array} array
 * @returns {*}
 */
function getRandomElement(array) {
    return array[Math.floor(Math.random() * array.length)];
}

/**
 * Calcula el porcentaje
 * @param {number} part
 * @param {number} total
 * @returns {number}
 */
function calculatePercentage(part, total) {
    if (total === 0) return 0;
    return Math.round((part / total) * 100);
}

/**
 * Formatea tiempo en segundos a formato mm:ss
 * @param {number} seconds
 * @returns {string}
 */
function formatTime(seconds) {
    const minutes = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${minutes}:${secs.toString().padStart(2, '0')}`;
}

/**
 * Obtiene un mensaje motivacional basado en el porcentaje de aciertos
 * @param {number} percentage
 * @returns {string}
 */
function getScoreMessage(percentage) {
    if (percentage === 100) {
        return '🏆 ¡PERFECTO! ¡Eres un maestro del dinero!';
    } else if (percentage >= 80) {
        return '⭐ ¡Excelente trabajo! Muy buen desempeño.';
    } else if (percentage >= 60) {
        return '👍 ¡Buen trabajo! Sigue practicando.';
    } else if (percentage >= 40) {
        return '💪 ¡Vas mejorando! Necesitas más práctica.';
    } else {
        return '📚 Necesitas practicar más. ¡Adelante!';
    }
}

/**
 * Actualiza el precio de los cartones cada 5 rondas
 * @param {Array} players
 * @returns {Array}
 */
function updateTicketPrices(players, globalTicketPrice = null) {
    const ticketPrice = globalTicketPrice ?? getRandomElement(TICKET_PRICES);
    return players.map(player => ({
        ...player,
        currentTicketPrice: ticketPrice
    }));
}

// ==========================================
// Exportar funciones (para uso global)
// ==========================================

// Si se usa con módulos ES6, comentar esto y descomementar exports
// export { ... }

// Las funciones están disponibles globalmente para el HTML
