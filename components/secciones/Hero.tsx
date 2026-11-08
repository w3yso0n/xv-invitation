import { CONFIG } from "@/lib/config";
import styles from "./Hero.module.css";

/** Retraso de entrada para cada elemento, en segundos */
const retraso = (s: number) => ({ "--retraso": `${s}s` }) as React.CSSProperties;

/** Adorno curvo que se dibuja con stroke-dashoffset */
function Flourish({ invertido = false }: { invertido?: boolean }) {
  return (
    <svg
      className={`${styles.flourish} ${invertido ? styles.invertido : ""}`}
      viewBox="0 0 220 40"
      fill="none"
      aria-hidden="true"
    >
      <path
        pathLength={1}
        d="M4 20 C40 20 52 6 74 6 C92 6 96 22 84 26 C74 29 68 18 78 14 C96 8 112 34 140 30 C168 26 176 14 216 20"
      />
      <path pathLength={1} d="M110 20 c4 -10 14 -10 14 0 c0 8 -10 10 -14 0z" />
    </svg>
  );
}

export default function Hero() {
  return (
    <header className={styles.hero}>
      {/* Tiara de líneas finas */}
      <svg className={styles.tiara} viewBox="0 0 160 80" fill="none" aria-hidden="true" data-entrada style={retraso(0)}>
        <path pathLength={1} d="M14 66 L26 30 L50 52 L80 12 L110 52 L134 30 L146 66 Z" />
        <path pathLength={1} d="M14 66 Q80 80 146 66" />
        <path pathLength={1} d="M22 58 Q80 70 138 58" />
        <circle pathLength={1} cx="80" cy="10" r="4.5" />
        <circle pathLength={1} cx="26" cy="27" r="3" />
        <circle pathLength={1} cx="134" cy="27" r="3" />
        <path pathLength={1} d="M80 34 l6 10 l-6 10 l-6 -10z" />
        <circle pathLength={1} cx="50" cy="56" r="2.2" />
        <circle pathLength={1} cx="110" cy="56" r="2.2" />
      </svg>

      <p className={styles.eyebrow} data-entrada style={retraso(0.35)}>
        {CONFIG.textos.hero.eyebrow}
      </p>

      <Flourish />

      <h1 className={`${styles.nombre} texto-degradado`} data-entrada style={retraso(0.6)}>
        {CONFIG.nombre}
      </h1>

      {CONFIG.nombreCompleto && CONFIG.nombreCompleto !== CONFIG.nombre && (
        <p className={styles.completo} data-entrada style={retraso(0.85)}>
          {CONFIG.nombreCompleto}
        </p>
      )}

      <Flourish invertido />

      <p className={styles.fecha} data-entrada style={retraso(1.05)}>
        {CONFIG.fechaTexto}
      </p>

      <a href="#invitado" className={styles.desliza} data-entrada style={retraso(1.5)}>
        <span>{CONFIG.textos.hero.desliza}</span>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
          <path d="M6 9l6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </a>
    </header>
  );
}
