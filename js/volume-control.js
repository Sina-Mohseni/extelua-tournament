/* ============================================
   VOLUME CONTROL - Button + slider logic
   ============================================ */

const VolumeControl = (function () {
    let _btn = null;
    let _iconOn = null;
    let _iconOff = null;
    let _sliderWrapper = null;
    let _slider = null;
    let _valueDisplay = null;
    let _isOpen = false;

    /**
     * Update icon based on mute state
     */
    function _updateIcon() {
        const muted = AudioManager.isMuted();
        _iconOn.classList.toggle('hidden', muted);
        _iconOff.classList.toggle('hidden', !muted);
    }

    /**
     * Update slider value display
     */
    function _updateDisplay(vol) {
        const pct = Math.round(vol * 100);
        _valueDisplay.textContent = pct + '%';
        _slider.value = pct;
    }

    /**
     * Toggle slider visibility
     */
    function _toggleSlider() {
        _isOpen = !_isOpen;
        _sliderWrapper.classList.toggle('hidden', !_isOpen);
    }

    /**
     * Handle slider input
     */
    function _onSliderInput(e) {
        const val = parseInt(e.target.value, 10) / 100;
        AudioManager.setVolume(val);
        _updateDisplay(val);
        _updateIcon();
        // Save to IndexedDB
        EAStorage.set('settings_volume', val);
        EAStorage.set('settings_muted', val === 0);
    }

    /**
     * Handle button click
     */
    function _onBtnClick() {
        if (_isOpen) {
            // If slider is open, toggle mute
            const muted = AudioManager.toggleMute();
            _updateIcon();
            EAStorage.set('settings_muted', muted);
            if (!muted) {
                _updateDisplay(AudioManager.getVolume());
            }
        } else {
            _toggleSlider();
        }
    }

    /**
     * Close slider on outside click
     */
    function _onDocumentClick(e) {
        const control = document.getElementById('volume-control');
        if (_isOpen && !control.contains(e.target)) {
            _isOpen = false;
            _sliderWrapper.classList.add('hidden');
        }
    }

    /**
     * Initialize volume control
     */
    function init() {
        _btn = document.getElementById('volume-btn');
        _iconOn = document.getElementById('volume-icon-on');
        _iconOff = document.getElementById('volume-icon-off');
        _sliderWrapper = document.getElementById('volume-slider-wrapper');
        _slider = document.getElementById('volume-slider');
        _valueDisplay = document.getElementById('volume-value');

        // Set initial state
        _updateIcon();
        _updateDisplay(AudioManager.getVolume());

        // Events
        _btn.addEventListener('click', _onBtnClick);
        _slider.addEventListener('input', _onSliderInput);
        document.addEventListener('click', _onDocumentClick);

        console.log('[VolumeControl] Ready');
    }

    return { init };
})();
