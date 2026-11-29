import { CONFIG } from "@/lib/config";
import { Ondas } from "../Ondas";
import { Ornamento } from "../Titulo";
import CuentaRegresiva from "./CuentaRegresiva";

/** Portada editorial: foto + nombre + mensaje de bienvenida, con la cuenta regresiva flotando debajo */
export default function Hero() {
  return (
    <header className="hero">
      <div className="hero-grid">
        <div className="hero-foto">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={CONFIG.portada} alt={`${CONFIG.nombre} en su sesión de XV años`} />
        </div>
        <div className="hero-panel">
          <div className="fondo fondo-papel" />
          <p className="hero-fecha">{CONFIG.fechaCorta}</p>
          <h2 className="hero-nombre">
            <span className="marca-agua" aria-hidden="true">XV</span>
            {CONFIG.nombre}
          </h2>
          <p className="hero-subtitulo">Mis XV años</p>
          <Ornamento />
          <blockquote className="hero-cita">
            <span className="comilla" aria-hidden="true">“</span>
            <p className="parrafo-serif">{CONFIG.bienvenida}</p>
          </blockquote>
        </div>
        <Ondas />
      </div>
      <CuentaRegresiva />
    </header>
  );
}
