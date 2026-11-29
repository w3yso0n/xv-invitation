import { CONFIG } from "@/lib/config";
import Invitacion from "@/components/Invitacion";
import Divisor from "@/components/Ondas";
import { Camara, Copas, Corazon, Iglesia, Libro, Sobre, Vestido } from "@/components/Iconos";
import Hero from "@/components/secciones/Hero";
import TarjetaInvitado from "@/components/secciones/TarjetaInvitado";
import Historia from "@/components/secciones/Historia";
import Bendicion from "@/components/secciones/Bendicion";
import Evento from "@/components/secciones/Evento";
import Vestimenta from "@/components/secciones/Vestimenta";
import Sobres from "@/components/secciones/Sobres";
import Rsvp from "@/components/secciones/Rsvp";
import Carrusel from "@/components/secciones/Carrusel";
import Album from "@/components/secciones/Album";
import Cierre from "@/components/secciones/Cierre";

/**
 * Página principal (componente de servidor).
 * <Invitacion> muestra la portada encima; las secciones se renderizan detrás.
 *
 * Orden: portada · bienvenida · cuenta regresiva · historia · bendición · eucaristía ·
 * recepción · vestimenta (color reservado) · lluvia de sobres · confirmación · galería · álbum · cierre
 */
export default function Page() {
  return (
    <Invitacion>
      <main>
        <Hero />
        <TarjetaInvitado />
        <Divisor icono={<Libro />} />
        <Historia />
        <Divisor icono={<Corazon />} />
        <Bendicion />
        <Divisor icono={<Iglesia />} />
        <Evento lugar={CONFIG.misa} variante="misa" />
        <Divisor icono={<Copas />} />
        <Evento lugar={CONFIG.recepcion} variante="recepcion" />
        <Divisor icono={<Vestido />} />
        <Vestimenta />
        <Divisor icono={<Sobre />} />
        <Sobres />
        <Divisor />
        <Rsvp />
        <Divisor />
        <Carrusel />
        <Divisor icono={<Camara />} />
        <Album />
      </main>
      <Cierre />
    </Invitacion>
  );
}
