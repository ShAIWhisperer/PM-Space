import { useRef, useCallback } from 'react';

/**
 * Hook wrapping the Web Speech API.
 * speak(text) returns a Promise that resolves when speech ends.
 * Respects a playback speed multiplier (1 = normal).
 *
 * Workarounds applied:
 * - 50ms delay after cancel() before speak() (Chrome silently drops otherwise)
 * - Fallback timeout in case onend never fires (Chrome background-tab bug)
 * - Wait for voices to load before first speak
 */
export default function useVoiceover() {
  const utteranceRef = useRef(null);
  const voicesReadyRef = useRef(false);

  const ensureVoicesLoaded = useCallback(() => {
    return new Promise((resolve) => {
      if (voicesReadyRef.current) { resolve(); return; }
      const synth = window.speechSynthesis;
      if (!synth) { resolve(); return; }
      const voices = synth.getVoices();
      if (voices.length > 0) {
        voicesReadyRef.current = true;
        resolve();
        return;
      }
      // Chrome loads voices asynchronously
      const onVoicesChanged = () => {
        voicesReadyRef.current = true;
        synth.removeEventListener('voiceschanged', onVoicesChanged);
        resolve();
      };
      synth.addEventListener('voiceschanged', onVoicesChanged);
      // Safety timeout — don't block forever
      setTimeout(() => {
        synth.removeEventListener('voiceschanged', onVoicesChanged);
        voicesReadyRef.current = true;
        resolve();
      }, 2000);
    });
  }, []);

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

      const run = async () => {
        await ensureVoicesLoaded();

        // Cancel any ongoing speech, then wait for Chrome to settle
        window.speechSynthesis.cancel();
        await new Promise((r) => setTimeout(r, 50));

        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = 'en-US';
        utterance.rate = Math.max(0.5, Math.min(speed, 2));
        utterance.pitch = 1;
        utterance.volume = 0.8;

        // Pick an English voice if available
        const voices = window.speechSynthesis.getVoices();
        const enVoice = voices.find(
          (v) => v.lang.startsWith('en') && v.localService
        );
        if (enVoice) utterance.voice = enVoice;

        let settled = false;
        const done = () => { if (!settled) { settled = true; resolve(); } };

        utterance.onend = done;
        utterance.onerror = done;

        // Fallback: if onend never fires (Chrome bug), resolve after
        // estimated duration based on ~150 words/min adjusted by speed
        const wordCount = text.split(/\s+/).length;
        const estimatedMs = (wordCount / (150 / 60)) * 1000 / speed;
        setTimeout(done, estimatedMs + 2000);

        utteranceRef.current = utterance;
        window.speechSynthesis.speak(utterance);

        // Chrome pauses long utterances — periodically resume
        const resumeInterval = setInterval(() => {
          if (settled) { clearInterval(resumeInterval); return; }
          if (window.speechSynthesis.paused) {
            window.speechSynthesis.resume();
          }
        }, 5000);
      };

      run();
    });
  }, [ensureVoicesLoaded]);

  return { speak, cancel };
}
