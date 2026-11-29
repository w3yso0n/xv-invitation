import { Fragment } from "react";
import { CONFIG } from "@/lib/config";
import Revelar from "../Revelar";
import Titulo from "../Titulo";

function Nombres({ lista }: { lista: string[] }) {
  return (
    <p className="bendicion-nombres">
      {lista.map((n, i) => (
        <Fragment key={n}>
          {i > 0 && <span className="y">&amp;</span>}
          {n}
        </Fragment>
      ))}
    </p>
  );
}

/** Padres y padrinos. Si una lista está vacía, su columna se oculta */
export default function Bendicion() {
  const t = CONFIG.textos.padres;
  const grupos = [
    { titulo: t.subPadres, lista: CONFIG.padres },
    { titulo: t.subPadrinos, lista: CONFIG.padrinos },
  ].filter((g) => g.lista.length > 0);
  if (grupos.length === 0) return null;

  return (
    <Revelar id="bendicion" className="seccion-beige">
      <Titulo>{t.titulo}</Titulo>
      <div className="tarjeta bendicion">
        {grupos.map((g, i) => (
          <Fragment key={g.titulo}>
            {i > 0 && <div className="bendicion-linea" aria-hidden="true" />}
            <div className="bendicion-col">
              <span className="eyebrow">{g.titulo}</span>
              <Nombres lista={g.lista} />
            </div>
          </Fragment>
        ))}
      </div>
    </Revelar>
  );
}
