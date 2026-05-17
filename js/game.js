/**
 * GAME.JS
 * Módulo con la lógica principal del juego
 */

class BingoGame {
    constructor() {
        // Estado del juego
        this.gameState = 'menu'; // menu, playing, gameOver
        this.players = [];
        this.currentPlayerIndex = 0;
        this.currentTransaction = null;
        this.currentRound = 1;
        this.correctAnswers = 0;
        this.hasAngryCustomer = false;
        this.angryCustomerUnlocked = false;
        this.isChangeSolved = false;
        this.isAnswered = false;
        this.globalTicketPrice = getRandomElement(TICKET_PRICES);
        this.selectedMoney = this.createEmptyMoneySelection();
        this.selectionHistory = [];
        this.maxPlayers = 5;
        this.infiniteMode = true;
        this.maxTicketsPerPlayer = 10;
        this.fixedTicketPrice = null;

        this.gameStartTime = 0;

        // Configuración
        this.GAME_DURATION_SECONDS = 180; // 3 minutos
    }

    /**
     * Inicializa una nueva partida
     * @param {Object} options
     */
    initializeGame(options = {}) {
        const durationMinutes = Math.max(1, Number(options.durationMinutes) || 3);
        const configuredTicketPrice = Number(options.ticketPrice);
        const hasFixedTicketPrice = Number.isFinite(configuredTicketPrice) && configuredTicketPrice > 0;
        const configuredMaxTickets = Number(options.maxTicketsPerPlayer);

        this.gameState = 'playing';
        this.maxPlayers = 5;
        this.infiniteMode = true;
        this.GAME_DURATION_SECONDS = durationMinutes * 60;
        this.fixedTicketPrice = hasFixedTicketPrice ? configuredTicketPrice : null;
        this.globalTicketPrice = this.fixedTicketPrice ?? getRandomElement(TICKET_PRICES);
        this.maxTicketsPerPlayer = Number.isFinite(configuredMaxTickets)
            ? Math.max(1, Math.floor(configuredMaxTickets))
            : 10;
        this.players = this.generatePlayers();
        this.currentPlayerIndex = 0;
        this.currentRound = 1;
        this.correctAnswers = 0;
        this.gameStartTime = Date.now();

        this.loadNewRound();
    }

    /**
     * Genera 5 jugadores para la mesa
     * @returns {Array}
     */
    generatePlayers() {
        const players = [];
        for (let i = 0; i < this.maxPlayers; i++) {
            players.push(generatePlayer(this.globalTicketPrice, this.maxTicketsPerPlayer));
        }
        return players;
    }

    /**
     * Carga una nueva ronda
     */
    loadNewRound() {
        // Cada 5 rondas, actualizar precios
        if (!this.fixedTicketPrice && this.currentRound > 1 && (this.currentRound - 1) % 5 === 0) {
            this.globalTicketPrice = getRandomElement(TICKET_PRICES);
            this.players = updateTicketPrices(this.players, this.globalTicketPrice);
        }

        // Generar transacción del jugador actual
        const currentPlayer = this.players[this.currentPlayerIndex];

        // En modo infinito, asegurar que el jugador siempre pueda seguir jugando
        const minimumRequired = roundToTwoDecimals(currentPlayer.currentTicketPrice * currentPlayer.numberOfTickets);
        if (currentPlayer.money.total < minimumRequired) {
            currentPlayer.money = generateMoneyWithMinimum(Math.max(minimumRequired, 15));
        }

        this.currentTransaction = generateTransaction(currentPlayer);
        const expectedTotal = roundToTwoDecimals(currentPlayer.currentTicketPrice * currentPlayer.numberOfTickets);
        this.currentTransaction.priceToPayExact = expectedTotal;
        console.log(
            `🧮 Cálculo turno ${this.currentRound}: ${currentPlayer.numberOfTickets} cartones × ${formatMoney(currentPlayer.currentTicketPrice)}€ = ${formatMoney(expectedTotal)}€`
        );

        // Cliente molesto con probabilidad del 15%
        this.hasAngryCustomer = Math.random() < 0.15;
        this.angryCustomerUnlocked = false;
        this.isChangeSolved = false;

        this.isAnswered = false;
        this.resetMoneySelection();
    }

