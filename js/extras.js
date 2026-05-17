/**
 * EXTRAS.JS - Características Opcionales
 * Descomenta las secciones que desees implementar
 */

// ==========================================
// 1. SISTEMA DE SONIDOS BÁSICO
// ==========================================

/*
// Crear sonidos usando Web Audio API (sin archivos externos)
class SoundManager {
    constructor() {
        this.audioContext = new (window.AudioContext || window.webkitAudioContext)();
    }

    // Sonido de éxito
    playSuccess() {
        const now = this.audioContext.currentTime;
        const oscillator = this.audioContext.createOscillator();
        const gain = this.audioContext.createGain();
        
        oscillator.connect(gain);
        gain.connect(this.audioContext.destination);
        
        oscillator.frequency.setValueAtTime(800, now);
        oscillator.frequency.setValueAtTime(1200, now + 0.1);
        gain.gain.setValueAtTime(0.3, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.1);
        
        oscillator.start(now);
        oscillator.stop(now + 0.1);
    }

    // Sonido de error
    playError() {
        const now = this.audioContext.currentTime;
        const oscillator = this.audioContext.createOscillator();
        const gain = this.audioContext.createGain();
        
        oscillator.connect(gain);
        gain.connect(this.audioContext.destination);
        
        oscillator.frequency.setValueAtTime(200, now);
        oscillator.frequency.setValueAtTime(100, now + 0.2);
        gain.gain.setValueAtTime(0.3, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.2);
        
        oscillator.start(now);
        oscillator.stop(now + 0.2);
    }
}

// Uso en ui.js:
// const soundManager = new SoundManager();
// if (result.correct) soundManager.playSuccess();
// else soundManager.playError();
*/

// ==========================================
// 2. SISTEMA DE ESTADÍSTICAS PERSISTENTES
// ==========================================

/*
class StatisticsManager {
    constructor() {
        this.stats = this.loadStats();
    }

    saveGame(results) {
        const gameRecord = {
            timestamp: new Date(),
            rounds: results.rounds,
            correct: results.correct,
            percentage: results.percentage,
            totalTime: results.totalTime
        };

        this.stats.games.push(gameRecord);
        this.updateBestScores();
        this.saveStats();
    }

    updateBestScores() {
        const games = this.stats.games;
        this.stats.bestPercentage = Math.max(
            ...games.map(g => g.percentage)
        );
        this.stats.bestTime = Math.min(
            ...games.map(g => g.totalTime)
        );
        this.stats.total_games = games.length;
        this.stats.average_percentage = 
            games.reduce((sum, g) => sum + g.percentage, 0) / games.length;
    }

    loadStats() {
        const data = localStorage.getItem('bingoStats');
        return data ? JSON.parse(data) : {
            games: [],
            bestPercentage: 0,
            bestTime: 0,
            total_games: 0,
            average_percentage: 0
        };
    }

    saveStats() {
        localStorage.setItem('bingoStats', JSON.stringify(this.stats));
    }

    getTopGames(limit = 10) {
        return this.stats.games
            .sort((a, b) => b.percentage - a.percentage)
            .slice(0, limit);
    }
}

// Uso en game.js:
// const statsManager = new StatisticsManager();
// En endGame(): statsManager.saveGame(results);
*/

// ==========================================
// 3. SISTEMA DE LOGROS
// ==========================================

