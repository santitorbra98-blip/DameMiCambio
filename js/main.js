/**
 * MAIN.JS
 * Punto de entrada y inicialización de la aplicación
 */

// Inicializar la aplicación cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', () => {
    console.log('🎮 Inicializando Dame Mi Cambio...');
    initializeUI();
    console.log('✓ Juego listo para jugar');
});

// Prevenir que se cierre la pestaña sin confirmación si hay un juego en curso
window.addEventListener('beforeunload', (e) => {
    if (game && game.gameState === 'playing') {
        e.preventDefault();
        e.returnValue = '';
    }
});
