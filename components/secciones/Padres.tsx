import { CONFIG } from "@/lib/config";
import Revelar from "../Revelar";
import Titulo from "../Titulo";
import styles from "./Padres.module.css";

function Grupo({ titulo, nombres }: { titulo: string; nombres: string[] }) {
  if (nombres.length === 0) return null;
  return (
    <div className={styles.grupo}>
      <h3 className={styles.subtitulo}>{titulo}</h3>
      <ul className={styles.lista}>
        {nombres.map((n) => (
          <li key={n} className={styles.nombre}>{n}</li>
        ))}
      </ul>
    </div>
  );
}

export default function Padres() {
  const t = CONFIG.textos.padres;
  return (
    <Revelar>
      <Titulo>{t.titulo}</Titulo>
      <div className={`tarjeta ${styles.tarjeta}`}>
        <Grupo titulo={t.subPadres} nombres={CONFIG.padres} />
        <span className={styles.divisor} aria-hidden="true" />
        <Grupo titulo={t.subPadrinos} nombres={CONFIG.padrinos} />
      </div>
    </Revelar>
  );
}
