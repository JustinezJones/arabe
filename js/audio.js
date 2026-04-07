/**
 * iOS Safari-compatible audio utilities.
 *
 * iOS rules:
 *  1. play() must be called synchronously inside a user-gesture handler.
 *  2. A single reused HTMLAudioElement is more reliable than new Audio() per call.
 *  3. The element must have playsinline so iOS doesn't hijack it as a media player.
 *  4. load() must be called after changing src before play().
 *  5. Absolute URLs avoid path resolution surprises in mobile WebKit.
 */

// One shared player for short one-shot sounds (letters, words)
let _sfxPlayer = null;

function _sfx() {
  if (!_sfxPlayer) {
    _sfxPlayer = document.createElement('audio');
    _sfxPlayer.setAttribute('playsinline', '');
    _sfxPlayer.setAttribute('webkit-playsinline', '');
    _sfxPlayer.setAttribute('preload', 'none');
    document.body.appendChild(_sfxPlayer);
  }
  return _sfxPlayer;
}

/** Absolute base URL for the site root (works on GitHub Pages sub-paths). */
function _siteBase() {
  return window.location.origin + window.location.pathname.replace(/[^/]*$/, '');
}

/**
 * Play a short audio file (letter or word clip).
 * Must be called from a user-gesture handler.
 */
function playAudio(relativePath) {
  const player = _sfx();
  player.src = _siteBase() + relativePath;
  player.load();
  player.play().catch(err => console.warn('playAudio blocked:', err));
}

/**
 * Create an iOS-compatible audio element for longer streams (lessons, shadowing).
 * Caller is responsible for setting .src and calling .play() / .pause().
 */
function createAudioElement(src) {
  const el = document.createElement('audio');
  el.setAttribute('playsinline', '');
  el.setAttribute('webkit-playsinline', '');
  el.setAttribute('preload', 'metadata');
  if (src) {
    el.src = src.startsWith('http') ? src : _siteBase() + src;
    el.load();
  }
  return el;
}
