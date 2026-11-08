import { CONFIG } from "@/lib/config";
import Revelar from "../Revelar";
import styles from "./Pie.module.css";

export default function Pie() {
  return (
    <footer>
      <Revelar className={styles.pie}>
        <p className={`${styles.esperamos} texto-degradado`}>{CONFIG.textos.pie.teEsperamos}</p>
        <span className={styles.adorno} aria-hidden="true">✦ ✦ ✦</span>
        <p className={styles.firma}>{CONFIG.familiaFirma}</p>
        <p className={styles.fecha}>{CONFIG.fechaCorta}</p>
      </Revelar>
    </footer>
  );
}
