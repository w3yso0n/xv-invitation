import { CONFIG } from "@/lib/config";
import Revelar from "../Revelar";
import Titulo from "../Titulo";
import styles from "./Vestimenta.module.css";

export default function Vestimenta() {
  const { vestimenta, textos } = CONFIG;
  return (
    <Revelar>
      <Titulo>{textos.vestimenta.titulo}</Titulo>
      <div className={`tarjeta ${styles.tarjeta}`}>
        {/* Ilustración lineal de traje y vestido */}
        <svg className={styles.ilustracion} viewBox="0 0 120 70" fill="none" aria-hidden="true">
          <path d="M22 10l8 6 8-6 6 4-4 46H20l-4-46z" />
          <path d="M30 16v44M24 10l6 14 6-14" />
          <path d="M28 18l2 2 2-2-2-2z" />
          <path d="M84 8c0 6 3 10 6 12-8 6-18 24-20 42h40c-2-18-12-36-20-42 3-2 6-6 6-12" />
          <path d="M90 20c-2 0-4 0-6 0M78 40c8 3 16 3 24 0" />
        </svg>
        <p className={styles.tipo}>{vestimenta.tipo}</p>
        {vestimenta.nota && <p className={styles.nota}>{vestimenta.nota}</p>}

        {vestimenta.colores.length > 0 && (
          <>
            <p className={styles.reservado}>{textos.vestimenta.reservado}</p>
            <ul className={styles.colores}>
              {vestimenta.colores.map((c) => (
                <li key={c} style={{ background: c }}>
                  <span className="sr-only">{c}</span>
                </li>
              ))}
            </ul>
          </>
        )}
      </div>
    </Revelar>
  );
}
