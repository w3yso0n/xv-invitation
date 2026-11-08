import { Suspense } from "react";
import Revelar from "../Revelar";
import TarjetaInvitadoCliente, { SaludoGenerico } from "./TarjetaInvitadoCliente";
import styles from "./TarjetaInvitado.module.css";

/**
 * Tarjeta con el nombre de la familia.
 * El Suspense permite que el resto de la página se genere de forma estática;
 * mientras se leen los parámetros se muestra el saludo genérico.
 */
export default function TarjetaInvitado() {
  return (
    <Revelar id="invitado" className={styles.seccion}>
      <div className={`tarjeta ${styles.tarjeta}`}>
        <Suspense fallback={<SaludoGenerico />}>
          <TarjetaInvitadoCliente />
        </Suspense>
      </div>
    </Revelar>
  );
}
