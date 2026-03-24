/* ============================================
   SCREEN MANAGER - Navigate between screens
   ============================================ */

const ScreenManager = (function () {
    let _currentScreen = null;

    /**
     * Show a screen by ID, hide the current one
     */
    function goTo(screenId) {
        const target = document.getElementById(screenId);
        if (!target) {
            console.warn('[ScreenManager] Screen not found:', screenId);
            return;
        }

        // Hide current
        if (_currentScreen && _currentScreen !== target) {
            _currentScreen.classList.remove('active');
        }

        // Show target
        target.classList.add('active');
        _currentScreen = target;

        console.log('[ScreenManager] →', screenId);
    }

    /**
     * Get current screen element
     */
    function getCurrent() {
        return _currentScreen;
    }

    /**
     * Initialize with the first active screen
     */
    function init() {
        const active = document.querySelector('.screen.active');
        if (active) {
            _currentScreen = active;
        }
    }

    return { init, goTo, getCurrent };
})();
