"use client";

import { useCallback, useEffect, useState, type ReactNode } from "react";
import Portada from "./Portada";

/**
 * Envuelve la página: muestra la portada encima y, al entrar,
 * agrega la clase "abierta" a <html> (habilita el scroll).
 * El contenido (children) llega desde el servidor y se renderiza detrás.
 */
export default function Invitacion({ children }: { children: ReactNode }) {
  const [abierta, setAbierta] = useState(false);

  useEffect(() => {
    document.documentElement.classList.toggle("abierta", abierta);
  }, [abierta]);

  const alEntrar = useCallback(() => setAbierta(true), []);

  return (
    <>
      <Portada alEntrar={alEntrar} />
      {children}
    </>
  );
}
