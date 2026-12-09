/* Android (Capacitor) shim: WebView has no webkitSpeechRecognition, so wrap the native plugin.
   On normal browsers (Chrome, GitHub Pages) this file does nothing. */
(function () {
  var C = window.Capacitor;
  if (!C || !C.isNativePlatform || !C.isNativePlatform()) return;
  var SR = C.Plugins && C.Plugins.SpeechRecognition;
  if (!SR) return;

  function NativeRecognition() {
    this.lang = 'fa-IR'; this.continuous = false; this.interimResults = true; this.maxAlternatives = 1;
    this.onresult = this.onerror = this.onend = this.onstart = null;
    this._active = false; this._last = '';
  }
  NativeRecognition.prototype.start = function () {
    var self = this;
    if (self._active) return;
    self._active = true; self._last = '';
    SR.requestPermissions().then(function (p) {
      if (p && p.speechRecognition && p.speechRecognition !== 'granted') {
        self._active = false;
        if (self.onerror) self.onerror({ error: 'not-allowed' });
        if (self.onend) self.onend();
        return;
      }
      return Promise.all([
        SR.addListener('partialResults', function (d) {
          var m = (d && d.matches) || [];
          if (!m.length || !self._active) return;
          self._last = m[0];
          var alts = m.map(function (t) { return { transcript: t, confidence: 0.9 }; });
          var res = [alts]; res[0].isFinal = false; res[0].length = alts.length;
          if (self.onresult) self.onresult({ resultIndex: 0, results: res });
        }),
        SR.addListener('listeningState', function (d) {
          if (d && d.status === 'stopped') self._finish();
        })
      ]).then(function (h) {
        self._handles = h;
        return SR.start({ language: self.lang || 'fa-IR', maxResults: 3, partialResults: true, popup: false });
      });
    }).catch(function () {
      self._active = false;
      if (self.onerror) self.onerror({ error: 'audio-capture' });
      self._cleanup();
      if (self.onend) self.onend();
    });
  };
  NativeRecognition.prototype._cleanup = function () {
    (this._handles || []).forEach(function (h) { try { h.remove(); } catch (e) {} });
    this._handles = null;
  };
  NativeRecognition.prototype._finish = function () {
    if (!this._active) return;
    this._active = false; this._cleanup();
    if (this.onend) this.onend();
  };
  NativeRecognition.prototype.stop = NativeRecognition.prototype.abort = function () {
    var self = this;
    if (!self._active) return;
    self._active = false; self._cleanup();
    try { SR.stop(); } catch (e) {}
  };

  window.SpeechRecognition = window.webkitSpeechRecognition = NativeRecognition;
})();
