import { CONFIG } from "@/lib/config";
import Revelar from "../Revelar";
import styles from "./Frase.module.css";

/**
 * Frase corta y oración colapsable.
 * Usa <details> para que el colapsable funcione sin JavaScript.
 */
export default function Frase() {
  return (
    <Revelar>
      <div className={styles.estrellas} aria-hidden="true">
        <span>✦</span>
        <span>✦</span>
        <span>✦</span>
      </div>

      <blockquote className={styles.frase}>{CONFIG.frase}</blockquote>

      {CONFIG.oracion && (
        <details className={styles.oracion}>
          <summary className="boton boton-claro">
            <span className={styles.abrir}>{CONFIG.textos.frase.leerCompleta}</span>
            <span className={styles.cerrar}>{CONFIG.textos.frase.ocultar}</span>
          </summary>
          <p className={styles.texto}>{CONFIG.oracion}</p>
        </details>
      )}
    </Revelar>
  );
}
