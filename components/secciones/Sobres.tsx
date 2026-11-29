import { CONFIG } from "@/lib/config";
import { Sobre } from "../Iconos";
import Revelar from "../Revelar";
import Titulo from "../Titulo";

export default function Sobres() {
  return (
    <Revelar id="sobres" className="seccion-beige">
      <Titulo>{CONFIG.textos.sobres.titulo}</Titulo>
      <div className="tarjeta-vidrio">
        <Sobre className="sobres-icono" />
        <p className="parrafo-serif">{CONFIG.sobres}</p>
      </div>
    </Revelar>
  );
}
