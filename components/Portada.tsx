"use client";

import { useRef, useState } from "react";
import { CONFIG } from "@/lib/config";

type Props = {
  /** Se ejecuta cuando la persona entra; sirve para habilitar el scroll y las animaciones */
  alEntrar: () => void;
};

const t = CONFIG.textos.entrada;

/**
 * Pantalla de entrada: foto de la quinceañera a pantalla completa,
 * "Mis XV años · Nathaly" y la opción de entrar con o sin música.
 */
export default function Portada({ alEntrar }: Props) {
  const audio = useRef<HTMLAudioElement>(null);
  const [visible, setVisible] = useState(true);
  const [entro, setEntro] = useState(false);
  const [sonando, setSonando] = useState(false);

  const reproducir = () => {
    const a = audio.current;
    if (!a) return;
    a.volume = 0.6;
    a.play().catch(() => setSonando(false));
  };

  // Se llama dentro del toque del usuario, por eso el navegador permite reproducir
  const entrar = (conMusica: boolean) => {
    if (conMusica) reproducir();
    setVisible(false);
    setEntro(true);
    window.scrollTo(0, 0);
    alEntrar();
  };

  const alternar = () => {
    if (audio.current?.paused) reproducir();
    else audio.current?.pause();
  };

  return (
    <>
      <div className={`portada${visible ? "" : " oculta"}`} role="dialog" aria-modal={visible} aria-label={`Mis XV años · ${CONFIG.nombre}`} aria-hidden={!visible}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="portada-foto" src={CONFIG.portada} alt="" fetchPriority="high" />
        <div className="portada-velo" />
        <div className="portada-contenido">
          <p className="portada-eyebrow">{t.eyebrow}</p>
          <h1 className="portada-nombre texto-oro">{CONFIG.nombre}</h1>
          <p className="portada-fecha">{CONFIG.fechaCorta}</p>
          <div className="portada-caja">
            {CONFIG.musica && <p>{t.instruccion}</p>}
            <div className="botones">
              {CONFIG.musica ? (
                <>
                  <button type="button" className="boton boton-dorado" onClick={() => entrar(true)} tabIndex={visible ? 0 : -1}>
                    {t.conMusica}
                  </button>
                  <button type="button" className="boton boton-claro" onClick={() => entrar(false)} tabIndex={visible ? 0 : -1}>
                    {t.sinMusica}
                  </button>
                </>
              ) : (
                <button type="button" className="boton boton-dorado" onClick={() => entrar(false)} tabIndex={visible ? 0 : -1}>
                  Abrir invitación
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {CONFIG.musica && (
        <>
          <audio
            ref={audio}
            src={CONFIG.musica}
            loop
            preload="none"
            onPlay={() => setSonando(true)}
            onPause={() => setSonando(false)}
          />
          {entro && (
            <button
              type="button"
              className="boton-musica"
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
