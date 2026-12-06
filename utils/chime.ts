/* The time-up chime shared with Writing Lab: the sound lives in public/shared/chime.js
   (plain JS, so the standalone Writing Lab page can use it too). This loads that file
   once and remembers the Eye Care page's own 🔊 / 🔇 choice. */

interface YwChime {
  wake: (fromClick: boolean) => void;
  play: () => void;
  rest: () => void;
}

declare global {
  interface Window {
    ywChime?: YwChime;
  }
}

const SRC = '/shared/chime.js';
const TONE_KEY = 'eyecare.tone';

/** Load the chime script once (a few KB, cached after the first visit). */
export function loadChime(): void {
  if (window.ywChime || document.querySelector(`script[src="${SRC}"]`)) return;
  const script = document.createElement('script');
  script.src = SRC;
  script.async = true;
  document.head.appendChild(script);
}

/** Call inside a click handler, so the browser lets the page ring later. */
export function wakeChime(): void {
  window.ywChime?.wake(true);
}

export function playChime(): void {
  window.ywChime?.play();
}

export function restChime(): void {
  window.ywChime?.rest();
}

export function isChimeOn(): boolean {
  try {
    return localStorage.getItem(TONE_KEY) !== '0';
  } catch {
    return true;
  }
}

export function saveChimeOn(on: boolean): void {
  try {
    localStorage.setItem(TONE_KEY, on ? '1' : '0');
  } catch {
    // private mode: the choice just isn't remembered
  }
}
