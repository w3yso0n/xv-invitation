"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { CONFIG } from "@/lib/config";
import Revelar from "../Revelar";
import Titulo from "../Titulo";
import styles from "./Galeria.module.css";

const FOTOS = CONFIG.galeria;
const alt = (i: number) => `${CONFIG.textos.galeria.altFoto} (${i + 1} de ${FOTOS.length})`;

export default function Galeria() {
  const [abierta, setAbierta] = useState<number | null>(null);
  const miniaturas = useRef<(HTMLButtonElement | null)[]>([]);

  const ultima = useRef(0);

  const abrir = (i: number) => {
    ultima.current = i;
    setAbierta(i);
  };

  const cambiar = useCallback((i: number) => {
    ultima.current = i;
    setAbierta(i);
  }, []);

  const cerrar = useCallback(() => {
    setAbierta(null);
    // Devuelve el foco a la miniatura de la última foto vista
    window.setTimeout(() => miniaturas.current[ultima.current]?.focus(), 0);
  }, []);

  if (FOTOS.length === 0) return null;

  return (
    <Revelar>
      <Titulo>{CONFIG.textos.galeria.titulo}</Titulo>
      <ul className={styles.cuadricula}>
        {FOTOS.map((src, i) => (
          <li key={src}>
            <button
              type="button"
              ref={(el) => {
                miniaturas.current[i] = el;
              }}
              className={styles.miniatura}
              onClick={() => abrir(i)}
              aria-label={`Ampliar ${alt(i)}`}
            >
              <Image src={src} alt={alt(i)} fill sizes="(max-width: 560px) 46vw, 260px" />
            </button>
          </li>
        ))}
      </ul>

      {/* Se monta en <body> para que ningún transform de la sección afecte al position: fixed */}
      {abierta !== null && createPortal(<Lightbox indice={abierta} cambiar={cambiar} cerrar={cerrar} />, document.body)}
    </Revelar>
  );
}

type PropsLightbox = {
  indice: number;
  cambiar: (i: number) => void;
  cerrar: () => void;
};

function Lightbox({ indice, cambiar, cerrar }: PropsLightbox) {
  const dialogo = useRef<HTMLDivElement>(null);
  const botonCerrar = useRef<HTMLButtonElement>(null);
  const toqueInicio = useRef<{ x: number; y: number } | null>(null);

  const total = FOTOS.length;
  const anterior = useCallback(() => cambiar((indice - 1 + total) % total), [cambiar, indice, total]);
  const siguiente = useCallback(() => cambiar((indice + 1) % total), [cambiar, indice, total]);

  // Bloquea el scroll de la página mientras el lightbox está abierto
  useEffect(() => {
    const html = document.documentElement;
    const anteriorOverflow = html.style.overflow;
    html.style.overflow = "hidden";
    botonCerrar.current?.focus();
    return () => {
      html.style.overflow = anteriorOverflow;
    };
  }, []);

  // Teclado: Esc cierra, flechas cambian de foto y Tab no sale del diálogo
  useEffect(() => {
    const alPresionar = (e: KeyboardEvent) => {
      if (e.key === "Escape") cerrar();
      else if (e.key === "ArrowLeft") anterior();
      else if (e.key === "ArrowRight") siguiente();
      else if (e.key === "Tab" && dialogo.current) {
        const enfocables = dialogo.current.querySelectorAll<HTMLElement>("button");
        const primero = enfocables[0];
        const ultimo = enfocables[enfocables.length - 1];
        if (e.shiftKey && document.activeElement === primero) {
          e.preventDefault();
          ultimo.focus();
        } else if (!e.shiftKey && document.activeElement === ultimo) {
          e.preventDefault();
          primero.focus();
        }
      }
    };
    window.addEventListener("keydown", alPresionar);
    return () => window.removeEventListener("keydown", alPresionar);
  }, [anterior, siguiente, cerrar]);

  // Deslizar con el dedo: horizontal cambia de foto, hacia abajo cierra
  const alTocar = (e: React.TouchEvent) => {
    const t = e.touches[0];
    toqueInicio.current = { x: t.clientX, y: t.clientY };
  };
  const alSoltar = (e: React.TouchEvent) => {
    const inicio = toqueInicio.current;
    toqueInicio.current = null;
    if (!inicio) return;
    const t = e.changedTouches[0];
    const dx = t.clientX - inicio.x;
    const dy = t.clientY - inicio.y;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) {
      if (dx < 0) siguiente();
      else anterior();
    } else if (dy > 90 && Math.abs(dy) > Math.abs(dx)) {
      cerrar();
    }
  };

  return (
    <div
      ref={dialogo}
      className={styles.lightbox}
      role="dialog"
      aria-modal="true"
      aria-label={alt(indice)}
      onClick={(e) => {
        // Tocar el fondo oscuro cierra
        if (e.target === e.currentTarget) cerrar();
      }}
      onTouchStart={alTocar}
      onTouchEnd={alSoltar}
    >
      <figure className={styles.figura}>
        <Image key={FOTOS[indice]} src={FOTOS[indice]} alt={alt(indice)} fill sizes="100vw" className={styles.grande} />
      </figure>

      <p className={styles.contador} aria-live="polite">
        {indice + 1} / {total}
      </p>

      <button ref={botonCerrar} type="button" className={`${styles.control} ${styles.cerrar}`} onClick={cerrar} aria-label="Cerrar">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
      </button>
      {total > 1 && (
        <>
          <button type="button" className={`${styles.control} ${styles.anterior}`} onClick={anterior} aria-label="Foto anterior">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" /></svg>
          </button>
          <button type="button" className={`${styles.control} ${styles.siguiente}`} onClick={siguiente} aria-label="Foto siguiente">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7" /></svg>
          </button>
        </>
      )}
    </div>
  );
}
