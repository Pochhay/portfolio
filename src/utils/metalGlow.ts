import type { MouseEvent } from 'react';

/** Updates CSS custom properties (--mx, --my) for mouse-tracked iridescent metal borders. */
export function handleMetalMove(e: MouseEvent<HTMLElement>) {
  const el = e.currentTarget;
  const rect = el.getBoundingClientRect();
  el.style.setProperty('--mx', `${e.clientX - rect.left}px`);
  el.style.setProperty('--my', `${e.clientY - rect.top}px`);
}
