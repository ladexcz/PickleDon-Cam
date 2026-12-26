import { useSyncExternalStore } from 'react';

export const LOGO_SRC = '/logo.png';

// Loaded once, when the app opens, so the transition never waits for it.
let logo = { ready: false, needsCircle: false };
const listeners = new Set();

const image = new Image();
image.onload = () => {
  logo = { ready: true, needsCircle: isHardToSeeOnGreen(image) };
  listeners.forEach((listener) => listener());
};
image.src = LOGO_SRC; // if it is missing, `ready` stays false and only text shows

/** Relative luminance, as used for WCAG contrast. */
function luminance(r, g, b) {
  const [lr, lg, lb] = [r, g, b].map((value) => {
    const c = value / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * lr + 0.7152 * lg + 0.0722 * lb;
}

/** True when over a third of the logo nearly matches the green background. */
function isHardToSeeOnGreen(img) {
  try {
    const size = 48;
    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    const context = canvas.getContext('2d');
    context.drawImage(img, 0, 0, size, size);
    const { data } = context.getImageData(0, 0, size, size);

    const green = luminance(26, 65, 40);
    let visible = 0;
    let faint = 0;
    for (let i = 0; i < data.length; i += 4) {
      if (data[i + 3] < 128) continue;
      visible += 1;
      const value = luminance(data[i], data[i + 1], data[i + 2]);
      const contrast = (Math.max(value, green) + 0.05) / (Math.min(value, green) + 0.05);
      if (contrast < 2) faint += 1;
    }
    return faint > visible / 3;
  } catch {
    return false;
  }
}

function subscribe(listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function useLogoImage() {
  return useSyncExternalStore(subscribe, () => logo);
}
