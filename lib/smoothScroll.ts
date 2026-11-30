const DURATION_MS = 1400;

function easeInOutCubic(p: number) {
  return p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;
}

/**
 * Desplaza la ventana hasta el elemento de forma lenta y suave (≈1.4 s).
 * Decisión de producto: este desplazamiento se mantiene aunque el sistema
 * tenga "reducir movimiento" activado (las animaciones de entrada de la
 * página sí lo respetan, ver globals.css).
 */
export function smoothScrollTo(target: Element, onDone?: () => void) {
  const start = window.scrollY;
  const end = target.getBoundingClientRect().top + window.scrollY;

  const distance = end - start;
  const t0 = performance.now();
  const step = (now: number) => {
    const p = Math.min(1, (now - t0) / DURATION_MS);
    window.scrollTo(0, start + distance * easeInOutCubic(p));
    if (p < 1) requestAnimationFrame(step);
    else onDone?.();
  };
  requestAnimationFrame(step);
}
