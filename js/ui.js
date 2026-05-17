/**
 * UI.JS
 * Módulo para renderizar la interfaz del juego
 */

class GameUI {
    constructor() {
        this.game = null;
        this.updateIntervalId = null;
        this.availableDenominations = [
            { type: 'bills', value: 100 },
            { type: 'bills', value: 50 },
            { type: 'bills', value: 20 },
            { type: 'bills', value: 10 },
            { type: 'bills', value: 5 },
            { type: 'coins', value: 2 },
            { type: 'coins', value: 1 },
            { type: 'coins', value: 0.5 }
        ];
    }

    /**
     * Inicializa la interfaz del juego
     */
    init() {
        this.setupEventListeners();
        this.loadDarkModePreference();
    }

    /**
     * Configura los listeners de eventos
     */
    setupEventListeners() {
        // Pantalla de inicio
        document.getElementById('startButton').addEventListener('click', () => {
            this.startGame();
        });

        // Pantalla del juego
        document.getElementById('submitButton').addEventListener('click', () => {
            this.submitAnswer();
        });

        document.getElementById('skipButton').addEventListener('click', () => {
            this.skipQuestion();
        });

        document.getElementById('quitButton').addEventListener('click', () => {
            this.quitGame();
        });

        document.getElementById('undoMoneyButton').addEventListener('click', () => {
            this.undoMoneySelection();
        });

        // Permitir enviar con Enter
        document.getElementById('changeInput').addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                this.submitAnswer();
            }
        });

        // Pantalla de game over
        document.getElementById('restartButton').addEventListener('click', () => {
            this.backToMenu();
        });

        // Tema oscuro (opcional)
        document.addEventListener('keydown', (e) => {
            if (e.ctrlKey && e.key === 'd') {
                e.preventDefault();
                this.toggleDarkMode();
            }
        });

    }

    /**
     * Muestra la pantalla de inicio
     */
    showStartScreen() {
        document.getElementById('startScreen').classList.remove('hidden');
        document.getElementById('gameScreen').classList.add('hidden');
        document.getElementById('gameOverScreen').classList.add('hidden');
    }

    /**
     * Muestra la pantalla del juego
     */
    showGameScreen() {
        document.getElementById('startScreen').classList.add('hidden');
        document.getElementById('gameScreen').classList.remove('hidden');
        document.getElementById('gameOverScreen').classList.add('hidden');
    }

    /**
     * Muestra la pantalla de game over
     */
    showGameOverScreen() {
        document.getElementById('startScreen').classList.add('hidden');
        document.getElementById('gameScreen').classList.add('hidden');
        document.getElementById('gameOverScreen').classList.remove('hidden');
    }

    /**
     * Inicia el juego
     */
    async startGame() {
        const durationMinutes = parseInt(document.getElementById('gameDuration').value, 10) || 3;
        const ticketPriceRaw = document.getElementById('ticketPriceSetting').value;
        const ticketPrice = ticketPriceRaw === 'random' ? null : parseFloat(ticketPriceRaw);
        const maxTicketsPerPlayer = parseInt(document.getElementById('maxTicketsPerPlayer').value, 10) || 5;
        const startButton = document.getElementById('startButton');

        startButton.disabled = true;

        await loadPlayerPhotoEntries();

        startNewGame({
            durationMinutes,
            ticketPrice,
            maxTicketsPerPlayer
        });
        this.game = getGame();
        this.showGameScreen();
        document.getElementById('timer').textContent = formatTime(this.game.getRemainingGameTime());
        this.renderGame();

        // Actualizar UI cada 100ms
        if (this.updateIntervalId) {
            clearInterval(this.updateIntervalId);
        }
        this.updateIntervalId = setInterval(() => {
            this.updateGameUI();
        }, 100);

        startButton.disabled = false;
    }

    /**
     * Renderiza el estado actual del juego
     */
    renderGame() {
        const state = this.game.getGameState();

        // Asegurar que los controles se reactivan en cada ronda nueva
        this.enableInputs();

        // Actualizar información
        document.getElementById('roundNumber').textContent = state.currentRound;
        document.getElementById('correctCount').textContent = state.correctAnswers;

        // Renderizar jugadores
        this.renderPlayers(state.players, this.game.currentPlayerIndex);

        // Renderizar transacción
        this.renderTransaction(state.transaction);

        // Mostrar cliente molesto solo tras acertar el cambio
        if (state.angryCustomerUnlocked) {
            this.showAngryCustomer();
        } else {
            this.hideAngryCustomer();
        }

        // Limpiar inputs
        this.clearInputs();
        this.hideValidationMessage();
    }

    /**
     * Renderiza los jugadores en la mesa redonda
     */
    renderPlayers(players, activeIndex) {
        const container = document.getElementById('playersContainer');
        container.innerHTML = '';

        const player = players[activeIndex];
        if (!player) {
            return;
        }

        const div = document.createElement('div');
        div.className = 'player active single-player';
        const nameElement = document.createElement('div');
        nameElement.className = 'player-name';
        nameElement.textContent = player.name;

        const photoWrapElement = document.createElement('div');
        photoWrapElement.className = 'player-photo-wrap';

        const imageElement = document.createElement('img');
        imageElement.className = 'player-photo';
        imageElement.src = player.photo;
        imageElement.alt = `Foto de ${player.name}`;
        imageElement.loading = 'eager';
        imageElement.decoding = 'async';
        imageElement.referrerPolicy = 'no-referrer';
        imageElement.addEventListener('error', () => {
            if (imageElement.dataset.fallbackApplied === 'true') {
                return;
            }

            imageElement.dataset.fallbackApplied = 'true';
            imageElement.src = 'assets/avatars/avatar-1.svg';
            photoWrapElement.classList.add('player-photo-fallback');
        });

        photoWrapElement.appendChild(imageElement);

        const ticketsElement = document.createElement('div');
        ticketsElement.className = 'player-tickets';
        ticketsElement.textContent = `${player.numberOfTickets} CARTONES`;

        div.appendChild(nameElement);
        div.appendChild(photoWrapElement);
        div.appendChild(ticketsElement);

        container.appendChild(div);
    }

    /**
     * Renderiza la transacción actual
     */
    renderTransaction(transaction) {
        if (!transaction) return;

        const state = this.game.getGameState();

        document.getElementById('ticketCountDisplay').textContent =
            `${state.currentPlayer.numberOfTickets} cartones`;

        document.getElementById('ticketPriceDisplay').textContent =
            `${formatMoney(state.currentPlayer.currentTicketPrice)}€`;

        document.getElementById('moneyPaidDisplay').textContent =
            `${formatMoney(transaction.moneyPaid)}€`;

        if (state.angryCustomerUnlocked) {
            const discountedAvailable = roundToTwoDecimals(state.currentPlayer.money.total - transaction.moneyPaid);
            const safeAvailable = discountedAvailable < 0 ? 0 : discountedAvailable;
            document.getElementById('angryAvailableMoney').textContent = `${formatMoney(safeAvailable)}€`;
        }

        this.renderMoneyPool(state.currentPlayer.money, state.selectedMoney);
    }

    renderMoneyPool(playerMoney, selectedMoney) {
        const poolElement = document.getElementById('moneyPool');
        poolElement.innerHTML = '';

        this.availableDenominations.forEach(denomination => {
            const totalCount = (playerMoney[denomination.type] && playerMoney[denomination.type][denomination.value])
                ? playerMoney[denomination.type][denomination.value]
                : 0;

            if (totalCount <= 0) {
                return;
            }

            const selectedCount = (selectedMoney[denomination.type] && selectedMoney[denomination.type][denomination.value])
                ? selectedMoney[denomination.type][denomination.value]
                : 0;

            const remainingCount = totalCount - selectedCount;

            for (let i = 0; i < remainingCount; i++) {
                const moneyButton = document.createElement('button');
                moneyButton.className = `money-unit ${denomination.type === 'bills' ? 'bill' : 'coin'}`;
                moneyButton.type = 'button';
                moneyButton.innerHTML = `
                    <span class="money-unit-value">${formatMoney(denomination.value)}€</span>
                `;

                moneyButton.addEventListener('click', () => {
                    this.selectMoneyUnit(denomination.type, denomination.value);
                });

                poolElement.appendChild(moneyButton);
            }
        });
    }

    selectMoneyUnit(type, value) {
        const result = this.game.selectMoneyUnit(type, value);
        if (!result.valid) {
            this.showValidationMessage(result.message, false);
            return;
        }

        this.hideValidationMessage();
        this.renderTransaction(this.game.getGameState().transaction);
    }

    undoMoneySelection() {
        const result = this.game.undoLastMoneyUnit();
        if (!result.valid) {
            this.showValidationMessage(result.message, false);
            return;
        }

        this.hideValidationMessage();
        this.renderTransaction(this.game.getGameState().transaction);
    }

    /**
     * Envía la respuesta del usuario
     */
    submitAnswer() {
        const state = this.game.getGameState();
        if (state.transaction) {
            console.log(
                `🏁 Resultado ganador turno ${state.currentRound} (${state.currentPlayer.name}): ${formatMoney(state.transaction.correctChange)}€`
            );
        }

        if (state.angryCustomerUnlocked && !state.isAnswered) {
            // Validar cliente molesto
            const answers = {
                initialMoney: document.getElementById('initialMoneyInput').value,
                moneyPaid: document.getElementById('moneyPaidInput').value,
                changeReceived: document.getElementById('changeReceivedInput').value
            };

            const result = this.game.validateAngryCustomer(answers);
            if (!result.valid) {
                this.showValidationMessage(result.message, false);
                return;
            }

            this.showValidationMessage(result.message, result.correct);

            if (result.correct) {
                this.disableInputs();
                setTimeout(() => {
                    this.game.answerCorrectlyAndContinue();
                    this.renderGame();
                }, 500);
                return;
            }

            return;
        } else {
            // Validar cambio normal
            const userChange = document.getElementById('changeInput').value;
            const result = this.game.validateUserChange(userChange);

            if (!result.valid) {
                this.showValidationMessage(result.message, false);
                return;
            }

            this.showValidationMessage(result.message, result.correct);

            if (result.correct) {
                if (result.needsAngryCustomer) {
                    this.showAngryCustomer();
                    return;
                }

                this.disableInputs();
                setTimeout(() => {
                    this.game.answerCorrectlyAndContinue();
                    this.renderGame();
                }, 1000);
            }
        }
    }

    /**
     * Salta la pregunta actual
     */
    skipQuestion() {
        const state = this.game ? this.game.getGameState() : null;
        const confirmMessage = state && state.angryCustomerUnlocked
            ? '¿Deseas saltar al cliente molesto y pasar al siguiente jugador?'
            : '¿Deseas saltar esta pregunta?';

        if (confirm(confirmMessage)) {
            this.game.skipToNextPlayer();
            this.renderGame();
        }
    }

    /**
     * Abandona el juego
     */
    quitGame() {
        if (confirm('¿Deseas abandonar la partida?')) {
            const results = this.game.endGame();
            this.showGameOverScreen();
            this.displayGameOverStats(results);
        }
    }

    /**
     * Vuelve al menú principal
     */
    backToMenu() {
        if (this.updateIntervalId) {
            clearInterval(this.updateIntervalId);
        }
        this.showStartScreen();
    }

    /**
     * Muestra el cliente molesto
     */
    showAngryCustomer() {
        document.getElementById('angryCustomerSection').classList.add('show');
        document.getElementById('changeInput').disabled = true;
        document.getElementById('submitButton').textContent = 'Responder Cliente';
        document.getElementById('skipButton').textContent = 'Saltar Cliente';
        this.renderTransaction(this.game.getGameState().transaction);
    }

    /**
     * Oculta el cliente molesto
     */
    hideAngryCustomer() {
        document.getElementById('angryCustomerSection').classList.remove('show');
        document.getElementById('changeInput').disabled = false;
        document.getElementById('submitButton').textContent = 'Enviar Respuesta';
        document.getElementById('skipButton').textContent = 'Saltar';
    }

    /**
     * Muestra un mensaje de validación
     */
    showValidationMessage(message, isSuccess) {
        const msgElement = document.getElementById('validationMessage');
        const textElement = document.getElementById('validationText');

        msgElement.classList.remove('hidden', 'success', 'error');
        msgElement.classList.add('show', isSuccess ? 'success' : 'error');
        textElement.textContent = message;
    }

    /**
     * Oculta el mensaje de validación
     */
    hideValidationMessage() {
        const msgElement = document.getElementById('validationMessage');
        msgElement.classList.remove('show');
        msgElement.classList.add('hidden');
    }

    /**
     * Limpia los inputs
     */
    clearInputs() {
        document.getElementById('changeInput').value = '';
        document.getElementById('initialMoneyInput').value = '';
        document.getElementById('moneyPaidInput').value = '';
        document.getElementById('changeReceivedInput').value = '';
        this.renderTransaction(this.game.getGameState().transaction);
    }

    /**
     * Deshabilita los inputs
     */
    disableInputs() {
        document.getElementById('changeInput').disabled = true;
        document.getElementById('initialMoneyInput').disabled = true;
        document.getElementById('moneyPaidInput').disabled = true;
        document.getElementById('changeReceivedInput').disabled = true;
        document.getElementById('submitButton').disabled = true;
    }

    /**
     * Habilita los inputs
     */
    enableInputs() {
        document.getElementById('changeInput').disabled = false;
        document.getElementById('initialMoneyInput').disabled = false;
        document.getElementById('moneyPaidInput').disabled = false;
        document.getElementById('changeReceivedInput').disabled = false;
        document.getElementById('submitButton').disabled = false;
    }

    /**
     * Actualiza la UI del juego (temporizador y control)
     */
    updateGameUI() {
        if (!this.game || this.game.gameState !== 'playing') {
            return;
        }

        // Actualizar tiempo total
        const totalTime = this.game.getTotalGameTime();
        document.getElementById('totalTime').textContent = formatTime(totalTime);

        // Temporizador global de 3 minutos
        const remainingTime = this.game.getRemainingGameTime();
        document.getElementById('timerBox').style.display = 'flex';
        document.getElementById('timer').textContent = formatTime(remainingTime);

        if (remainingTime <= 0) {
            if (this.updateIntervalId) {
                clearInterval(this.updateIntervalId);
                this.updateIntervalId = null;
            }
            const results = this.game.endGame();
            this.showGameOverScreen();
            this.displayGameOverStats(results);
        }
    }

    /**
     * Muestra las estadísticas finales
     */
    displayGameOverStats(results) {
        document.getElementById('finalRounds').textContent = results.rounds;
        document.getElementById('finalCorrect').textContent = results.correct;
        document.getElementById('finalTime').textContent = formatTime(results.totalTime);
        document.getElementById('finalPercentage').textContent = `${results.percentage}%`;
        document.getElementById('scoreMessage').textContent = results.message;

        // Cambiar color del mensaje según el porcentaje
        const msgElement = document.getElementById('scoreMessage');
        if (results.percentage >= 80) {
            msgElement.style.color = '#2ecc71';
        } else if (results.percentage >= 60) {
            msgElement.style.color = '#f39c12';
        } else {
            msgElement.style.color = '#e74c3c';
        }
    }

    /**
     * Alterna el modo oscuro
     */
    toggleDarkMode() {
        document.body.classList.toggle('dark-mode');
        const isDarkMode = document.body.classList.contains('dark-mode');
        localStorage.setItem('darkMode', isDarkMode);
    }

    /**
     * Carga la preferencia de modo oscuro
     */
    loadDarkModePreference() {
        const isDarkMode = localStorage.getItem('darkMode') === 'true';
        if (isDarkMode) {
            document.body.classList.add('dark-mode');
        }
    }
}

// Instancia global de UI
let ui = null;

/**
 * Inicializa la interfaz
 */
function initializeUI() {
    ui = new GameUI();
    ui.init();
    ui.showStartScreen();
}