    /**
     * Procesa la respuesta del usuario para el cambio
     * @param {string} userChange - Cambio introducido
     * @returns {Object} Resultado de la validación
     */
    validateUserChange(userChange) {
        if (this.isAnswered) {
            return { valid: false, message: 'Ya respondiste esta pregunta.' };
        }

        if (this.isChangeSolved) {
            return { valid: false, message: 'El cambio ya fue acertado en esta ronda.' };
        }

        if (!this.currentTransaction) {
            return { valid: false, message: 'Error: No hay transacción cargada.' };
        }

        if (this.currentTransaction.moneyPaid < this.currentTransaction.priceToPayExact) {
            return {
                valid: false,
                message: 'Selecciona monedas/billetes suficientes para cubrir el precio.'
            };
        }

        const isCorrect = validateChange(userChange, this.currentTransaction.correctChange);

        if (isCorrect) {
            this.isChangeSolved = true;

            if (this.hasAngryCustomer) {
                this.angryCustomerUnlocked = true;
                return {
                    valid: true,
                    message: '✓ Cambio correcto. ¡Ahora aparece el cliente molesto!',
                    correct: true,
                    needsAngryCustomer: true
                };
            }

            this.isAnswered = true;
            this.correctAnswers++;
            this.applySelectedMoneyToCurrentPlayer();
            return { 
                valid: true, 
                message: '✓ ¡Respuesta correcta!',
                correct: true,
                needsAngryCustomer: false
            };
        } else {
            return { 
                valid: true, 
                message: '✗ Respuesta incorrecta. Intenta de nuevo.',
                correct: false
            };
        }
    }

    /**
     * Valida la información del cliente molesto
     * @param {Object} answers - Respuestas del usuario
     * @returns {Object} Resultado de la validación
     */
    validateAngryCustomer(answers) {
        if (!this.hasAngryCustomer) {
            return { valid: false, message: 'No hay cliente molesto en esta ronda.' };
        }

        if (!this.angryCustomerUnlocked) {
            return { valid: false, message: 'Primero debes acertar el cambio.' };
        }

        if (!this.isChangeSolved) {
            return { valid: false, message: 'Primero debes acertar el cambio.' };
        }

        if (!this.currentTransaction) {
            return { valid: false, message: 'Error: No hay transacción cargada.' };
        }

        if (this.currentTransaction.moneyPaid < this.currentTransaction.priceToPayExact) {
            return {
                valid: false,
                message: 'Selecciona monedas/billetes suficientes para cubrir el precio.'
            };
        }

        const isCorrect = validateAngryCustomer(answers, this.currentTransaction);

        if (isCorrect) {
            this.isAnswered = true;
            this.correctAnswers++;
            this.applySelectedMoneyToCurrentPlayer();
            return { 
                valid: true, 
                message: '✓ ¡Cliente satisfecho!',
                correct: true,
                advanceToNextPlayer: true
            };
        } else {
            return { 
                valid: true, 
                message: '✗ El cliente no está satisfecho. Intenta de nuevo.',
                correct: false,
                advanceToNextPlayer: false
            };
        }
    }

    /**
     * Avanza al siguiente jugador
     */
    skipToNextPlayer() {
        this.advanceToNextTurn();
    }

    /**
     * Responde correctamente y avanza
     */
    answerCorrectlyAndContinue() {
        this.advanceToNextTurn();
    }

    advanceToNextTurn() {
        const lastIndex = this.players.length - 1;

        if (!this.infiniteMode && this.currentPlayerIndex >= lastIndex) {
            this.endGame();
            return;
        }

        if (this.currentPlayerIndex >= lastIndex) {
            this.currentPlayerIndex = 0;
        } else {
            this.currentPlayerIndex++;
        }

        this.currentRound++;
        this.loadNewRound();
    }

    /**
     * Termina el juego
     */
    endGame() {
        this.gameState = 'gameOver';

        const totalTime = Math.floor((Date.now() - this.gameStartTime) / 1000);
        const totalRounds = Math.max(1, this.currentRound);
        const percentage = calculatePercentage(this.correctAnswers, totalRounds);

        return {
            rounds: totalRounds,
            correct: this.correctAnswers,
            totalTime: totalTime,
            percentage: percentage,
            message: getScoreMessage(percentage)
        };
    }

    /**
     * Retorna el estado actual del juego para la UI
     * @returns {Object}
     */
    getGameState() {
        return {
            currentRound: this.currentRound,
            correctAnswers: this.correctAnswers,
            currentPlayer: this.players[this.currentPlayerIndex],
            players: this.players,
            transaction: this.currentTransaction,
            hasAngryCustomer: this.hasAngryCustomer,
            angryCustomerUnlocked: this.angryCustomerUnlocked,
            isChangeSolved: this.isChangeSolved,
            isAnswered: this.isAnswered,
            selectedMoney: this.selectedMoney
        };
    }

    createEmptyMoneySelection() {
        return {
            coins: {},
            bills: {},
            total: 0
        };
    }

