/**
 * Configuración central de la invitación.
 *
 * Todos los textos, fechas, nombres y direcciones de la página salen de este archivo.
 * Para personalizar la invitación solo hay que editar los valores de CONFIG;
 * los componentes no tienen datos del evento escritos a mano.
 */

export type Edad = "adulto" | "adolescente" | "nino";

export type Lugar = {
  /** Título de la tarjeta, por ejemplo "Eucaristía" */
  titulo: string;
  nombre: string;
  direccion: string;
  hora: string;
  /** Texto que se busca en Google Maps. Si está vacío se usa nombre + dirección */
  busquedaMapa?: string;
  /** Mensaje opcional bajo la tarjeta */
  mensaje?: string;
  /** Foto en arco sobre la tarjeta (dentro de /public). Opcional */
  foto?: string;
};

export type Configuracion = {
  /** Nombre que aparece grande en letra script */
  nombre: string;
  /** Fecha y hora de inicio (la misa) con zona horaria, en formato ISO. La usan la cuenta regresiva y el calendario */
  fechaISO: string;
  /** Fecha larga, por ejemplo "Domingo 31 de enero de 2027" */
  fechaTexto: string;
  /** Fecha corta, por ejemplo "31 · 01 · 2027" */
  fechaCorta: string;
  /** Después de esta fecha el formulario de confirmación se cierra */
  fechaLimiteRSVP: string;
  bienvenida: string;
  historia: string;
  padres: string[];
  padrinos: string[];
  misa: Lugar;
  recepcion: Lugar;
  /** Lugar que se usa en el calendario (Google Calendar / .ics) */
  lugar: { nombre: string; direccion: string };
  vestimenta: { tipo: string; nota: string; colores: string[] };
  sobres: string;
  /** Carpeta de Google Drive donde los invitados suben fotos. Vacía = se oculta el botón */
  drive: string;
  hashtag: string;
  cierre: string;
  /** Número con código de país y sin signos, por ejemplo 523312345678 */
  whatsappOrganizador: string;
  /** Ruta del audio dentro de /public. Déjala vacía para quitar la música */
  musica: string;
  /** Foto de la portada (pantalla de entrada y primera sección) */
  portada: string;
  /** Fotos que se reutilizan en otras secciones (rutas dentro de /public) */
  fotos: { historia: string; cierre: string; cierreFondo: string };
  galeria: string[];
  /** Dirección pública del sitio, sin diagonal final. Se usa en los links y en Open Graph */
  urlSitio: string;
  /** Lugares que se pueden confirmar cuando el link no trae ?n= */
  lugaresSinLink: number;
  textos: Textos;
};

