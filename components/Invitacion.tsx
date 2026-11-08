"use client";

import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";
import { CONFIG } from "@/lib/config";
import IntroConMusica from "./IntroConMusica";
import Ambiente from "./Ambiente";

/** Indica si el sobre ya se abrió. Lo leen los componentes que esperan a la portada */
const ContextoApertura = createContext(false);

export function useSobreAbierto() {
  return useContext(ContextoApertura);
}

/**
 * Envuelve la página: muestra el sobre, y cuando termina
 * agrega la clase "abierta" a <html> y monta los efectos ambientales.
 * El contenido (children) llega desde el servidor y se renderiza detrás del sobre.
 */
export default function Invitacion({ children }: { children: ReactNode }) {
  const [abierta, setAbierta] = useState(false);

  useEffect(() => {
    document.documentElement.classList.toggle("abierta", abierta);
  }, [abierta]);

  const alTerminar = useCallback(() => setAbierta(true), []);

  return (
    <ContextoApertura.Provider value={abierta}>
      <IntroConMusica
        nombre={CONFIG.nombre}
        fecha={CONFIG.fechaCorta}
        sello={CONFIG.sello}
        eyebrow={CONFIG.textos.sobre.eyebrow}
        titulo={CONFIG.textos.sobre.titulo}
        indicacion={CONFIG.textos.sobre.indicacion}
        musica={CONFIG.musica || undefined}
        alTerminar={alTerminar}
      />
      {abierta && <Ambiente />}
      {children}
    </ContextoApertura.Provider>
  );
}
