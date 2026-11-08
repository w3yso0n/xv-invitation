import Invitacion from "@/components/Invitacion";
import Hero from "@/components/secciones/Hero";
import TarjetaInvitado from "@/components/secciones/TarjetaInvitado";
import Retrato from "@/components/secciones/Retrato";
import Frase from "@/components/secciones/Frase";
import Padres from "@/components/secciones/Padres";
import CuentaRegresiva from "@/components/secciones/CuentaRegresiva";
import Cronograma from "@/components/secciones/Cronograma";
import Ubicacion from "@/components/secciones/Ubicacion";
import Vestimenta from "@/components/secciones/Vestimenta";
import Galeria from "@/components/secciones/Galeria";
import Regalos from "@/components/secciones/Regalos";
import Rsvp from "@/components/secciones/Rsvp";
import Calendario from "@/components/secciones/Calendario";
import Pie from "@/components/secciones/Pie";

/**
 * Página principal (componente de servidor).
 * <Invitacion> muestra el sobre encima; las secciones se renderizan detrás.
 */
export default function Page() {
  return (
    <Invitacion>
      <main className="contenido">
        <Hero />
        <TarjetaInvitado />
        <Retrato />
        <Frase />
        <Padres />
        <CuentaRegresiva />
        <Cronograma />
        <Ubicacion />
        <Vestimenta />
        <Galeria />
        <Regalos />
        <Rsvp />
        <Calendario />
        <Pie />
      </main>
    </Invitacion>
  );
}