type Textos = {
  entrada: { eyebrow: string; instruccion: string; conMusica: string; sinMusica: string };
  metadatos: { titulo: string; descripcion: string };
  tarjeta: {
    saludoGenerico: string;
    conCarino: string;
    /** {n} se reemplaza por el número de lugares */
    lugaresUno: string;
    lugaresVarios: string;
  };
  cuenta: { titulo: string; hoy: string; gracias: string; unidades: [string, string, string, string]; reservar: string };
  historia: { titulo: string };
  padres: { titulo: string; subPadres: string; subPadrinos: string };
  verMapa: string;
  vestimenta: { titulo: string; reservado: string };
  sobres: { titulo: string };
  galeria: { titulo: string; altFoto: string };
  drive: { titulo: string; texto: string; boton: string; pronto: string };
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
const nombre = "Nathaly";
const fechaTexto = "Domingo 31 de enero de 2027";

const misa: Lugar = {
  titulo: "Eucaristía",
  nombre: "Parroquia Virgen de Guadalupe Madre de los Mexicanos",
  direccion: "José López Portillo No. 255, Col. El Briseño, Zapopan, Jalisco",
  hora: "4:00 pm",
  foto: "/carrousel/03-elegante.jpeg",
  mensaje: "Para mí es muy importante dar gracias a Dios por estos quince años. Te invito a acompañarme en este momento tan especial.",
};

const recepcion: Lugar = {
  titulo: "Recepción",
  nombre: "Terraza Jardín Camelias",
  direccion: "C. José María Morelos 496, San Pedro Tlaquepaque, Jalisco",
  hora: "6:00 pm",
  foto: "/carrousel/08-bengalas.jpeg",
  mensaje: "Después de la ceremonia, celebremos juntos una noche llena de música, alegría y momentos inolvidables.",
};

export const CONFIG: Configuracion = {
  nombre,
  fechaISO: "2027-01-31T16:00:00-06:00",
  fechaTexto,
  fechaCorta: "31 · 01 · 2027",
  fechaLimiteRSVP: "2027-01-15T23:59:00-06:00",
  bienvenida:
    "Hoy comienza un capítulo mágico en mi historia, y me llena de alegría compartirlo contigo. Gracias por ser parte de este sueño.",
  historia:
    "Hace 15 años comenzó la aventura más bonita de mi vida, crecí rodeada de amor, aprendiendo que los pequeños momentos se convierten en los recuerdos más grandes, cada abrazo, cada consejo y cada risa forman parte de la historia que hoy me hace ser quien soy.\n\n" +
    "Durante mucho tiempo imaginé este momento, sin saber lo emocionante que sería verlo llegar. Cumplir XV años es mucho más que crecer; es comenzar a escribir nuevas páginas de mi historia y hoy quiero compartir esta alegría contigo.\n\n" +
    "¡Te espero para celebrar una noche que quedará para siempre en mi corazón!",
  padres: ["Ricardo García Pérez"], // vacío = solo se muestran los padrinos
  padrinos: ["Ana Belén García Pérez", "Ricardo Gómez López"],
  misa,
  recepcion,
  lugar: { nombre: recepcion.nombre, direccion: recepcion.direccion },
  vestimenta: {
    tipo: "Formal · Etiqueta",
    nota: "Queda reservado el color azul por respeto al vestido de la quinceañera.",
    colores: ["#7A98C2", "#5B7DAF", "#A9BEDB"],
  },
  sobres:
    "Tu presencia es mi mayor regalo. Si deseas tener un detalle conmigo, habrá lluvia de sobres el día del evento.",
  drive: "https://drive.google.com/drive/folders/1JL5_qm3HnlxhrlDHBJku6aZm6DNr1uLi",
  hashtag: "#MisXVNathaly",
  cierre: "Gracias por ser parte de este sueño. ¡Te espero!",
  whatsappOrganizador: "523327060737",
  musica: "/musica.aac",
  portada: "/img/portada.webp",
  fotos: {
    historia: "/carrousel/05-pastel-recostada.jpeg",
    cierre: "/carrousel/07-bengala.jpeg",
    cierreFondo: "/carrousel/06-de-espaldas.jpeg",
  },
  galeria: [
    "/carrousel/01-corazones.jpeg",
    "/carrousel/07-bengala.jpeg",
    "/carrousel/04-pastel-sentada.jpeg",
    "/carrousel/02-salto.jpeg",
    "/carrousel/10-pastel-de-pie.jpeg",
    "/carrousel/03-elegante.jpeg",
    "/carrousel/09-pastel-sonrisa.jpeg",
    "/carrousel/08-bengalas.jpeg",
    "/carrousel/11-numeros.jpeg",
    "/carrousel/05-pastel-recostada.jpeg",
    "/carrousel/06-de-espaldas.jpeg",
  ],
  urlSitio: "",
  lugaresSinLink: 4,

  textos: {
    entrada: {
      eyebrow: "Mis XV años",
      instruccion: "La música es parte de la experiencia. Elige cómo quieres entrar.",
      conMusica: "♪ Entrar con música",
      sinMusica: "Entrar sin música",
    },
    metadatos: {
      titulo: `Mis XV Años · ${nombre}`,
      descripcion: `Te invito a celebrar mis quince años. ${fechaTexto}.`,
    },
    tarjeta: {
      saludoGenerico: "Con mucho cariño, te invito a celebrar conmigo",
      conCarino: "Con cariño para",
      lugaresUno: "Hemos reservado {n} lugar en su honor",
      lugaresVarios: "Hemos reservado {n} lugares en su honor",
    },
    cuenta: {
      titulo: "Faltan",
      hoy: "¡Hoy es el gran día!",
      gracias: "Gracias por acompañarme",
      unidades: ["Días", "Horas", "Min", "Seg"],
      reservar: "Reserva la fecha",
    },
    historia: { titulo: "Mi historia" },
    padres: { titulo: "Con la bendición de", subPadres: "Mi papá", subPadrinos: "Mis padrinos" },
    verMapa: "Ver mapa",
    vestimenta: { titulo: "Código de vestimenta", reservado: "Color reservado" },
    sobres: { titulo: "Lluvia de sobres" },
    galeria: { titulo: "Galería", altFoto: `Fotografía de ${nombre}` },
    drive: {
      titulo: "Álbum compartido",
      texto: "Ayúdame a guardar los mejores recuerdos. ¡Comparte aquí las fotos y videos que tomes durante la fiesta!",
      boton: "Subir fotos",
      pronto: "El enlace para subir fotos estará disponible muy pronto.",
    },
    rsvp: {
      titulo: "Confirma tu asistencia",
      pregunta: "¿Me acompañarás?",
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