    resetMoneySelection() {
        this.selectedMoney = this.createEmptyMoneySelection();
        this.selectionHistory = [];
        this.updateTransactionTotalsFromSelection();
    }

    getCurrentPlayerMoney() {
        return this.players[this.currentPlayerIndex].money;
    }

    getAvailableUnits(type, value) {
        const playerMoney = this.getCurrentPlayerMoney();
        const totalUnits = (playerMoney[type] && playerMoney[type][value]) ? playerMoney[type][value] : 0;
        const selectedUnits = (this.selectedMoney[type] && this.selectedMoney[type][value]) ? this.selectedMoney[type][value] : 0;
        return totalUnits - selectedUnits;
    }

    selectMoneyUnit(type, value) {
        if (this.isAnswered) {
            return { valid: false, message: 'Esta ronda ya fue respondida.' };
        }

        if (this.isChangeSolved) {
            return { valid: false, message: 'El pago ya quedó fijado tras acertar el cambio.' };
        }

        const numericValue = Number(value);
        if (!Number.isFinite(numericValue) || (type !== 'coins' && type !== 'bills')) {
            return { valid: false, message: 'Unidad de dinero inválida.' };
        }

        if (this.getAvailableUnits(type, numericValue) <= 0) {
            return { valid: false, message: 'No quedan más unidades de ese valor.' };
        }

        if (!this.selectedMoney[type][numericValue]) {
            this.selectedMoney[type][numericValue] = 0;
        }
        this.selectedMoney[type][numericValue] += 1;
        this.selectedMoney.total = roundToTwoDecimals(this.selectedMoney.total + numericValue);
        this.selectionHistory.push({ type, value: numericValue });
        this.updateTransactionTotalsFromSelection();

        return { valid: true };
    }

    undoLastMoneyUnit() {
        if (this.isChangeSolved) {
            return { valid: false, message: 'No puedes modificar el pago después de acertar el cambio.' };
        }

        if (!this.selectionHistory.length) {
            return { valid: false, message: 'No hay selección para deshacer.' };
        }

        const last = this.selectionHistory.pop();
        this.selectedMoney[last.type][last.value] -= 1;
        if (this.selectedMoney[last.type][last.value] <= 0) {
            delete this.selectedMoney[last.type][last.value];
        }
        this.selectedMoney.total = roundToTwoDecimals(this.selectedMoney.total - last.value);
        if (this.selectedMoney.total < 0) {
            this.selectedMoney.total = 0;
        }

        this.updateTransactionTotalsFromSelection();
        return { valid: true };
    }

    updateTransactionTotalsFromSelection() {
        if (!this.currentTransaction) {
            return;
        }

        const currentPlayer = this.players[this.currentPlayerIndex];
        const expectedTotal = roundToTwoDecimals(currentPlayer.currentTicketPrice * currentPlayer.numberOfTickets);
        this.currentTransaction.priceToPayExact = expectedTotal;

        this.currentTransaction.moneyPaid = roundToTwoDecimals(this.selectedMoney.total);
        const calculatedChange = this.currentTransaction.moneyPaid - this.currentTransaction.priceToPayExact;
        this.currentTransaction.correctChange = roundToTwoDecimals(calculatedChange);
    }

    applySelectedMoneyToCurrentPlayer() {
        const playerMoney = this.getCurrentPlayerMoney();

        ['coins', 'bills'].forEach(type => {
            Object.entries(this.selectedMoney[type]).forEach(([value, amount]) => {
                if (!playerMoney[type][value]) {
                    playerMoney[type][value] = 0;
                }
                playerMoney[type][value] -= amount;
                if (playerMoney[type][value] <= 0) {
                    delete playerMoney[type][value];
                }
            });
        });

        playerMoney.total = roundToTwoDecimals(playerMoney.total - this.selectedMoney.total);
        if (playerMoney.total < 0) {
            playerMoney.total = 0;
        }
    }

    /**
     * Obtiene el tiempo total del juego
     * @returns {number} Segundos
     */
    getTotalGameTime() {
        return Math.floor((Date.now() - this.gameStartTime) / 1000);
    }

    getRemainingGameTime() {
        const elapsed = this.getTotalGameTime();
        return Math.max(0, this.GAME_DURATION_SECONDS - elapsed);
    }
}

// Instancia global del juego
let game = null;

/**
 * Inicializa el juego
 * @param {number|Object} config
 */
function startNewGame(config = 3) {
    game = new BingoGame();

    if (typeof config === 'number') {
        game.initializeGame({ durationMinutes: config });
        return;
    }

    game.initializeGame(config || {});
}

/**
 * Obtiene la instancia del juego
 * @returns {BingoGame}
 */
function getGame() {
    return game;
}
