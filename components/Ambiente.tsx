"use client";

import { useEffect, useRef } from "react";
import styles from "./Ambiente.module.css";

/**
 * Efectos decorativos de fondo: mariposas, pétalos, destellos,
 * estrellas fugaces y fuegos artificiales suaves.
 * Se monta cuando se abre el sobre. Nada de esto recibe clics (pointer-events: none).
 */

// Valores fijos para que cada elemento tenga posición y ritmo propios
const MARIPOSAS = [
  { x: 8, dur: 22, ret: 0, tam: 38, color: "a" },
  { x: 78, dur: 26, ret: 4, tam: 32, color: "b" },
  { x: 38, dur: 24, ret: 9, tam: 36, color: "c" },
  { x: 90, dur: 21, ret: 13, tam: 30, color: "a" },
  { x: 22, dur: 27, ret: 17, tam: 34, color: "b" },
  { x: 60, dur: 23, ret: 21, tam: 40, color: "c" },
] as const;

const PETALOS = [
  { x: 14, dur: 15, ret: 1, tam: 14 },
  { x: 46, dur: 18, ret: 5, tam: 11 },
  { x: 70, dur: 16, ret: 8, tam: 15 },
  { x: 30, dur: 19, ret: 11, tam: 12 },
  { x: 86, dur: 17, ret: 3, tam: 13 },
  { x: 58, dur: 20, ret: 14, tam: 10 },
];

const DESTELLOS = [
  { x: 10, y: 18, ret: 0 },
  { x: 84, y: 12, ret: 1.2 },
  { x: 64, y: 34, ret: 2.4 },
  { x: 20, y: 52, ret: 0.6 },
  { x: 92, y: 58, ret: 1.8 },
  { x: 40, y: 72, ret: 3 },
  { x: 74, y: 86, ret: 2.1 },
  { x: 6, y: 88, ret: 3.6 },
];

const COLORES_FUEGO = ["#94BAD1", "#B9D3E3", "#C7B5E6", "#A893D6", "#F7F9FB"];

const al = (min: number, max: number) => min + Math.random() * (max - min);

function Mariposa({ color }: { color: "a" | "b" | "c" }) {
  return (
    <svg viewBox="0 0 40 32" className={styles[`mariposa-${color}`]}>
      <g className={styles.alaIzq}>
        <path d="M19 15C14 4 4 0 2 5c-2 5 4 10 17 11z" />
        <path d="M19 17C10 17 4 22 7 27c3 4 9 0 12-9z" />
      </g>
      <g className={styles.alaDer}>
        <path d="M21 15C26 4 36 0 38 5c2 5-4 10-17 11z" />
        <path d="M21 17c9 0 15 5 12 10-3 4-9 0-12-9z" />
      </g>
      <path className={styles.cuerpo} d="M20 9v15" />
    </svg>
  );
}

