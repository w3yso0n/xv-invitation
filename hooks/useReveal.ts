"use client";

import { useEffect, useRef } from "react";

/**
 * Agrega la clase "in" al elemento la primera vez que entra en pantalla.
 * El elemento debe tener la clase "reveal" (definida en globals.css).
 */
export function useReveal<T extends HTMLElement>(umbral = 0.15) {
  const ref = useRef<T>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // Navegadores sin IntersectionObserver: se muestra de inmediato
    if (!("IntersectionObserver" in window)) {
      el.classList.add("in");
      return;
    }

    const observador = new IntersectionObserver(
      (entradas) => {
        for (const entrada of entradas) {
          if (entrada.isIntersecting) {
            entrada.target.classList.add("in");
            observador.unobserve(entrada.target); // solo una vez
          }
        }
      },
      { threshold: umbral },
    );
    observador.observe(el);
    return () => observador.disconnect();
  }, [umbral]);

  return ref;
}
