import Image from "next/image";
import { CONFIG } from "@/lib/config";
import { enlaceGoogleMaps, enlaceWaze } from "@/lib/utilidades";
import Revelar from "../Revelar";
import Titulo from "../Titulo";
import Mapa from "./Mapa";
import styles from "./Ubicacion.module.css";

export default function Ubicacion() {
  const { lugar, textos } = CONFIG;
  const t = textos.ubicacion;
  return (
    <Revelar>
      <Titulo>{t.titulo}</Titulo>
      <div className={`tarjeta ${styles.tarjeta}`}>
        {lugar.foto && (
          <div className={styles.foto}>
            <Image src={lugar.foto} alt={t.fotoAlt} fill sizes="(max-width: 560px) 90vw, 520px" />
          </div>
        )}

        <h3 className={styles.nombre}>{lugar.nombre}</h3>
        <p className={styles.direccion}>{lugar.direccion}</p>
        {lugar.mismoLugar && <p className={styles.nota}>{t.mismoLugar}</p>}

        <Mapa />

        <div className="botones">
          <a className="boton" href={enlaceGoogleMaps()} target="_blank" rel="noopener noreferrer">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
              <path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z" />
              <circle cx="12" cy="9.5" r="2.5" />
            </svg>
            {t.googleMaps}
          </a>
          <a className="boton" href={enlaceWaze()} target="_blank" rel="noopener noreferrer">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
              <path d="M4 15.5c-1.2-.4-1.6-1.5-1-2.5 0-5 4-9 9-9s9 4 9 9-4 7-8 7H9.5" />
              <circle cx="8" cy="19" r="1.8" />
              <circle cx="16" cy="19" r="1.8" />
              <path d="M9 10.5h.01M15 10.5h.01M9.5 13.5c1.4 1.2 3.6 1.2 5 0" strokeLinecap="round" />
            </svg>
            {t.waze}
          </a>
        </div>
      </div>
    </Revelar>
  );
}
