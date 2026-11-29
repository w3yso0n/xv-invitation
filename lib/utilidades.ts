/**
 * Funciones puras que usan tanto el navegador como el servidor.
 * No dependen de React ni de Node, por eso se pueden importar en cualquier lado.
 */
import { CONFIG, type Lugar } from "./config";

export const MAX_LUGARES = 20;
export const MAX_TEXTO_FAMILIA = 50;

/** Deja solo letras, números, espacios y . ' & - y recorta a 50 caracteres */
export function sanitizarFamilia(valor: string | null | undefined): string {
  if (!valor) return "";
  return valor
    .replace(/[^\p{L}\p{N} .'&-]/gu, "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, MAX_TEXTO_FAMILIA)
    .trim();
}

/** Convierte el parámetro ?n= en un entero entre 1 y 20, o null si no es válido */
export function sanitizarLugares(valor: string | null | undefined): number | null {
  if (!valor) return null;
  const n = Number.parseInt(valor, 10);
  if (!Number.isFinite(n)) return null;
  return Math.min(MAX_LUGARES, Math.max(1, n));
}

/** "1 lugar" o "3 lugares" */
export function textoLugares(n: number): string {
  return `${n} ${n === 1 ? "lugar" : "lugares"}`;
}

/** Reemplaza {clave} en una plantilla por los valores indicados */
export function rellenar(plantilla: string, valores: Record<string, string | number>): string {
  return plantilla.replace(/\{(\w+)\}/g, (completo, clave: string) =>
    clave in valores ? String(valores[clave]) : completo,
  );
}

/** Enlace de WhatsApp. Sin número, deja que la persona elija el contacto */
export function enlaceWhatsapp(mensaje: string, numero = ""): string {
  const base = numero ? `https://wa.me/${numero.replace(/\D/g, "")}` : "https://wa.me/";
  return `${base}?text=${encodeURIComponent(mensaje)}`;
}

/** Duración estimada del evento para el calendario */
const DURACION_HORAS = 6;

function fechaCalendario(fecha: Date): string {
  // Formato UTC compacto: 20261213T000000Z
  return fecha.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
}

function rangoEvento() {
  const inicio = new Date(CONFIG.fechaISO);
  const fin = new Date(inicio.getTime() + DURACION_HORAS * 3_600_000);
  return { inicio, fin };
}

function tituloEvento() {
  return `XV años de ${CONFIG.nombre}`;
}

function ubicacionEvento() {
  return `${CONFIG.lugar.nombre}, ${CONFIG.lugar.direccion}`;
}

export function enlaceGoogleCalendar(urlInvitacion = ""): string {
  const { inicio, fin } = rangoEvento();
  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: tituloEvento(),
    dates: `${fechaCalendario(inicio)}/${fechaCalendario(fin)}`,
    location: ubicacionEvento(),
    details: [CONFIG.textos.metadatos.descripcion, urlInvitacion].filter(Boolean).join("\n"),
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

/** Escapa los caracteres especiales del formato iCalendar */
function escaparIcs(texto: string): string {
  return texto.replace(/\\/g, "\\\\").replace(/\n/g, "\\n").replace(/([,;])/g, "\\$1");
}

export function contenidoIcs(urlInvitacion = ""): string {
  const { inicio, fin } = rangoEvento();
  const lineas = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Invitacion XV//ES",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "BEGIN:VEVENT",
    `UID:xv-${fechaCalendario(inicio)}@invitacion`,
    `DTSTAMP:${fechaCalendario(new Date())}`,
    `DTSTART:${fechaCalendario(inicio)}`,
    `DTEND:${fechaCalendario(fin)}`,
    `SUMMARY:${escaparIcs(tituloEvento())}`,
    `LOCATION:${escaparIcs(ubicacionEvento())}`,
    `DESCRIPTION:${escaparIcs([CONFIG.textos.metadatos.descripcion, urlInvitacion].filter(Boolean).join("\n"))}`,
    // Recordatorio un día antes
    "BEGIN:VALARM",
    "TRIGGER:-P1D",
    "ACTION:DISPLAY",
    `DESCRIPTION:${escaparIcs(tituloEvento())}`,
    "END:VALARM",
    "END:VEVENT",
    "END:VCALENDAR",
  ];
  // El estándar pide saltos de línea CRLF
  return lineas.join("\r\n");
}

/** Enlace de Google Maps que busca el lugar por nombre y dirección */
export function enlaceGoogleMaps(lugar: Lugar): string {
  const consulta = lugar.busquedaMapa || `${lugar.nombre}, ${lugar.direccion}`;
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(consulta)}`;
}

/** Mapa de Google Maps para insertar en un iframe (no necesita API key) */
export function enlaceMapaEmbebido(lugar: Lugar): string {
  const consulta = lugar.busquedaMapa || `${lugar.nombre}, ${lugar.direccion}`;
  return `https://maps.google.com/maps?q=${encodeURIComponent(consulta)}&z=16&output=embed`;
}

/** Nombre del mes del evento, por ejemplo "diciembre" */
export function mesDelEvento(): string {
  const fecha = new Date(CONFIG.fechaISO);
  return new Intl.DateTimeFormat("es-MX", { month: "long", timeZone: zonaDelEvento() }).format(fecha);
}

/**
 * Zona horaria equivalente al desfase de fechaISO.
 * Intl acepta "Etc/GMT+6" para -06:00 (el signo va invertido en ese formato).
 */
function zonaDelEvento(): string {
  const m = CONFIG.fechaISO.match(/([+-])(\d{2}):(\d{2})$/);
  if (!m || m[3] !== "00") return "UTC";
  const horas = Number(m[2]);
  if (horas === 0) return "UTC";
  return `Etc/GMT${m[1] === "-" ? "+" : "-"}${horas}`;
}

/** Fecha legible para la fecha límite de confirmación, por ejemplo "28 de noviembre" */
export function fechaLimiteLegible(): string {
  return new Intl.DateTimeFormat("es-MX", {
    day: "numeric",
    month: "long",
    timeZone: zonaDelEvento(),
  }).format(new Date(CONFIG.fechaLimiteRSVP));
}

/** Inicio (00:00) del día del evento, en la zona horaria del evento */
export function inicioDelDiaEvento(): Date {
  const m = CONFIG.fechaISO.match(/^(\d{4}-\d{2}-\d{2})T.*?(Z|[+-]\d{2}:\d{2})$/);
  if (!m) return new Date(CONFIG.fechaISO);
  return new Date(`${m[1]}T00:00:00${m[2]}`);
}