/*
class AchievementSystem {
    constructor() {
        this.achievements = {
            'perfect_game': {
                name: '¡Perfección! 🏆',
                description: 'Obtén 100% de aciertos',
                unlocked: false
            },
            'speed_master': {
                name: 'Maestro de Velocidad ⚡',
                description: 'Completa 5 rondas en menos de 1 minuto',
                unlocked: false
            },
            'angry_customer_pro': {
                name: 'Diplomático 😊',
                description: 'Satisfaz 3 clientes molestos consecutivos',
                unlocked: false
            },
            'ten_rounds': {
                name: 'Resistencia 💪',
                description: 'Completa 10 rondas seguidas',
                unlocked: false
            },
            'no_mistakes': {
                name: 'Impecable 🎯',
                description: 'Completa 5 rondas sin errores',
                unlocked: false
            }
        };
    }

    checkAchievements(results) {
        if (results.percentage === 100) {
            this.unlockAchievement('perfect_game');
        }
        if (results.rounds >= 10) {
            this.unlockAchievement('ten_rounds');
        }
        if (results.correct === results.rounds && results.rounds >= 5) {
            this.unlockAchievement('no_mistakes');
        }
    }

    unlockAchievement(achievementId) {
        if (!this.achievements[achievementId].unlocked) {
            this.achievements[achievementId].unlocked = true;
            this.showAchievementPopup(this.achievements[achievementId]);
        }
    }

    showAchievementPopup(achievement) {
        const popup = document.createElement('div');
        popup.className = 'achievement-popup';
        popup.innerHTML = `
            <h3>${achievement.name}</h3>
            <p>${achievement.description}</p>
        `;
        document.body.appendChild(popup);

        setTimeout(() => popup.remove(), 3000);
    }
}

// CSS para popup de logros:
/*
.achievement-popup {
    position: fixed;
    bottom: 20px;
    right: 20px;
    background: linear-gradient(135deg, #ffd700, #ffed4e);
    padding: 20px;
    border-radius: 10px;
    box-shadow: 0 5px 15px rgba(0,0,0,0.2);
    animation: slideInRight 0.5s ease;
    z-index: 1000;
}
*/

// ==========================================
// 4. MODO ENTRENAMIENTO (SIN PRESIÓN DE TIEMPO)
// ==========================================

/*
class TrainingMode extends BingoGame {
    constructor() {
        super();
        this.hintCount = 3;
    }

    getHint() {
        if (this.hintCount <= 0) {
            return 'No hay más pistas disponibles';
        }

        const transaction = this.currentTransaction;
        const correctChange = transaction.correctChange;
        
        // Mostrar un rango de valores posibles
        const range = 0.50;
        return `El cambio está entre ${correctChange - range}€ y ${correctChange + range}€`;
    }

    getCorrectAnswer() {
        if (this.hintCount <= 0) {
            return null;
        }
        return this.currentTransaction.correctChange;
    }
}

// Uso:
// const trainingGame = new TrainingMode();
// trainingGame.initializeGame('easy');
*/

// ==========================================
// 5. ANÁLISIS Y ESTADÍSTICAS DETALLADAS
// ==========================================

/*
class Analytics {
    constructor() {
        this.sessionData = {
            startTime: Date.now(),
            totalAttempts: 0,
            correctAttempts: 0,
            averageTimePerRound: 0,
            roundTimes: [],
            errors: []
        };
    }

    recordAttempt(isCorrect, timeSpent) {
        this.sessionData.totalAttempts++;
        if (isCorrect) {
            this.sessionData.correctAttempts++;
        }
        this.sessionData.roundTimes.push(timeSpent);
        
        this.sessionData.averageTimePerRound = 
            this.sessionData.roundTimes.reduce((a, b) => a + b, 0) / 
            this.sessionData.roundTimes.length;
    }

    recordError(errorType, details) {
        this.sessionData.errors.push({
            type: errorType,
            details: details,
            timestamp: Date.now()
        });
    }

    getAnalysis() {
        return {
            accuracy: (this.sessionData.correctAttempts / this.sessionData.totalAttempts * 100).toFixed(2) + '%',
            avgTime: this.sessionData.averageTimePerRound.toFixed(2) + 's',
            totalErrors: this.sessionData.errors.length,
            sessionDuration: ((Date.now() - this.sessionData.startTime) / 1000 / 60).toFixed(2) + ' min'
        };
    }

    exportData() {
        const csv = 'data:text/csv;charset=utf-8,' + JSON.stringify(this.sessionData, null, 2);
        const link = document.createElement('a');
        link.setAttribute('href', encodeURI(csv));
        link.setAttribute('download', 'bingo_analytics.json');
        link.click();
    }
}
*/

// ==========================================
// 6. MULTIPLICADOR DE PUNTUACIÓN
// ==========================================

