/* ============================================
   APP - Main entry point / bootstrap
   ============================================ */

(async function App() {
    'use strict';

    console.log('[App] Initializing EA Game...');

    // 1. Init IndexedDB
    await EAStorage.init();

    // 2. Init audio manager (loads saved volume)
    await AudioManager.init();

    // 3. Init screen manager
    ScreenManager.init();

    // 4. Init UI modules
    VolumeControl.init();
    MenuScreen.init();

    // 5. Start loading screen
    LoadingScreen.start();

    console.log('[App] All modules loaded ✓');
})();
