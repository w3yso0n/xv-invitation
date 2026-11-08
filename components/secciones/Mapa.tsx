"use client";

import { useState } from "react";
import { CONFIG } from "@/lib/config";
import { enlaceMapaEmbebido } from "@/lib/utilidades";
import styles from "./Ubicacion.module.css";

/** El iframe de Google Maps solo se carga cuando la persona toca "Ver mapa" */
export default function Mapa() {
  const [visible, setVisible] = useState(false);

  return (
    <div className={styles.mapa}>
      {visible ? (
        <iframe
          src={enlaceMapaEmbebido()}
          title={`Mapa de ${CONFIG.lugar.nombre}`}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
      ) : (
        <button type="button" className={styles.verMapa} onClick={() => setVisible(true)}>
          <span className="boton boton-claro">{CONFIG.textos.ubicacion.verMapa}</span>
        </button>
      )}
      {/* Tinte azul encima del mapa para que combine con la paleta */}
      <span className={styles.tinte} aria-hidden="true" />
    </div>
  );
}
