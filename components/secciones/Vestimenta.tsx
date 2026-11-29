import { CONFIG } from "@/lib/config";
import { Traje, Vestido } from "../Iconos";
import Revelar from "../Revelar";
import Titulo from "../Titulo";

export default function Vestimenta() {
  const { tipo, nota, colores } = CONFIG.vestimenta;
  const t = CONFIG.textos.vestimenta;
  return (
    <Revelar id="vestimenta" fondo={<div className="fondo fondo-papel" />}>
      <Titulo>{t.titulo}</Titulo>
      <div className="tarjeta">
        <div className="vestimenta-iconos">
          <Vestido />
          <Traje />
        </div>
        <p className="vestimenta-tipo">{tipo}</p>
        <div className="reservado">
          <span className="eyebrow">{t.reservado}</span>
          <div className="colores" aria-hidden="true">
            {colores.map((c) => (
              <span key={c} style={{ background: c }} />
            ))}
          </div>
          <p>{nota}</p>
        </div>
      </div>
    </Revelar>
  );
}