export default function Ambiente() {
  const capa = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const raiz = capa.current;
    if (!raiz) return;

    const reducido = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const animaciones = new Set<Animation>();
    const temporizadores = new Set<number>();
    let pausado = document.hidden;

    /** Registra una animación WAAPI y quita el elemento cuando termina */
    const seguir = (anim: Animation, el: Element) => {
      animaciones.add(anim);
      anim.onfinish = anim.oncancel = () => {
        animaciones.delete(anim);
        el.remove();
      };
      if (pausado) anim.pause();
    };

    const programar = (fn: () => void, ms: number) => {
      const id = window.setTimeout(() => {
        temporizadores.delete(id);
        fn();
      }, ms);
      temporizadores.add(id);
    };

    /* ---------- estrella fugaz ---------- */
    const estrellaFugaz = () => {
      if (!pausado) {
        const el = document.createElement("span");
        el.className = styles.fugaz;
        el.style.left = `${al(30, 100)}%`;
        el.style.top = `${al(0, 35)}%`;
        raiz.appendChild(el);
        const distancia = al(220, 380);
        seguir(
          el.animate(
            [
              { transform: "translate(0, 0) rotate(-35deg) scaleX(0.2)", opacity: 0 },
              { opacity: 1, offset: 0.15 },
              { transform: `translate(${-distancia}px, ${distancia * 0.7}px) rotate(-35deg) scaleX(1)`, opacity: 0 },
            ],
            { duration: al(1100, 1600), easing: "cubic-bezier(.3,.6,.4,1)" },
          ),
          el,
        );
      }
      programar(estrellaFugaz, al(7000, 14000));
    };

    /* ---------- fuego artificial suave ---------- */
    const fuegoArtificial = () => {
      if (!pausado) {
        const cx = al(15, 85);
        const cy = al(10, 45);
        const piezas = 16;
        for (let i = 0; i < piezas; i++) {
          const el = document.createElement("span");
          el.className = styles.chispa;
          el.style.left = `${cx}%`;
          el.style.top = `${cy}%`;
          el.style.background = COLORES_FUEGO[i % COLORES_FUEGO.length];
          raiz.appendChild(el);
          const angulo = (i / piezas) * Math.PI * 2;
          const radio = al(45, 80);
          const dx = Math.cos(angulo) * radio;
          const dy = Math.sin(angulo) * radio;
          seguir(
            el.animate(
              [
                { transform: "translate(0, 0) scale(0.4)", opacity: 0 },
                { transform: `translate(${dx * 0.7}px, ${dy * 0.7}px) scale(1)`, opacity: 0.95, offset: 0.35 },
                { transform: `translate(${dx}px, ${dy + 24}px) scale(0.3)`, opacity: 0 },
              ],
              { duration: al(1600, 2200), easing: "cubic-bezier(.2,.7,.3,1)" },
            ),
            el,
          );
        }
      }
      programar(fuegoArtificial, al(9000, 16000));
    };

    // Con movimiento reducido no hay estrellas fugaces ni fuegos artificiales
    if (!reducido) {
      programar(estrellaFugaz, al(2500, 5000));
      programar(fuegoArtificial, al(4000, 7000));
    }

    /* ---------- pausa cuando la pestaña no está visible ---------- */
    const alCambiarVisibilidad = () => {
      pausado = document.hidden;
      raiz.dataset.pausado = String(pausado);
      animaciones.forEach((a) => (pausado ? a.pause() : a.play()));
    };
    alCambiarVisibilidad();
    document.addEventListener("visibilitychange", alCambiarVisibilidad);

    return () => {
      document.removeEventListener("visibilitychange", alCambiarVisibilidad);
      temporizadores.forEach((id) => window.clearTimeout(id));
      animaciones.forEach((a) => a.cancel());
    };
  }, []);

  const estilo = (v: Record<string, string>) => v as React.CSSProperties;

  return (
    <div ref={capa} className={styles.capa} aria-hidden="true" data-pausado="false">
      {DESTELLOS.map((d, i) => (
        <span
          key={`d${i}`}
          className={styles.destello}
          style={estilo({ left: `${d.x}%`, top: `${d.y}%`, "--ret": `${d.ret}s` })}
        />
      ))}

      {PETALOS.map((p, i) => (
        <span
          key={`p${i}`}
          className={styles.petalo}
          style={estilo({ left: `${p.x}%`, "--dur": `${p.dur}s`, "--ret": `${p.ret}s`, "--tam": `${p.tam}px` })}
        >
          <span />
        </span>
      ))}

      {MARIPOSAS.map((m, i) => (
        <span
          key={`m${i}`}
          className={styles.mariposa}
          style={estilo({ left: `${m.x}%`, "--dur": `${m.dur}s`, "--ret": `${m.ret}s`, "--tam": `${m.tam}px` })}
        >
          <span className={styles.vaiven}>
            <Mariposa color={m.color} />
          </span>
        </span>
      ))}
    </div>
  );
}
