/**
 * Configuración central de la invitación.
 *
 * Todos los textos, fechas, nombres y direcciones de la página salen de este archivo.
 * Para personalizar la invitación solo hay que editar los valores de CONFIG;
 * los componentes no tienen datos del evento escritos a mano.
 */

export type Edad = "adulto" | "adolescente" | "nino";

export type EventoItinerario = {
  hora: string;
  titulo: string;
  /** Ruta de la imagen dentro de /public */
  icono: string;
};

export type Configuracion = {
  /** Nombre que aparece grande en letra script */
  nombre: string;
  nombreCompleto: string;
  /** Texto del sello de cera del sobre */
  sello: string;
  /** Fecha y hora del evento con zona horaria, en formato ISO */
  fechaISO: string;
  fechaTexto: string;
  fechaCorta: string;
  /** Después de esta fecha el formulario de confirmación se cierra */
  fechaLimiteRSVP: string;
  padres: string[];
  padrinos: string[];
  frase: string;
  oracion: string;
  itinerario: EventoItinerario[];
  lugar: {
    nombre: string;
    direccion: string;
    lat: number;
    lng: number;
    /** true si la misa y la recepción son en el mismo lugar */
    mismoLugar: boolean;
    /** Foto del lugar dentro de /public. Déjala vacía para ocultarla */
    foto: string;
  };
  vestimenta: { tipo: string; nota: string; colores: string[] };
  regalos: { texto: string; banco: string; titular: string; clabe: string };
  hashtag: string;
  familiaFirma: string;
  /** Número con código de país y sin signos, por ejemplo 523312345678 */
  whatsappOrganizador: string;
  /** Ruta del audio dentro de /public. Déjala vacía para quitar la música */
  musica: string;
  /** Foto principal del retrato */
  retrato: string;
  galeria: string[];
  /** Dirección pública del sitio, sin diagonal final. Se usa en los links y en Open Graph */
  urlSitio: string;
  /** Lugares que se pueden confirmar cuando el link no trae ?n= */
  lugaresSinLink: number;
  textos: Textos;
};

type Textos = {
  sobre: { eyebrow: string; titulo: string; indicacion: string };
  metadatos: { titulo: string; descripcion: string };
  hero: { eyebrow: string; desliza: string };
  tarjeta: {
    saludoGenerico: string;
    conCarino: string;
    /** {n} se reemplaza por el número de lugares */
    lugaresUno: string;
    lugaresVarios: string;
  };
  retratoAlt: string;
  frase: { leerCompleta: string; ocultar: string };
  padres: { titulo: string; subPadres: string; subPadrinos: string };
  cuenta: { titulo: string; hoy: string; gracias: string; unidades: [string, string, string, string] };
  cronograma: { titulo: string };
  ubicacion: {
    titulo: string;
    verMapa: string;
    googleMaps: string;
    waze: string;
    mismoLugar: string;
    fotoAlt: string;
  };
  vestimenta: { titulo: string; reservado: string };
  galeria: { titulo: string; altFoto: string };
  regalos: {
    titulo: string;
    verDatos: string;
    ocultarDatos: string;
    banco: string;
    titular: string;
    clabe: string;
  };
  rsvp: {
    titulo: string;
    pregunta: string;
    si: string;
    no: string;
    limite: string;
    cerrado: string;
    familiaEtiqueta: string;
    cuantos: string;
    nombre: string;
    edad: string;
    edades: Record<Edad, string>;
    cumpleanero: string;
    cumpleaneroNombre: string;
    cumpleaneroDia: string;
    restricciones: string;
    mensaje: string;
    enviar: string;
    enviando: string;
    exitoSi: string;
    exitoNo: string;
    error: string;
    reintentar: string;
    porWhatsapp: string;
    yaConfirmaste: string;
    modificar: string;
  };
  calendario: { titulo: string; google: string; ics: string; hashtagTexto: string };
  pie: { teEsperamos: string };
  copiar: string;
  copiado: string;
  whatsapp: {
    /** Mensaje del botón de WhatsApp del formulario. {familia} y {detalle} se reemplazan */
    confirmacion: string;
    /** Mensaje del generador de links. {familia}, {lugares}, {link} y {nombre} se reemplazan */
    invitacion: string;
  };
};

// Se declaran aparte porque varios textos de abajo los reutilizan
const nombre = "Miguelito";
const fechaTexto = "Sábado · 12 · Diciembre · 2026";

