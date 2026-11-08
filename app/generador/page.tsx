import type { Metadata } from "next";
import { CONFIG } from "@/lib/config";
import { firmaEsperada, sesionValida } from "@/lib/sesion";
import AccesoPin from "./AccesoPin";
import Generador from "./Generador";
import styles from "./generador.module.css";

// Depende de la cookie y de la variable de entorno: se genera en cada visita
export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: `Generador de links · ${CONFIG.nombre}`,
  robots: { index: false, follow: false, nocache: true, googleBot: { index: false, follow: false } },
};

/** Página privada: pide el PIN y, con sesión válida, muestra el generador */
export default async function PaginaGenerador() {
  const configurado = firmaEsperada() !== null;
  const autorizado = configurado && (await sesionValida());

  return (
    <main className={styles.pagina}>
      <h1 className="titulo-seccion">
        <span>Generador de links</span>
      </h1>
      {!configurado ? (
        <p className={`tarjeta ${styles.aviso}`}>
          Falta configurar la variable de entorno <code>GENERADOR_PIN</code>. Revisa el README.
        </p>
      ) : autorizado ? (
        <Generador />
      ) : (
        <AccesoPin />
      )}
    </main>
  );
}
