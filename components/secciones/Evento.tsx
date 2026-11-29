import { CONFIG, type Lugar } from "@/lib/config";
import { enlaceGoogleMaps, enlaceMapaEmbebido } from "@/lib/utilidades";
import { Pin, Reloj } from "../Iconos";
import Revelar from "../Revelar";

type Variante = "misa" | "recepcion";

function Fondo({ variante, foto }: { variante: Variante; foto?: string }) {
  if (variante === "misa") {
    return (
      <div className="fondo">
        <div className="fondo-foto" style={{ backgroundImage: `url(${foto || CONFIG.portada})` }} />
        <div className="fondo-velo" />
      </div>
    );
  }
  return (
    <div className="fondo burbujas" aria-hidden="true">
      <span /><span /><span /><span /><span /><span /><span />
    </div>
  );
}

/** Tarjeta de la misa o de la recepción */
export default function Evento({ lugar, variante }: { lugar: Lugar; variante: Variante }) {
  return (
    <Revelar id={variante} className={`evento-${variante}`} fondo={<Fondo variante={variante} foto={lugar.foto} />}>
      <h2 className="evento-titulo">{lugar.titulo}</h2>
      {lugar.foto && (
        // eslint-disable-next-line @next/next/no-img-element
        <img className="foto-arco foto-arco-evento" src={lugar.foto} alt={`${CONFIG.nombre} · ${lugar.titulo}`} loading="lazy" />
      )}
      <div className="tarjeta-vidrio">
        <p className="evento-hora"><Reloj />{lugar.hora}</p>
        <p className="evento-lugar">{lugar.nombre}</p>
        <p className="evento-fecha">{CONFIG.fechaTexto}</p>
        <p className="evento-direccion">{lugar.direccion}</p>
        <div className="evento-mapa">
          <iframe
            src={enlaceMapaEmbebido(lugar)}
            title={`Mapa: ${lugar.nombre}`}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>
        <a className="boton boton-dorado" href={enlaceGoogleMaps(lugar)} target="_blank" rel="noopener noreferrer">
          <Pin />
          {CONFIG.textos.verMapa}
        </a>
      </div>
      {lugar.mensaje && <p className="evento-mensaje">{lugar.mensaje}</p>}
    </Revelar>
  );
}
