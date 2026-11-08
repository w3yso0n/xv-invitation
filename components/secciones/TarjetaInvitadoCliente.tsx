"use client";

import { CONFIG } from "@/lib/config";
import { rellenar } from "@/lib/utilidades";
import { useInvitado } from "@/hooks/useInvitado";
import styles from "./TarjetaInvitado.module.css";

const t = CONFIG.textos.tarjeta;

export function SaludoGenerico() {
  return <p className={styles.generico}>{t.saludoGenerico}</p>;
}

export default function TarjetaInvitadoCliente() {
  const { familia, lugares } = useInvitado();

  if (!familia) return <SaludoGenerico />;

  return (
    <>
      <p className={styles.etiqueta}>{t.conCarino}</p>
      <p className={styles.familia}>{familia}</p>
      {lugares !== null && (
        <>
          <span className={styles.separador} aria-hidden="true">✦</span>
          <p className={styles.lugares}>
            {rellenar(lugares === 1 ? t.lugaresUno : t.lugaresVarios, { n: lugares })}
          </p>
        </>
      )}
    </>
  );
}
