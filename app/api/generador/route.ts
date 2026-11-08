import { NextResponse, type NextRequest } from "next/server";
import { COOKIE_GENERADOR, DURACION_SESION_S, firmaEsperada, firmar, iguales } from "@/lib/sesion";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// Freno básico contra intentos repetidos de adivinar el PIN (en memoria, por IP)
const intentos = new Map<string, { cuenta: number; desde: number }>();
const VENTANA_MS = 15 * 60_000;
const MAX_INTENTOS = 8;

function ipDe(req: NextRequest) {
  return req.headers.get("x-forwarded-for")?.split(",")[0].trim() ?? req.headers.get("x-real-ip") ?? "desconocida";
}

/** Valida el PIN y, si es correcto, guarda la cookie httpOnly de sesión */
export async function POST(req: NextRequest) {
  const esperada = firmaEsperada();
  if (!esperada) {
    return NextResponse.json({ ok: false, error: "Falta configurar GENERADOR_PIN" }, { status: 503 });
  }

  const ip = ipDe(req);
  const ahora = Date.now();
  const registro = intentos.get(ip);
  if (registro && ahora - registro.desde < VENTANA_MS && registro.cuenta >= MAX_INTENTOS) {
    return NextResponse.json({ ok: false, error: "Demasiados intentos. Espera unos minutos" }, { status: 429 });
  }

  const cuerpo = (await req.json().catch(() => null)) as { pin?: unknown } | null;
  const pin = typeof cuerpo?.pin === "string" ? cuerpo.pin.slice(0, 64) : "";

  if (!pin || !iguales(firmar(pin), esperada)) {
    const vigente = registro && ahora - registro.desde < VENTANA_MS;
    intentos.set(ip, { cuenta: vigente ? registro.cuenta + 1 : 1, desde: vigente ? registro.desde : ahora });
    return NextResponse.json({ ok: false, error: "PIN incorrecto" }, { status: 401 });
  }

  intentos.delete(ip);
  const res = NextResponse.json({ ok: true });
  res.cookies.set(COOKIE_GENERADOR, esperada, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    path: "/",
    maxAge: DURACION_SESION_S,
  });
  return res;
}

/** Cierra la sesión */
export async function DELETE() {
  const res = NextResponse.json({ ok: true });
  res.cookies.set(COOKIE_GENERADOR, "", { httpOnly: true, path: "/", maxAge: 0 });
  return res;
}
