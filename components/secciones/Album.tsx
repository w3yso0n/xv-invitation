import { CONFIG } from "@/lib/config";
import { Camara } from "../Iconos";
import Revelar from "../Revelar";
import Titulo from "../Titulo";

/** Carpeta de Google Drive donde los invitados comparten sus fotos */
export default function Album() {
  const t = CONFIG.textos.drive;
  return (
    <Revelar id="album" className="seccion-beige">
      <Titulo>{t.titulo}</Titulo>
      <div className="tarjeta-vidrio">
        <Camara className="sobres-icono" />
        <p className="parrafo-serif">{t.texto}</p>
        <div className="botones album-acciones">
          {CONFIG.drive ? (
            <a className="boton boton-dorado" href={CONFIG.drive} target="_blank" rel="noopener noreferrer">
              {t.boton}
            </a>
          ) : (
            <p className="texto-suave">{t.pronto}</p>
          )}
        </div>
        {CONFIG.hashtag && <p className="album-hashtag">{CONFIG.hashtag}</p>}
      </div>
    </Revelar>
  );
}
