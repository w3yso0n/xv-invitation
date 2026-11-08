/** Título h2 de sección con líneas degradadas a los lados */
export default function Titulo({ children, id }: { children: React.ReactNode; id?: string }) {
  return (
    <h2 className="titulo-seccion" id={id}>
      <span>{children}</span>
    </h2>
  );
}
