import { CONFIG } from "@/lib/config";
import Revelar from "../Revelar";
import Titulo from "../Titulo";

export default function Historia() {
  const parrafos = CONFIG.historia.split(/\n\s*\n/);
  return (
    <Revelar id="historia" className="historia" fondo={<div className="fondo fondo-papel" />}>
      <span className="eyebrow">Quince años de recuerdos</span>
      <Titulo>{CONFIG.textos.historia.titulo}</Titulo>
      <div className="tarjeta">
        {parrafos.map((p) => (
          <p key={p.slice(0, 24)} className="parrafo-serif">{p}</p>
        ))}
        <p className="firma texto-oro">{CONFIG.nombre}</p>
      </div>
    </Revelar>
  );
}
