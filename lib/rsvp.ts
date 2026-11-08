/**
 * Forma de los datos de confirmación y su validación.
 * El formulario usa los tipos; la ruta /api/rsvp usa validarRsvp.
 */
import type { Edad } from "./config";
import { MAX_LUGARES, MAX_TEXTO_FAMILIA, sanitizarFamilia } from "./utilidades";

export type Invitado = { nombre: string; edad: Edad };

export type CuerpoRsvp = {
  familia: string;
  lugares: number;
  asiste: boolean;
  invitados: Invitado[];
  cumpleanero: { nombre: string; dia: number | null } | null;
  restricciones: string;
  mensaje: string;
  /** Campo trampa: las personas no lo ven, los bots lo llenan */
  website?: string;
};

export const LIMITES = {
  nombre: 60,
  restricciones: 300,
  mensaje: 600,
} as const;

const EDADES: readonly Edad[] = ["adulto", "adolescente", "nino"];

type Resultado = { ok: true; datos: CuerpoRsvp } | { ok: false; error: string };

function esTexto(valor: unknown, max: number): valor is string {
  return typeof valor === "string" && valor.length <= max;
}

/** Quita caracteres de control y espacios sobrantes */
function limpiar(texto: string): string {
  return texto.replace(/[\u0000-\u0009\u000B-\u001F\u007F]/g, "").trim();
}

/** Valida a mano el cuerpo recibido. Devuelve los datos ya limpios o el motivo del rechazo */
export function validarRsvp(entrada: unknown): Resultado {
  if (typeof entrada !== "object" || entrada === null || Array.isArray(entrada)) {
    return { ok: false, error: "Formato inválido" };
  }
  const c = entrada as Record<string, unknown>;

  if (!esTexto(c.familia, MAX_TEXTO_FAMILIA * 2)) return { ok: false, error: "Familia inválida" };
  const familia = sanitizarFamilia(c.familia);
  if (!familia) return { ok: false, error: "Falta el nombre de la familia" };

  if (typeof c.lugares !== "number" || !Number.isInteger(c.lugares) || c.lugares < 1 || c.lugares > MAX_LUGARES) {
    return { ok: false, error: "Número de lugares inválido" };
  }

  if (typeof c.asiste !== "boolean") return { ok: false, error: "Falta indicar si asistirá" };

  if (!Array.isArray(c.invitados) || c.invitados.length > MAX_LUGARES) {
    return { ok: false, error: "Lista de invitados inválida" };
  }
  const invitados: Invitado[] = [];
  for (const item of c.invitados as unknown[]) {
    if (typeof item !== "object" || item === null) return { ok: false, error: "Invitado inválido" };
    const inv = item as Record<string, unknown>;
    if (!esTexto(inv.nombre, LIMITES.nombre)) return { ok: false, error: "Nombre de invitado inválido" };
    const nombre = limpiar(inv.nombre);
    if (!nombre) return { ok: false, error: "Falta el nombre de un invitado" };
    if (typeof inv.edad !== "string" || !EDADES.includes(inv.edad as Edad)) {
      return { ok: false, error: "Edad inválida" };
    }
    invitados.push({ nombre, edad: inv.edad as Edad });
  }
  if (c.asiste && invitados.length === 0) return { ok: false, error: "Agrega al menos un invitado" };
  if (invitados.length > c.lugares) return { ok: false, error: "Hay más invitados que lugares" };

  let cumpleanero: CuerpoRsvp["cumpleanero"] = null;
  if (c.cumpleanero !== null && c.cumpleanero !== undefined) {
    if (typeof c.cumpleanero !== "object") return { ok: false, error: "Cumpleañero inválido" };
    const cu = c.cumpleanero as Record<string, unknown>;
    if (!esTexto(cu.nombre, LIMITES.nombre)) return { ok: false, error: "Nombre del cumpleañero inválido" };
    const dia = cu.dia;
    if (dia !== null && (typeof dia !== "number" || !Number.isInteger(dia) || dia < 1 || dia > 31)) {
      return { ok: false, error: "Día de cumpleaños inválido" };
    }
    const nombre = limpiar(cu.nombre);
    if (nombre) cumpleanero = { nombre, dia: (dia as number | null) ?? null };
  }

  if (!esTexto(c.restricciones ?? "", LIMITES.restricciones)) return { ok: false, error: "Restricciones demasiado largas" };
  if (!esTexto(c.mensaje ?? "", LIMITES.mensaje)) return { ok: false, error: "Mensaje demasiado largo" };
  if (c.website !== undefined && typeof c.website !== "string") return { ok: false, error: "Formato inválido" };

  return {
    ok: true,
    datos: {
      familia,
      lugares: c.lugares,
      asiste: c.asiste,
      invitados: c.asiste ? invitados : [],
      cumpleanero: c.asiste ? cumpleanero : null,
      restricciones: c.asiste ? limpiar((c.restricciones as string) ?? "") : "",
      mensaje: limpiar((c.mensaje as string) ?? ""),
      website: (c.website as string | undefined) ?? "",
    },
  };
}

/** Totales por grupo de edad */
export function contarInvitados(invitados: Invitado[]) {
  const conteo = { total: invitados.length, adultos: 0, adolescentes: 0, ninos: 0 };
  for (const i of invitados) {
    if (i.edad === "adulto") conteo.adultos++;
    else if (i.edad === "adolescente") conteo.adolescentes++;
    else conteo.ninos++;
  }
  return conteo;
}
