import { useEffect } from 'react';

const KEYBOARD_MIN_HEIGHT = 120;

/**
 * The app is 100dvh tall. While the iPad keyboard covers part of the page, this
 * shrinks it to the visible part, so the input and Start button stay in view.
 */
export function useVisibleViewport() {
  useEffect(() => {
    const viewport = window.visualViewport;
    if (!viewport) return undefined;
    const root = document.documentElement;
    let keyboardOpen = false;

    const update = () => {
      if (viewport.scale > 1.01) return; // pinch-zoomed, not a keyboard
      const wasOpen = keyboardOpen;
      keyboardOpen = root.clientHeight - viewport.height > KEYBOARD_MIN_HEIGHT;

      if (keyboardOpen) {
        root.style.setProperty('--app-height', `${viewport.height}px`);
        root.style.setProperty('--app-top', `${viewport.offsetTop}px`);
      } else {
        root.style.removeProperty('--app-height');
        root.style.removeProperty('--app-top');
        if (wasOpen) window.scrollTo(0, 0); // Safari can leave the page shifted
      }
    };

    update();
    viewport.addEventListener('resize', update);
    viewport.addEventListener('scroll', update);
    return () => {
      viewport.removeEventListener('resize', update);
      viewport.removeEventListener('scroll', update);
    };
  }, []);
}
