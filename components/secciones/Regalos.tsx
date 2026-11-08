import { CONFIG } from "@/lib/config";
import Revelar from "../Revelar";
import Titulo from "../Titulo";
import DatosTransferencia from "./DatosTransferencia";
import styles from "./Regalos.module.css";

export default function Regalos() {
  const { regalos, textos } = CONFIG;
  return (
    <Revelar>
      <Titulo>{textos.regalos.titulo}</Titulo>
      <div className={`tarjeta ${styles.tarjeta}`}>
        {/* Sobre con corazón */}
        <svg className={styles.icono} viewBox="0 0 64 48" fill="none" aria-hidden="true">
          <rect x="4" y="6" width="56" height="38" rx="4" />
          <path d="M4 10l28 20 28-20" />
          <path d="M32 24c-3-4-9-2-7 3 1 2 7 6 7 6s6-4 7-6c2-5-4-7-7-3z" />
        </svg>
        <p className={styles.texto}>{regalos.texto}</p>
        {/* Si no hay CLABE, no se muestra la transferencia */}
        {regalos.clabe && <DatosTransferencia />}
      </div>
    </Revelar>
  );
}
