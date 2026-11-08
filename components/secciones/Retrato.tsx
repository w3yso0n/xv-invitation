import Image from "next/image";
import { CONFIG } from "@/lib/config";
import Revelar from "../Revelar";
import styles from "./Retrato.module.css";

export default function Retrato() {
  if (!CONFIG.retrato) return null;
  return (
    <Revelar etiqueta={CONFIG.textos.retratoAlt}>
      <div className={styles.flotar}>
        <div className={styles.marco}>
          <Image
            src={CONFIG.retrato}
            alt={CONFIG.textos.retratoAlt}
            fill
            priority={false}
            sizes="(max-width: 560px) 78vw, 420px"
            className={styles.foto}
          />
        </div>
      </div>
    </Revelar>
  );
}
