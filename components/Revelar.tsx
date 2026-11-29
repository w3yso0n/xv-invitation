"use client";

import type { ReactNode } from "react";
import { useReveal } from "@/hooks/useReveal";

type Props = {
  children: ReactNode;
  className?: string;
  /** id para enlaces internos */
  id?: string;
  /** Etiqueta accesible de la sección */
  etiqueta?: string;
  /** Capas de fondo que van detrás del contenido */
  fondo?: ReactNode;
};

/**
 * Sección que aparece al hacer scroll.
 * Permite que las secciones sigan siendo componentes de servidor:
 * solo esta envoltura necesita JavaScript.
 */
export default function Revelar({ children, className = "", id, etiqueta, fondo }: Props) {
  const ref = useReveal<HTMLElement>();
  return (
    <section ref={ref} id={id} aria-label={etiqueta} className={`seccion reveal ${className}`.trim()}>
      {fondo}
      <div className="contenedor">{children}</div>
    </section>
  );
}
