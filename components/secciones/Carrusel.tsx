"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { CONFIG } from "@/lib/config";
import { Flecha } from "../Iconos";
import Revelar from "../Revelar";
import Titulo from "../Titulo";

const FOTOS = CONFIG.galeria;
const TOTAL = FOTOS.length;
const INTERVALO = 4500;

/** Distancia circular de la foto i a la activa: 0 = centro, ±1 y ±2 a los lados, "x" = oculta */
function posicion(i: number, activo: number): string {
  let d = i - activo;
  if (d > TOTAL / 2) d -= TOTAL;
  if (d < -TOTAL / 2) d += TOTAL;
  return Math.abs(d) <= 2 ? String(d) : "x";
}

/** Carrusel 3D tipo "coverflow" con visor a pantalla completa */
export default function Carrusel() {
  const [activo, setActivo] = useState(0);
  const [pausa, setPausa] = useState(false);
  const [visor, setVisor] = useState<string | null>(null);
  const xInicio = useRef<number | null>(null);

  const irA = useCallback((i: number) => setActivo(((i % TOTAL) + TOTAL) % TOTAL), []);

  // Avance automático (se pausa con el cursor encima, con el visor abierto o con movimiento reducido)
  useEffect(() => {
    if (pausa || visor || TOTAL < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setTimeout(() => irA(activo + 1), INTERVALO);
    return () => window.clearTimeout(id);
  }, [activo, pausa, visor, irA]);

  useEffect(() => {
    if (!visor) return;
    const cerrar = (e: KeyboardEvent) => e.key === "Escape" && setVisor(null);
    window.addEventListener("keydown", cerrar);
    return () => window.removeEventListener("keydown", cerrar);
  }, [visor]);

  if (TOTAL === 0) return null;
  const alt = CONFIG.textos.galeria.altFoto;

  return (
    <Revelar id="galeria" etiqueta={CONFIG.textos.galeria.titulo} fondo={<div className="fondo fondo-papel" />}>
      <Titulo>{CONFIG.textos.galeria.titulo}</Titulo>
      <div
        className="carrusel"
        onMouseEnter={() => setPausa(true)}
        onMouseLeave={() => setPausa(false)}
        onTouchStart={(e) => (xInicio.current = e.touches[0].clientX)}
        onTouchEnd={(e) => {
          if (xInicio.current === null) return;
          const dx = e.changedTouches[0].clientX - xInicio.current;
          if (dx > 40) irA(activo - 1);
          else if (dx < -40) irA(activo + 1);
          xInicio.current = null;
        }}
      >
        <div className="carrusel-pista">
          {FOTOS.map((src, i) => {
            const pos = posicion(i, activo);
            return (
              <button
                key={src}
                type="button"
                className="carrusel-foto"
                data-pos={pos}
                tabIndex={pos === "0" ? 0 : -1}
                aria-hidden={pos !== "0"}
                aria-label={pos === "0" ? `Ampliar foto ${i + 1}` : undefined}
                onClick={() => (pos === "0" ? setVisor(src) : irA(i))}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={src} alt={`${alt} ${i + 1}`} loading="lazy" />
              </button>
            );
          })}
        </div>
        {TOTAL > 1 && (
          <>
            <button type="button" className="carrusel-flecha anterior" onClick={() => irA(activo - 1)} aria-label="Foto anterior">
              <Flecha izquierda />
            </button>
            <button type="button" className="carrusel-flecha siguiente" onClick={() => irA(activo + 1)} aria-label="Foto siguiente">
              <Flecha />
            </button>
          </>
        )}
      </div>
      {TOTAL > 1 && (
        <div className="carrusel-puntos">
          {FOTOS.map((src, i) => (
            <button
              key={src}
              type="button"
              aria-label={`Ir a la foto ${i + 1}`}
              aria-current={i === activo}
              onClick={() => irA(i)}
            />
          ))}
        </div>
      )}

      {visor && (
        <div className="visor" role="dialog" aria-modal="true" aria-label="Foto ampliada" onClick={() => setVisor(null)}>
          <button type="button" className="visor-cerrar" aria-label="Cerrar" onClick={() => setVisor(null)} autoFocus>
            ×
          </button>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={visor} alt={alt} onClick={(e) => e.stopPropagation()} />
        </div>
      )}
    </Revelar>
  );
}
