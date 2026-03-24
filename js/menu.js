/* ============================================
   MENU SCREEN - Start, New Game, Music
   ============================================ */

const MenuScreen = (function () {
    let _btnStart = null;
    let _btnNewGame = null;
    let _musicStarted = false;

    /**
     * Create floating background particles
     */
    function _createBgParticles() {
        const container = document.getElementById('menu-particles');
        if (!container || container.children.length > 0) return;

        const count = 35;
        for (let i = 0; i < count; i++) {
            const p = document.createElement('div');
            p.className = 'menu-particle';
            p.style.setProperty('--x', Math.random() * 100 + '%');
            p.style.setProperty('--y', (60 + Math.random() * 40) + '%');
            p.style.setProperty('--dx', (Math.random() - 0.5) * 100 + 'px');
            p.style.setProperty('--dy', -(100 + Math.random() * 300) + 'px');
            p.style.setProperty('--dur', (6 + Math.random() * 10) + 's');
            p.style.setProperty('--delay', (Math.random() * 8) + 's');
            p.style.setProperty('--size', (1 + Math.random() * 3) + 'px');
            container.appendChild(p);
        }
    }

    /**
     * Start background music
     */
    function _startMusic() {
        if (!_musicStarted) {
            AudioManager.load('main-menu', 'assets/audios/main-menu.mp3', true);
            _musicStarted = true;
        }
        AudioManager.play('main-menu');
    }

    /**
     * Handle START click
     */
    function _onStartClick() {
        // Ensure music plays (user gesture)
        _startMusic();

        // Fade out START
        _btnStart.classList.add('fade-out');

        // Show NEW GAME after fade
        setTimeout(() => {
            _btnStart.classList.add('hidden');
            _btnNewGame.classList.remove('hidden');
        }, 420);
    }

    /**
     * Handle NEW GAME click
     */
    function _onNewGameClick() {
        console.log('[MenuScreen] Nouvelle Partie clicked');
        // Future: navigate to game screen
        // ScreenManager.goTo('screen-game');
    }

    /**
     * Called when entering the menu screen
     */
    function onEnter() {
        _createBgParticles();

        // Try autoplay music (may be blocked)
        _startMusic();
    }

    /**
     * Initialize
     */
    function init() {
        _btnStart = document.getElementById('btn-start');
        _btnNewGame = document.getElementById('btn-new-game');

        _btnStart.addEventListener('click', _onStartClick);
        _btnNewGame.addEventListener('click', _onNewGameClick);

        console.log('[MenuScreen] Ready');
    }

    return { init, onEnter };
})();
