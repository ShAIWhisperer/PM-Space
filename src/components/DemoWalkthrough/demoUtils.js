/**
 * Utility functions for the demo walkthrough system.
 */

/**
 * Wait for a DOM element matching the selector to appear.
 * Polls every 100ms up to the timeout.
 */
export function waitForElement(selector, timeout = 5000) {
  return new Promise((resolve, reject) => {
    const el = document.querySelector(selector);
    if (el) return resolve(el);

    const interval = 100;
    let elapsed = 0;

    const timer = setInterval(() => {
      elapsed += interval;
      const found = document.querySelector(selector);
      if (found) {
        clearInterval(timer);
        resolve(found);
      } else if (elapsed >= timeout) {
        clearInterval(timer);
        reject(new Error(`waitForElement: "${selector}" not found after ${timeout}ms`));
      }
    }, interval);
  });
}

/**
 * Simple promise-based delay.
 */
export function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/**
 * Simulate typing into a React-controlled input using the native value
 * descriptor so React sees the change.  Types one character at a time
 * with a configurable per-character delay.
 */
export async function simulateTypingAnimated(element, text, charDelay = 60) {
  const nativeInputValueSetter = Object.getOwnPropertyDescriptor(
    HTMLInputElement.prototype,
    'value'
  )?.set;

  if (!nativeInputValueSetter) {
    // Fallback: just set and dispatch
    element.value = text;
    element.dispatchEvent(new Event('input', { bubbles: true }));
    return;
  }

  for (let i = 0; i <= text.length; i++) {
    const partial = text.slice(0, i);
    nativeInputValueSetter.call(element, partial);
    element.dispatchEvent(new Event('input', { bubbles: true }));
    if (i < text.length) {
      await delay(charDelay);
    }
  }
}
