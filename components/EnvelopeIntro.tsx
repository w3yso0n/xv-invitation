"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import styles from "./EnvelopeIntro.module.css";

type Fase = "cerrado" | "abriendo" | "saliendo" | "terminado";

type Props = {
  /** Texto del sello de cera */
  sello?: string;
  /** Contenido de la tarjeta que sale del sobre */
  tarjeta?: ReactNode;
  /** Texto bajo el sobre */
  titulo?: string;
  /** Indicación para el usuario */
  indicacion?: string;
  /**
   * Se ejecuta en el mismo toque que abre el sobre.
   * Aquí es donde se debe llamar audio.play() para que el navegador lo permita.
   */
  alAbrir?: () => void;
  /** Se ejecuta cuando la portada ya desapareció por completo */
  alTerminar?: () => void;
  /** Si es true, no vuelve a mostrar el sobre en la misma sesión del navegador */
  omitirSiYaSeVio?: boolean;
};

// Duraciones en ms; deben coincidir con las transiciones del CSS
const TIEMPO_ANIMACION = 2100; // sello + solapa + tarjeta
const TIEMPO_SALIDA = 800; // desvanecido de la portada
const CLAVE_SESION = "xv-sobre-abierto";

export default function EnvelopeIntro({
  sello = "XV",
  tarjeta,
  titulo = "Estás invitado",
  indicacion = "Toca para abrir",
  alAbrir,
  alTerminar,
  omitirSiYaSeVio = false,
}: Props) {
  const [fase, setFase] = useState<Fase>("cerrado");
  const temporizadores = useRef<number[]>([]);

  // Bloquea el scroll mientras la portada está visible
  useEffect(() => {
    const visible = fase === "cerrado" || fase === "abriendo";
    document.documentElement.classList.toggle(styles.bloqueado, visible);
    return () => document.documentElement.classList.remove(styles.bloqueado);
  }, [fase]);

  // Salta la animación si ya se abrió en esta sesión
  useEffect(() => {
    if (!omitirSiYaSeVio) return;
    try {
      if (sessionStorage.getItem(CLAVE_SESION)) setFase("terminado");
    } catch {
      /* sessionStorage no disponible (modo privado en algunos navegadores) */
    }
  }, [omitirSiYaSeVio]);

  useEffect(() => {
    const ids = temporizadores.current;
    return () => ids.forEach((id) => window.clearTimeout(id));
  }, []);

  const abrir = useCallback(() => {
    if (fase !== "cerrado") return;

    // Se llama de forma síncrona para conservar el gesto del usuario (audio)
    alAbrir?.();

    const reducido = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const animacion = reducido ? 0 : TIEMPO_ANIMACION;
    const salida = reducido ? 400 : TIEMPO_SALIDA;

    setFase("abriendo");
    try {
      sessionStorage.setItem(CLAVE_SESION, "1");
    } catch {
      /* sin sessionStorage no pasa nada */
    }

    temporizadores.current.push(
      window.setTimeout(() => setFase("saliendo"), animacion),
      window.setTimeout(() => {
        setFase("terminado");
        alTerminar?.();
      }, animacion + salida),
    );
  }, [fase, alAbrir, alTerminar]);

  if (fase === "terminado") return null;

  return (
    <div className={styles.portada} data-fase={fase}>
      <button
        type="button"
        className={styles.boton}
        onClick={abrir}
        aria-label={`${titulo}. ${indicacion}`}
        disabled={fase !== "cerrado"}
      >
        <div className={styles.flotar}>
          <div className={styles.sobre} aria-hidden="true">
            <div className={styles.fondo} />
            <div className={styles.tarjeta}>
              {tarjeta ?? <span className={styles.tarjetaTexto}>{sello}</span>}
            </div>
            <div className={styles.bolsa} />
            <div className={styles.solapa} />
            <div className={styles.sello}>
              <span>{sello}</span>
            </div>
          </div>
        </div>

        <span className={styles.titulo}>{titulo}</span>
        <span className={styles.indicacion}>{indicacion}</span>
      </button>
    </div>
  );
}
