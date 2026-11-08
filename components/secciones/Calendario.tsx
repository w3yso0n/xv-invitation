"use client";

import { CONFIG } from "@/lib/config";
import { contenidoIcs, enlaceGoogleCalendar } from "@/lib/utilidades";
import BotonCopiar from "../BotonCopiar";
import Revelar from "../Revelar";
import Titulo from "../Titulo";
import styles from "./Calendario.module.css";

/** URL de la invitación sin parámetros personales */
function urlInvitacion() {
  return CONFIG.urlSitio || window.location.origin;
}

/** Nombre de archivo seguro, por ejemplo "xv-miguelito.ics" */
function nombreArchivo() {
  const base = CONFIG.nombre
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
  return `xv-${base || "invitacion"}.ics`;
}

/** Genera el archivo .ics en el navegador y lo descarga */
function descargarIcs() {
  const blob = new Blob([contenidoIcs(urlInvitacion())], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = nombreArchivo();
  document.body.appendChild(a);
  a.click();
  a.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export default function Calendario() {
  const t = CONFIG.textos.calendario;
  return (
    <Revelar>
      <Titulo>{t.titulo}</Titulo>
      <div className={`tarjeta ${styles.tarjeta}`}>
        <p className={styles.fecha}>{CONFIG.fechaTexto}</p>
        <div className="botones">
          <a className="boton" href={enlaceGoogleCalendar(CONFIG.urlSitio)} target="_blank" rel="noopener noreferrer">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
              <rect x="3.5" y="5" width="17" height="15" rx="2" />
              <path d="M3.5 10h17M8 3v4M16 3v4" />
            </svg>
            {t.google}
          </a>
          <button type="button" className="boton boton-claro" onClick={descargarIcs}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
              <path d="M12 4v11M7 10l5 5 5-5M5 20h14" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            {t.ics}
          </button>
        </div>

        {CONFIG.hashtag && (
          <div className={styles.hashtag}>
            <p className={styles.etiqueta}>{t.hashtagTexto}</p>
            <p className={styles.valor}>{CONFIG.hashtag}</p>
            <BotonCopiar texto={CONFIG.hashtag} etiquetaAccesible={`${CONFIG.textos.copiar} ${CONFIG.hashtag}`} />
          </div>
        )}
      </div>
    </Revelar>
  );
}
