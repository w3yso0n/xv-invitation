/**
 * Íconos de línea en SVG. Usan currentColor, así que toman el color del texto.
 */
type P = { className?: string };

const base = {
  viewBox: "0 0 48 48",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.4,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
};

export function Rombo() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 3l3 9-3 9-3-9z" opacity=".9" />
      <path d="M3 12l9-2 9 2-9 2z" opacity=".55" />
    </svg>
  );
}

export function Iglesia({ className }: P) {
  return (
    <svg {...base} className={className}>
      <path d="M24 4v8M20.5 7.5h7" />
      <path d="M17 22l7-9 7 9" />
      <path d="M17 22v20h14V22" />
      <path d="M8 42V29l9-6M40 42V29l-9-6" />
      <path d="M21 42v-7a3 3 0 016 0v7" />
      <circle cx="24" cy="25.5" r="2.2" />
      <path d="M5 42h38" />
    </svg>
  );
}

export function Copas({ className }: P) {
  return (
    <svg {...base} className={className}>
      <path d="M12 8h10l-1 9a4 4 0 01-8 0z" transform="rotate(-12 17 14)" />
      <path d="M26 8h10l-1 9a4 4 0 01-8 0z" transform="rotate(12 31 14)" />
      <path d="M15.5 22.5l2.5 14M32.5 22.5l-2.5 14" />
      <path d="M13 37.5h9M26 37.5h9" />
      <path d="M24 4v3M20 5l1.5 2M28 5l-1.5 2" />
    </svg>
  );
}

export function Vestido({ className }: P) {
  return (
    <svg {...base} className={className}>
      <path d="M19 4l2 7M29 4l-2 7" />
      <path d="M20 11h8l-1 8h-6z" />
      <path d="M21 19C17 26 11 34 8 43h32c-3-9-9-17-13-24" />
      <path d="M15 31c3 1.5 6 1.5 9 0s6-1.5 9 0" opacity=".6" />
    </svg>
  );
}

export function Traje({ className }: P) {
  return (
    <svg {...base} className={className}>
      <path d="M17 5l7 7 7-7" />
      <path d="M17 5L9 10v32h30V10l-8-5" />
      <path d="M24 12l-5 10 5 20 5-20z" />
      <path d="M21.5 13.5L24 12l2.5 1.5L24 16z" />
    </svg>
  );
}

export function Sobre({ className }: P) {
  return (
    <svg {...base} className={className}>
      <rect x="6" y="13" width="36" height="24" rx="3" />
      <path d="M6 15l18 12 18-12" />
      <path d="M6 35l13-10M42 35L29 25" opacity=".6" />
      <path d="M24 22.5c-1.6-1.6-4.3-.4-4.3 1.8 0 2.3 4.3 4.4 4.3 4.4s4.3-2.1 4.3-4.4c0-2.2-2.7-3.4-4.3-1.8z" fill="currentColor" stroke="none" transform="translate(0 -14)" />
    </svg>
  );
}

export function Camara({ className }: P) {
  return (
    <svg {...base} className={className}>
      <path d="M6 16a3 3 0 013-3h6l3-4h12l3 4h6a3 3 0 013 3v20a3 3 0 01-3 3H9a3 3 0 01-3-3z" />
      <circle cx="24" cy="25" r="7.5" />
      <circle cx="24" cy="25" r="3.5" opacity=".6" />
      <path d="M36 18h2" />
    </svg>
  );
}

export function Corazon({ className }: P) {
  return (
    <svg {...base} className={className}>
      <path d="M24 40S7 30 7 18.5A8.5 8.5 0 0124 14a8.5 8.5 0 0117 4.5C41 30 24 40 24 40z" />
      <path d="M24 33s-9-5.5-9-12a4.5 4.5 0 019-1" opacity=".55" />
    </svg>
  );
}

export function Libro({ className }: P) {
  return (
    <svg {...base} className={className}>
      <path d="M24 12c-5-3-11-3-17-1v27c6-2 12-2 17 1 5-3 11-3 17-1V11c-6-2-12-2-17 1z" />
      <path d="M24 12v27" />
      <path d="M11 17c3-.8 6-.8 9 .5M11 23c3-.8 6-.8 9 .5M28 17.5c3-1.3 6-1.3 9-.5M28 23.5c3-1.3 6-1.3 9-.5" opacity=".6" />
    </svg>
  );
}

export function Reloj({ className }: P) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true" className={className}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </svg>
  );
}

export function Calendario({ className }: P) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
      <rect x="3" y="5" width="18" height="16" rx="3" />
      <path d="M3 10h18M8 3v4M16 3v4" />
    </svg>
  );
}

export function Pin({ className }: P) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
      <path d="M12 21s-7-6.2-7-11.5a7 7 0 0114 0C19 14.8 12 21 12 21z" />
      <circle cx="12" cy="9.5" r="2.5" />
    </svg>
  );
}

export function Flecha({ className, izquierda }: P & { izquierda?: boolean }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
      <path d={izquierda ? "M15 5l-7 7 7 7" : "M9 5l7 7-7 7"} />
    </svg>
  );
}
