"use client";

import { useRef, useState } from "react";
import EnvelopeIntro from "./EnvelopeIntro";
import styles from "./IntroConMusica.module.css";

type Props = {
  nombre: string;
  fecha: string;
  /** Ruta del audio dentro de /public, por ejemplo "/musica.mp3". Opcional */
  musica?: string;
  /** Texto del sello de cera */
  sello?: string;
  /** Texto pequeño sobre el nombre en la tarjeta del sobre */
  eyebrow?: string;
  /** Texto bajo el sobre */
  titulo?: string;
  /** Indicación para el usuario */
  indicacion?: string;
  /** Se ejecuta cuando la portada ya desapareció; sirve para iniciar las animaciones de la página */
  alTerminar?: () => void;
};

export default function IntroConMusica({
  nombre,
  fecha,
  musica,
  sello = "XV",
  eyebrow = "Mis quince años",
  titulo,
  indicacion,
  alTerminar,
}: Props) {
  const audio = useRef<HTMLAudioElement>(null);
  const [sonando, setSonando] = useState(false);
  const [listo, setListo] = useState(false);

  // Se llama dentro del toque del usuario, por eso el navegador permite reproducir
  const iniciarMusica = () => {
    const a = audio.current;
    if (!a) return;
    a.volume = 0.6;
    a.play().then(() => setSonando(true)).catch(() => setSonando(false));
  };

  const alternar = () => {
    const a = audio.current;
    if (!a) return;
    if (a.paused) {
      a.play().then(() => setSonando(true)).catch(() => {});
    } else {
      a.pause();
      setSonando(false);
    }
  };

  return (
    <>
      <EnvelopeIntro
        sello={sello}
        titulo={titulo}
        indicacion={indicacion}
        alAbrir={musica ? iniciarMusica : undefined}
        alTerminar={() => {
          setListo(true);
          alTerminar?.();
        }}
        tarjeta={
          <>
            <span className={styles.eyebrow}>{eyebrow}</span>
            <span className={styles.nombre}>{nombre}</span>
            <span className={styles.fecha}>{fecha}</span>
          </>
        }
      />

      {musica && (
        <>
          <audio ref={audio} src={musica} loop preload="none" />
          {listo && (
            <button
              type="button"
              className={styles.musica}
              onClick={alternar}
              aria-label={sonando ? "Pausar música" : "Reproducir música"}
              aria-pressed={sonando}
            >
              {sonando ? (
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 5h3v14H7zM14 5h3v14h-3z" /></svg>
              ) : (
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z" /></svg>
              )}
            </button>
          )}
        </>
      )}
    </>
  );
}