/*
class ScoreMultiplier {
    constructor() {
        this.baseMultiplier = 1;
        this.streakBonus = 0;
        this.timeBonus = 0;
    }

    calculateScore(roundNumber, timeSpent, isCorrect) {
        let score = 100; // Puntos base

        if (isCorrect) {
            // Bonus por racha
            this.streakBonus++;
            score += this.streakBonus * 10;

            // Bonus por velocidad
            if (timeSpent < 10) {
                this.timeBonus = 50;
                score += 50;
            } else if (timeSpent < 20) {
                this.timeBonus = 25;
                score += 25;
            }
        } else {
            this.streakBonus = 0;
            this.timeBonus = 0;
        }

        // Multiplicador por ronda
        if (roundNumber > 5) {
            score *= 1.1;
        }
        if (roundNumber > 10) {
            score *= 1.2;
        }

        return Math.floor(score);
    }
}
*/

// ==========================================
// 7. MODO VEGETAL (RETRO VISUAL)
// ==========================================

/*
function enableRetroMode() {
    const style = document.createElement('style');
    style.textContent = `
        * {
            font-family: 'Courier New', monospace !important;
        }

        body {
            background-color: #000 !important;
            color: #0f0 !important;
        }

        .btn {
            background-color: #0f0 !important;
            color: #000 !important;
            border: 2px solid #0f0 !important;
        }

        .game-title {
            text-shadow: 0 0 10px #0f0 !important;
        }

        .round-table {
            border-color: #0f0 !important;
            background: #111 !important;
        }

        .player {
            background-color: #000 !important;
            border-color: #0f0 !important;
            color: #0f0 !important;
        }

        .validation-message {
            border-color: #0f0 !important;
        }

        @keyframes retroFlash {
            0%, 100% { text-shadow: 0 0 5px #0f0; }
            50% { text-shadow: 0 0 20px #0f0; }
        }

        .game-title {
            animation: retroFlash 0.5s infinite;
        }
    `;
    document.head.appendChild(style);
}

// Activar con: enableRetroMode();
*/

// ==========================================
// 8. SISTEMA DE MULTIPLAYER LOCAL
// ==========================================

/*
class LocalMultiplayer {
    constructor(numberOfPlayers = 2) {
        this.numberOfPlayers = numberOfPlayers;
        this.currentPlayerIndex = 0;
        this.scores = new Array(numberOfPlayers).fill(0);
        this.playerNames = [];
    }

    setPlayerNames(names) {
        this.playerNames = names;
    }

    getCurrentPlayer() {
        return this.playerNames[this.currentPlayerIndex];
    }

    addScore(points) {
        this.scores[this.currentPlayerIndex] += points;
    }

    nextPlayer() {
        this.currentPlayerIndex = (this.currentPlayerIndex + 1) % this.numberOfPlayers;
    }

    getLeaderboard() {
        const leaderboard = this.playerNames.map((name, idx) => ({
            name: name,
            score: this.scores[idx]
        }));

        return leaderboard.sort((a, b) => b.score - a.score);
    }

    displayLeaderboard() {
        const lb = this.getLeaderboard();
        let html = '<h3>🏆 Tabla de Posiciones</h3><ol>';
        lb.forEach((entry, idx) => {
            html += `<li>${entry.name}: ${entry.score} puntos</li>`;
        });
        html += '</ol>';
        return html;
    }
}
*/

// ==========================================
// INSTRUCCIONES DE USO
// ==========================================

/*
Para habilitar cualquiera de estas características:

1. Descomenta la sección que desees
2. Si es una clase, crea una instancia global
3. Integra los métodos en los puntos relevantes

Ejemplo con Sistema de Sonidos:
---
const soundManager = new SoundManager();

// En ui.js submitAnswer():
if (result.correct) {
    soundManager.playSuccess();
} else {
    soundManager.playError();
}
---

Ejemplo con Estadísticas:
---
const analytics = new Analytics();

// En game.js validateUserChange():
const result = ... ;
analytics.recordAttempt(result.correct, timeSpent);

// Al finalizar:
console.log(analytics.getAnalysis());
---
*/
