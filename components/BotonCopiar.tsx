"use client";

import { useEffect, useRef, useState } from "react";
import { CONFIG } from "@/lib/config";

type Props = {
  texto: string;
  /** Texto del botón; por defecto "Copiar" */
  etiqueta?: string;
  /** Descripción para lectores de pantalla, por ejemplo "Copiar CLABE" */
  etiquetaAccesible?: string;
  className?: string;
};

/** Copia el texto al portapapeles y muestra el aviso "Copiado" durante 2 s */
export default function BotonCopiar({ texto, etiqueta, etiquetaAccesible, className = "boton boton-claro" }: Props) {
  const [copiado, setCopiado] = useState(false);
  const temporizador = useRef<number>(0);

  useEffect(() => () => window.clearTimeout(temporizador.current), []);

  const copiar = async () => {
    try {
      await navigator.clipboard.writeText(texto);
    } catch {
      // Respaldo para navegadores sin acceso al portapapeles
      const area = document.createElement("textarea");
      area.value = texto;
      area.setAttribute("readonly", "");
      area.style.position = "fixed";
      area.style.opacity = "0";
      document.body.appendChild(area);
      area.select();
      document.execCommand("copy");
      area.remove();
    }
    setCopiado(true);
    window.clearTimeout(temporizador.current);
    temporizador.current = window.setTimeout(() => setCopiado(false), 2000);
  };

  return (
    <button type="button" className={className} onClick={copiar} aria-label={etiquetaAccesible}>
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
        {copiado ? (
          <path d="M5 12.5l4.5 4.5L19 7.5" strokeLinecap="round" strokeLinejoin="round" />
        ) : (
          <>
            <rect x="8" y="8" width="12" height="12" rx="2" />
            <path d="M16 8V5.5A1.5 1.5 0 0 0 14.5 4h-9A1.5 1.5 0 0 0 4 5.5v9A1.5 1.5 0 0 0 5.5 16H8" />
          </>
        )}
      </svg>
      <span>{copiado ? CONFIG.textos.copiado : (etiqueta ?? CONFIG.textos.copiar)}</span>
      {/* Aviso para lectores de pantalla */}
      <span className="sr-only" role="status">
        {copiado ? CONFIG.textos.copiado : ""}
      </span>
    </button>
  );
}
