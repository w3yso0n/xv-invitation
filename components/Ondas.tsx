import type { ReactNode } from "react";

/** Tres líneas onduladas (dorado, plumbago y beige) que cruzan todo el ancho */
export function Ondas({ className = "ondas" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 1440 80" preserveAspectRatio="none" aria-hidden="true">
      <g fill="none" strokeLinecap="round">
        <path d="M0,20 C 260,65 420,-5 720,40 C 1020,85 1180,5 1440,30" stroke="#B8935A" strokeWidth="1.5" opacity=".75" />
        <path d="M0,48 C 300,5 480,75 720,40 C 960,5 1140,75 1440,50" stroke="#7A98C2" strokeWidth="1.6" opacity=".65" />
        <path d="M0,33 C 260,10 480,55 720,40 C 960,25 1180,60 1440,38" stroke="#DCC28E" strokeWidth="2.2" opacity=".8" />
      </g>
    </svg>
  );
}

/** Divisor entre secciones: ondas con un ícono dorado al centro */
export default function Divisor({ icono }: { icono?: ReactNode }) {
  return (
    <div className="divisor" aria-hidden="true">
      <Ondas />
      {icono && <span className="divisor-icono">{icono}</span>}
    </div>
  );
}
