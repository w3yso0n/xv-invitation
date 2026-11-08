import Image from "next/image";
import { CONFIG } from "@/lib/config";
import Revelar from "../Revelar";
import Titulo from "../Titulo";
import styles from "./Cronograma.module.css";

/**
 * Itinerario en zigzag: una enredadera al centro y los eventos alternados a cada lado.
 * En pantallas angostas el ícono queda encima del texto.
 */
export default function Cronograma() {
  return (
    <Revelar>
      <Titulo>{CONFIG.textos.cronograma.titulo}</Titulo>
      <ol className={styles.lista}>
        {CONFIG.itinerario.map((ev, i) => (
          <li key={`${ev.hora}-${ev.titulo}`} className={`${styles.item} ${i % 2 ? styles.derecha : styles.izquierda}`}>
            <div className={styles.icono}>
              <Image src={ev.icono} alt="" width={88} height={88} sizes="88px" />
            </div>
            <span className={styles.punto} aria-hidden="true" />
            <div className={styles.texto}>
              <p className={styles.hora}>{ev.hora}</p>
              <p className={styles.titulo}>{ev.titulo}</p>
            </div>
          </li>
        ))}
      </ol>
    </Revelar>
  );
}
