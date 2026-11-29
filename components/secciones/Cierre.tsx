import { CONFIG } from "@/lib/config";
import { Ondas } from "../Ondas";

export default function Cierre() {
  return (
    <footer className="cierre">
      {CONFIG.fotos.cierreFondo && (
        <div className="cierre-fondo" style={{ backgroundImage: `url(${CONFIG.fotos.cierreFondo})` }} aria-hidden="true" />
      )}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="cierre-foto" src={CONFIG.fotos.cierre || CONFIG.portada} alt="" loading="lazy" />
      <p className="eyebrow cierre-eyebrow">Mis XV años</p>
      <h2 className="cierre-nombre texto-oro">{CONFIG.nombre}</h2>
      <p className="cierre-texto">{CONFIG.cierre}</p>
      <p className="cierre-dato">{CONFIG.fechaTexto}</p>
      <Ondas className="ondas cierre-ondas" />
    </footer>
  );
}
