"use client";

import { useId, useState } from "react";
import { CONFIG } from "@/lib/config";
import BotonCopiar from "../BotonCopiar";
import styles from "./Regalos.module.css";

export default function DatosTransferencia() {
  const [visible, setVisible] = useState(false);
  const id = useId();
  const { regalos, textos } = CONFIG;
  const t = textos.regalos;

  return (
    <>
      <button
        type="button"
        className="boton"
        aria-expanded={visible}
        aria-controls={id}
        onClick={() => setVisible((v) => !v)}
      >
        {visible ? t.ocultarDatos : t.verDatos}
      </button>

      <div id={id} className={styles.desplegable} hidden={!visible}>
        <dl className={styles.datos}>
          {regalos.banco && (
            <div>
              <dt>{t.banco}</dt>
              <dd>{regalos.banco}</dd>
            </div>
          )}
          {regalos.titular && (
            <div>
              <dt>{t.titular}</dt>
              <dd>{regalos.titular}</dd>
            </div>
          )}
          <div>
            <dt>{t.clabe}</dt>
            <dd className={styles.clabe}>{regalos.clabe}</dd>
          </div>
        </dl>
        <BotonCopiar texto={regalos.clabe.replace(/\s/g, "")} etiquetaAccesible={`${textos.copiar} ${t.clabe}`} />
      </div>
    </>
  );
}
