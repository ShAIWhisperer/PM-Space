import { useRef, useCallback } from 'react';

/**
 * Hook wrapping the Web Speech API.
 * speak(text) returns a Promise that resolves when speech ends.
 * Respects a playback speed multiplier (1 = normal).
 *
 * Workarounds:
 * - 50ms setTimeout between cancel() and speak() (Chrome drops utterance otherwise)
 * - Fallback timeout so the Promise always resolves even if onend never fires
 * - try/catch so a throw can never leave the Promise hanging
 */
export default function useVoiceover() {
  const utteranceRef = useRef(null);

  const cancel = useCallback(() => {
    if (window.speechSynthesis) {
      window.speechSynthesis.cancel();
    }
  }, []);

  const speak = useCallback((text, speed = 1) => {
    return new Promise((resolve) => {
      if (!window.speechSynthesis || !text) {
        resolve();
        return;
      }

      // Cancel any ongoing speech first
      window.speechSynthesis.cancel();

      // Chrome needs a tick after cancel() before it will accept a new utterance
      setTimeout(() => {
        try {
          const utterance = new SpeechSynthesisUtterance(text);
          utterance.lang = 'en-US';
          utterance.rate = Math.max(0.5, Math.min(speed, 2));
          utterance.pitch = 1;
          utterance.volume = 0.8;

          let settled = false;
          const done = () => {
            if (!settled) {
              settled = true;
              resolve();
            }
          };

          utterance.onend = done;
          utterance.onerror = done;

          // Fallback: resolve after estimated duration + buffer
          // ~2.5 words/sec at 1x speed
          const wordCount = text.split(/\s+/).length;
          const estimatedMs = (wordCount / 2.5) * 1000 / speed;
          setTimeout(done, estimatedMs + 3000);

          utteranceRef.current = utterance;
          window.speechSynthesis.speak(utterance);
        } catch (e) {
          // Never let the promise hang
          resolve();
        }
      }, 50);
    });
  }, []);

  return { speak, cancel };
}
