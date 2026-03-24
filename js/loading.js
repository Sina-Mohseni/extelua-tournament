/* ============================================
   LOADING SCREEN - 7s progress + transition
   ============================================ */

const LoadingScreen = (function () {
    const LOAD_DURATION = 7000; // 7 seconds
    const CIRCLE_CIRCUMFERENCE = 2 * Math.PI * 140; // ~879.6

    let _progressBar = null;
    let _percentText = null;
    let _startTime = null;
    let _rafId = null;

    /**
     * Create floating particles around the loader
     */
    function _createParticles() {
        const container = document.getElementById('loading-particles');
        if (!container) return;

        const count = 20;
        for (let i = 0; i < count; i++) {
            const p = document.createElement('div');
            p.className = 'loading-particle';
            p.style.setProperty('--x', Math.random() * 100 + '%');
            p.style.setProperty('--delay', (Math.random() * 4) + 's');
            p.style.setProperty('--duration', (3 + Math.random() * 4) + 's');
            container.appendChild(p);
        }
    }

    /**
     * Animate progress from 0 to 100 over LOAD_DURATION
     */
    function _animateProgress(timestamp) {
        if (!_startTime) _startTime = timestamp;

        const elapsed = timestamp - _startTime;
        const progress = Math.min(elapsed / LOAD_DURATION, 1);

        // Update SVG circle
        const offset = CIRCLE_CIRCUMFERENCE * (1 - progress);
        _progressBar.style.strokeDashoffset = offset;

        // Update percent text
        _percentText.textContent = Math.floor(progress * 100) + '%';

        if (progress < 1) {
            _rafId = requestAnimationFrame(_animateProgress);
        } else {
            _onComplete();
        }
    }

    /**
     * Called when loading finishes
     */
    function _onComplete() {
        _percentText.textContent = '100%';

        // Short delay then transition to menu
        setTimeout(() => {
            ScreenManager.goTo('screen-menu');
            MenuScreen.onEnter();
        }, 500);
    }

    /**
     * Start loading
     */
    function start() {
        _progressBar = document.getElementById('progress-bar');
        _percentText = document.getElementById('loading-percent');

        // Set initial stroke dash
        _progressBar.style.strokeDasharray = CIRCLE_CIRCUMFERENCE;
        _progressBar.style.strokeDashoffset = CIRCLE_CIRCUMFERENCE;

        _createParticles();

        // Start animation
        _startTime = null;
        _rafId = requestAnimationFrame(_animateProgress);

        console.log('[LoadingScreen] Started (7s)');
    }

    /**
     * Cleanup
     */
    function destroy() {
        if (_rafId) cancelAnimationFrame(_rafId);
    }

    return { start, destroy };
})();
