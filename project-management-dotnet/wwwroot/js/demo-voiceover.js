/**
 * DemoVoiceover — Web Speech API wrapper.
 * Plain-object port of the React useVoiceover hook.
 *
 * DemoVoiceover.speak(text, speed) → Promise (resolves on end)
 * DemoVoiceover.cancel()           → stops current speech
 */
var DemoVoiceover = (function () {
  function cancel() {
    if (window.speechSynthesis) {
      window.speechSynthesis.cancel();
    }
  }

  function speak(text, speed) {
    speed = speed || 1;
    return new Promise(function (resolve) {
      if (!window.speechSynthesis || !text) {
        resolve();
        return;
      }

      // Cancel any ongoing speech first
      window.speechSynthesis.cancel();

      // Chrome needs a tick after cancel() before it will accept a new utterance
      setTimeout(function () {
        try {
          var utterance = new SpeechSynthesisUtterance(text);
          utterance.lang = 'en-US';
          utterance.rate = Math.max(0.5, Math.min(speed, 2));
          utterance.pitch = 1;
          utterance.volume = 0.8;

          var settled = false;
          function done() {
            if (!settled) {
              settled = true;
              resolve();
            }
          }

          utterance.onend = done;
          utterance.onerror = done;

          // Fallback: resolve after estimated duration + buffer
          // ~2.5 words/sec at 1x speed
          var wordCount = text.split(/\s+/).length;
          var estimatedMs = (wordCount / 2.5) * 1000 / speed;
          setTimeout(done, estimatedMs + 3000);

          window.speechSynthesis.speak(utterance);
        } catch (e) {
          resolve();
        }
      }, 50);
    });
  }

  return { speak: speak, cancel: cancel };
})();
