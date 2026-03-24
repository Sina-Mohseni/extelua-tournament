/* ============================================
   AUDIO MANAGER - Music & SFX playback
   ============================================ */

const AudioManager = (function () {
    const _tracks = {};
    let _globalVolume = 0.7;
    let _muted = false;

    /**
     * Load a track
     */
    function load(name, src, loop = false) {
        const audio = new Audio(src);
        audio.loop = loop;
        audio.volume = _globalVolume;
        audio.preload = 'auto';
        _tracks[name] = audio;
        return audio;
    }

    /**
     * Play a track by name
     */
    function play(name) {
        const track = _tracks[name];
        if (!track) {
            console.warn('[AudioManager] Track not found:', name);
            return;
        }
        track.volume = _muted ? 0 : _globalVolume;
        const promise = track.play();
        if (promise) {
            promise.catch((err) => {
                console.warn('[AudioManager] Autoplay blocked:', err.message);
            });
        }
    }

    /**
     * Pause a track
     */
    function pause(name) {
        const track = _tracks[name];
        if (track) track.pause();
    }

    /**
     * Stop a track (pause + reset)
     */
    function stop(name) {
        const track = _tracks[name];
        if (track) {
            track.pause();
            track.currentTime = 0;
        }
    }

    /**
     * Set global volume (0-1)
     */
    function setVolume(vol) {
        _globalVolume = Math.max(0, Math.min(1, vol));
        _muted = _globalVolume === 0;
        Object.values(_tracks).forEach((t) => {
            t.volume = _muted ? 0 : _globalVolume;
        });
    }

    /**
     * Get current volume
     */
    function getVolume() {
        return _globalVolume;
    }

    /**
     * Toggle mute
     */
    function toggleMute() {
        _muted = !_muted;
        Object.values(_tracks).forEach((t) => {
            t.volume = _muted ? 0 : _globalVolume;
        });
        return _muted;
    }

    /**
     * Is muted?
     */
    function isMuted() {
        return _muted;
    }

    /**
     * Initialize with saved volume
     */
    async function init() {
        const savedVol = await EAStorage.get('settings_volume');
        if (savedVol !== null) {
            _globalVolume = parseFloat(savedVol);
        }
        const savedMute = await EAStorage.get('settings_muted');
        if (savedMute !== null) {
            _muted = savedMute === true || savedMute === 'true';
        }
        console.log('[AudioManager] Ready | volume:', _globalVolume, '| muted:', _muted);
    }

    return { init, load, play, pause, stop, setVolume, getVolume, toggleMute, isMuted };
})();