export const CONFIG: Configuracion = {
  nombre,
  nombreCompleto: "Miguelito",
  sello: "XV",
  fechaISO: "2026-12-12T18:00:00-06:00",
  fechaTexto,
  fechaCorta: "12 · 12 · 2026",
  fechaLimiteRSVP: "2026-11-28T23:59:00-06:00",
  padres: ["Nombre del papá", "Nombre de la mamá"],
  padrinos: ["Nombre del padrino", "Nombre de la madrina"],
  frase: "Hay momentos que se esperan toda la vida…",
  oracion:
    "Texto de la oración. Gracias por cada día, por mi familia y por las personas que me acompañan en este camino. " +
    "Bendice este momento y a todos los que lo compartirán conmigo.",
  itinerario: [
    { hora: "6:00 pm", titulo: "Misa de acción de gracias", icono: "/img/ic-iglesia.webp" },
    { hora: "7:30 pm", titulo: "Recepción y cena", icono: "/img/ic-cena.webp" },
    { hora: "8:30 pm", titulo: "Vals y presentación", icono: "/img/ic-vals.webp" },
    { hora: "9:30 pm", titulo: "Baile y fiesta", icono: "/img/ic-fiesta.webp" },
  ],
  lugar: {
    nombre: "Salón de eventos",
    direccion: "Calle y número, colonia, ciudad",
    lat: 20.6597,
    lng: -103.3496,
    mismoLugar: true,
    foto: "/img/lugar.webp",
  },
  vestimenta: {
    tipo: "Formal · Etiqueta",
    nota: "El color azul en todos sus tonos está reservado para el festejado.",
    colores: ["#94BAD1", "#B9D3E3", "#6E93AD"],
  },
  regalos: {
    texto:
      "Tu presencia es nuestro mejor regalo. Si deseas tener un detalle, habrá lluvia de sobres el día del evento.",
    banco: "",
    titular: "",
    clabe: "", // si está vacía, se oculta la sección de transferencia
  },
  hashtag: "#MisXVMiguelito",
  familiaFirma: "Familia …",
  whatsappOrganizador: "523300000000",
  musica: "/musica.mp3",
  retrato: "/img/retrato.webp",
  galeria: [
    "/img/galeria-1.webp",
    "/img/galeria-2.webp",
    "/img/galeria-3.webp",
    "/img/galeria-4.webp",
    "/img/galeria-5.webp",
    "/img/galeria-6.webp",
  ],
  urlSitio: "",
  lugaresSinLink: 4,

  textos: {
    sobre: { eyebrow: "Mis quince años", titulo: "Estás invitado", indicacion: "Toca para abrir" },
    metadatos: {
      titulo: `Mis XV Años · ${nombre}`,
      descripcion: `Te invito a celebrar mis quince años. ${fechaTexto}.`,
    },
    hero: { eyebrow: "Mis quince años", desliza: "Desliza" },
    tarjeta: {
      saludoGenerico: "Con mucho cariño, te invitamos a celebrar con nosotros",
      conCarino: "Con cariño para",
      lugaresUno: "Hemos reservado {n} lugar en su honor",
      lugaresVarios: "Hemos reservado {n} lugares en su honor",
    },
    retratoAlt: `Retrato de ${nombre}`,
    frase: { leerCompleta: "Leer completa", ocultar: "Ocultar" },
    padres: { titulo: "Con la bendición de", subPadres: "Mis padres", subPadrinos: "Mis padrinos" },
    cuenta: {
      titulo: "Faltan",
      hoy: "¡Hoy es el gran día!",
      gracias: "Gracias por acompañarnos",
      unidades: ["Días", "Horas", "Min", "Seg"],
    },
    cronograma: { titulo: "Itinerario" },
    ubicacion: {
      titulo: "Ubicación",
      verMapa: "Ver mapa",
      googleMaps: "Google Maps",
      waze: "Waze",
      mismoLugar: "La misa y la recepción serán en el mismo lugar.",
      fotoAlt: "Fotografía del lugar del evento",
    },
    vestimenta: { titulo: "Código de vestimenta", reservado: "Colores reservados" },
    galeria: { titulo: "Galería", altFoto: `Fotografía de ${nombre}` },
    regalos: {
      titulo: "Mesa de regalos",
      verDatos: "Ver datos para transferencia",
      ocultarDatos: "Ocultar datos",
      banco: "Banco",
      titular: "Titular",
      clabe: "CLABE",
    },
    rsvp: {
      titulo: "Confirma tu asistencia",
      pregunta: "¿Nos acompañarás?",
      si: "Sí, asistiré",
      no: "No podré asistir",
      limite: "Por favor confirma antes del {fecha}",
      cerrado: "El periodo de confirmación terminó. Si necesitas ayuda, escríbenos por WhatsApp.",
      familiaEtiqueta: "Nombre de la familia o invitado",
      cuantos: "¿Cuántas personas asistirán?",
      nombre: "Nombre",
      edad: "Edad",
      edades: { adulto: "Adulto", adolescente: "Adolescente (13–17)", nino: "0 a 12 años" },
      cumpleanero: "¿Alguien de la familia cumple años en {mes}?",
      cumpleaneroNombre: "Nombre del cumpleañero",
      cumpleaneroDia: "Día",
      restricciones: "Restricciones alimenticias o alergias",
      mensaje: `Mensaje para ${nombre}`,
      enviar: "Enviar confirmación",
      enviando: "Enviando…",
      exitoSi: "¡Gracias! Tu asistencia quedó confirmada.",
      exitoNo: "Gracias por avisarnos. Te vamos a extrañar.",
      error: "No pudimos enviar tu respuesta. Revisa tu conexión e inténtalo de nuevo.",
      reintentar: "Reintentar",
      porWhatsapp: "Confirmar por WhatsApp",
      yaConfirmaste: "Ya confirmaste",
      modificar: "Modificar respuesta",
    },
    calendario: {
      titulo: "Guarda la fecha",
      google: "Google Calendar",
      ics: "Descargar .ics",
      hashtagTexto: "Comparte tus fotos con",
    },
    pie: { teEsperamos: "Te esperamos" },
    copiar: "Copiar",
    copiado: "Copiado",
    whatsapp: {
      confirmacion: `Hola, quiero confirmar para los XV años de ${nombre}.\nFamilia: {familia}\n{detalle}`,
      invitacion:
        "Hola, {familia}. Con mucho cariño les compartimos la invitación a los XV años de {nombre}. " +
        "Hemos reservado {lugares} para ustedes:\n{link}",
    },
  },
};
