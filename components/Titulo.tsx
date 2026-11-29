import { Rombo } from "./Iconos";

/** Título h2 de sección en letra script, con ornamento dorado debajo */
export default function Titulo({ children, id }: { children: React.ReactNode; id?: string }) {
  return (
    <>
      <h2 className="titulo-seccion" id={id}>{children}</h2>
      <Ornamento />
    </>
  );
}

export function Ornamento() {
  return (
    <div className="ornamento" aria-hidden="true">
      <Rombo />
    </div>
  );
}
