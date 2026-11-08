/**
 * Sesión del generador de links (solo servidor).
 * La cookie guarda una firma derivada del PIN, nunca el PIN en texto plano.
 */
import { createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";

export const COOKIE_GENERADOR = "xv_generador";
export const DURACION_SESION_S = 60 * 60 * 12; // 12 horas

/** Firma derivada de un PIN */
export function firmar(pin: string): string {
  return createHmac("sha256", pin).update("xv-generador-sesion").digest("hex");
}

/** Firma que se espera en la cookie, o null si no hay PIN configurado */
export function firmaEsperada(): string | null {
  const pin = process.env.GENERADOR_PIN;
  return pin ? firmar(pin) : null;
}

/** Compara dos textos en tiempo constante */
export function iguales(a: string, b: string): boolean {
  const ba = Buffer.from(a);
  const bb = Buffer.from(b);
  if (ba.length !== bb.length) {
    // Se compara de todos modos para no revelar la longitud por el tiempo de respuesta
    timingSafeEqual(ba, ba);
    return false;
  }
  return timingSafeEqual(ba, bb);
}

export async function sesionValida(): Promise<boolean> {
  const esperada = firmaEsperada();
  if (!esperada) return false;
  const valor = (await cookies()).get(COOKIE_GENERADOR)?.value;
  return Boolean(valor && iguales(valor, esperada));
}
