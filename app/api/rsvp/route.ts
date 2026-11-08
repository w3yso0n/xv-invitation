import { NextResponse, type NextRequest } from "next/server";
import { CONFIG } from "@/lib/config";
import { contarInvitados, validarRsvp } from "@/lib/rsvp";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const TAMANO_MAXIMO = 16_000; // bytes del cuerpo
const VENTANA_MS = 10 * 60_000;
const MAX_ENVIOS = 6; // por IP en cada ventana

// Etiquetas cortas para la hoja de cálculo
const ETIQUETA_EDAD = { adulto: "Adulto", adolescente: "Adolescente", nino: "Niño" } as const;

/**
 * Límite básico de envíos por IP, en memoria.
 * En Vercel cada instancia tiene su propia memoria, así que es un freno simple, no una garantía.
 */
const envios = new Map<string, number[]>();

function excedeLimite(ip: string): boolean {
  const ahora = Date.now();
  const recientes = (envios.get(ip) ?? []).filter((t) => ahora - t < VENTANA_MS);
  recientes.push(ahora);
  envios.set(ip, recientes);

  // Limpieza ocasional para que el mapa no crezca sin control
  if (envios.size > 5000) {
    for (const [clave, tiempos] of envios) {
      if (tiempos.every((t) => ahora - t >= VENTANA_MS)) envios.delete(clave);
    }
  }
  return recientes.length > MAX_ENVIOS;
}

function obtenerIp(req: NextRequest): string {
  const reenviada = req.headers.get("x-forwarded-for");
  if (reenviada) return reenviada.split(",")[0].trim();
  return req.headers.get("x-real-ip") ?? "desconocida";
}

const error = (mensaje: string, status: number) => NextResponse.json({ ok: false, error: mensaje }, { status });

export async function POST(req: NextRequest) {
  const urlScript = process.env.RSVP_SCRIPT_URL;
  if (!urlScript) return error("El registro de confirmaciones no está configurado", 503);

  if (excedeLimite(obtenerIp(req))) {
    return error("Demasiados envíos. Intenta de nuevo en unos minutos", 429);
  }

  if (Date.now() > new Date(CONFIG.fechaLimiteRSVP).getTime()) {
    return error("El periodo de confirmación terminó", 403);
  }

  // Lee el cuerpo como texto para poder limitar su tamaño antes de interpretarlo
  const texto = await req.text();
  if (texto.length > TAMANO_MAXIMO) return error("La solicitud es demasiado grande", 413);

  let json: unknown;
  try {
    json = JSON.parse(texto);
  } catch {
    return error("JSON inválido", 400);
  }

  const resultado = validarRsvp(json);
  if (!resultado.ok) return error(resultado.error, 400);
  const datos = resultado.datos;

  // Honeypot: si un bot llenó el campo oculto, se responde éxito pero no se guarda nada
  if (datos.website) return NextResponse.json({ ok: true });

  const conteo = contarInvitados(datos.invitados);
  const fila = {
    fecha: new Date().toISOString(),
    familia: datos.familia,
    lugares: datos.lugares,
    asiste: datos.asiste ? "Sí" : "No",
    total: conteo.total,
    adultos: conteo.adultos,
    adolescentes: conteo.adolescentes,
    ninos: conteo.ninos,
    invitados: datos.invitados.map((i) => `${i.nombre} (${ETIQUETA_EDAD[i.edad]})`).join(", "),
    cumpleanero: datos.cumpleanero
      ? `${datos.cumpleanero.nombre}${datos.cumpleanero.dia ? ` (día ${datos.cumpleanero.dia})` : ""}`
      : "",
    restricciones: datos.restricciones,
    mensaje: datos.mensaje,
  };

  try {
    // Apps Script responde con una redirección; fetch la sigue y devuelve el JSON final
    const res = await fetch(urlScript, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(fila),
      redirect: "follow",
      cache: "no-store",
      signal: AbortSignal.timeout(12_000),
    });

    if (!res.ok) return error(`El registro respondió con error ${res.status}`, 502);

    const respuesta = (await res.json().catch(() => null)) as { ok?: boolean; error?: string } | null;
    if (!respuesta?.ok) return error(respuesta?.error ?? "Respuesta inesperada del registro", 502);

    return NextResponse.json({ ok: true });
  } catch (e) {
    const tiempoAgotado = e instanceof Error && (e.name === "TimeoutError" || e.name === "AbortError");
    return error(
      tiempoAgotado ? "El registro tardó demasiado en responder" : "No se pudo contactar el registro",
      tiempoAgotado ? 504 : 502,
    );
  }
}
