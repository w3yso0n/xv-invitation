"use client";

import { Suspense, useEffect, useId, useState, type FormEvent } from "react";
import { CONFIG, type Edad } from "@/lib/config";
import { lanzarConfeti } from "@/lib/confeti";
import { contarInvitados, LIMITES, type CuerpoRsvp, type Invitado } from "@/lib/rsvp";
import {
  enlaceWhatsapp,
  fechaLimiteLegible,
  MAX_LUGARES,
  MAX_TEXTO_FAMILIA,
  mesDelEvento,
  rellenar,
  sanitizarFamilia,
} from "@/lib/utilidades";
import { useInvitado } from "@/hooks/useInvitado";
import Revelar from "../Revelar";
import Titulo from "../Titulo";
import styles from "./Rsvp.module.css";

const t = CONFIG.textos.rsvp;
const LIMITE = new Date(CONFIG.fechaLimiteRSVP).getTime();
const EDADES: Edad[] = ["adulto", "adolescente", "nino"];
const PREFIJO_GUARDADO = "xv-rsvp:";

type Estado = "editando" | "enviando" | "exito" | "error";

/** Respuesta que se guarda en localStorage para recordar que la familia ya confirmó */
type Guardado = { cuerpo: CuerpoRsvp; fecha: string };

const claveGuardado = (familia: string) => PREFIJO_GUARDADO + familia.toLocaleLowerCase("es");

function leerGuardado(familia: string): Guardado | null {
  if (!familia) return null;
  try {
    const crudo = localStorage.getItem(claveGuardado(familia));
    return crudo ? (JSON.parse(crudo) as Guardado) : null;
  } catch {
    return null;
  }
}

function escribirGuardado(cuerpo: CuerpoRsvp) {
  try {
    const datos: Guardado = { cuerpo: { ...cuerpo, website: "" }, fecha: new Date().toISOString() };
    localStorage.setItem(claveGuardado(cuerpo.familia), JSON.stringify(datos));
  } catch {
    /* sin localStorage solo se pierde el recordatorio */
  }
}

/** "4 personas · 3 adultos · 1 menor" */
function resumen(invitados: Invitado[]): string {
  const c = contarInvitados(invitados);
  const menores = c.adolescentes + c.ninos;
  const partes = [`${c.total} ${c.total === 1 ? "persona" : "personas"}`];
  if (c.adultos) partes.push(`${c.adultos} ${c.adultos === 1 ? "adulto" : "adultos"}`);
  if (menores) partes.push(`${menores} ${menores === 1 ? "menor" : "menores"}`);
  return partes.join(" · ");
}

/** Texto para el mensaje de WhatsApp con lo que la persona llenó */
function detalleWhatsapp(cuerpo: CuerpoRsvp | null): string {
  if (!cuerpo) return "";
  if (!cuerpo.asiste) return "No podremos asistir.";
  const lineas = [`Asistiremos: ${resumen(cuerpo.invitados)}`];
  for (const i of cuerpo.invitados) lineas.push(`- ${i.nombre} (${t.edades[i.edad]})`);
  if (cuerpo.cumpleanero) {
    lineas.push(`Cumpleañero: ${cuerpo.cumpleanero.nombre}${cuerpo.cumpleanero.dia ? `, día ${cuerpo.cumpleanero.dia}` : ""}`);
  }
  if (cuerpo.restricciones) lineas.push(`Restricciones: ${cuerpo.restricciones}`);
  if (cuerpo.mensaje) lineas.push(`Mensaje: ${cuerpo.mensaje}`);
  return lineas.join("\n");
}

function enlaceConfirmacion(familia: string, cuerpo: CuerpoRsvp | null) {
  return enlaceWhatsapp(
    rellenar(CONFIG.textos.whatsapp.confirmacion, { familia: familia || "—", detalle: detalleWhatsapp(cuerpo) }),
    CONFIG.whatsappOrganizador,
  );
}

function IconoWhatsapp() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2.5A9.4 9.4 0 0 0 3.9 16.7L2.6 21.4l4.8-1.3A9.4 9.4 0 1 0 12 2.5zm0 17.1c-1.4 0-2.8-.4-4-1.1l-.3-.2-2.9.8.8-2.8-.2-.3a7.7 7.7 0 1 1 6.6 3.6zm4.2-5.8c-.2-.1-1.4-.7-1.6-.8-.2-.1-.4-.1-.5.1l-.7.9c-.1.2-.3.2-.5.1a6.3 6.3 0 0 1-3.1-2.7c-.2-.4.2-.4.7-1.2.1-.2 0-.3 0-.4l-.7-1.7c-.2-.5-.4-.4-.5-.4h-.5a.9.9 0 0 0-.7.3 2.8 2.8 0 0 0-.9 2.1 4.9 4.9 0 0 0 1 2.6 11.2 11.2 0 0 0 4.3 3.8c1.6.7 2.2.7 3 .6.5-.1 1.4-.6 1.6-1.1.2-.6.2-1 .1-1.1l-.5-.3z" />
    </svg>
  );
}

/* ==========================================================
   Sección
   ========================================================== */
export default function Rsvp() {
  return (
    <Revelar id="confirmar" etiqueta={t.titulo} className="seccion-rsvp">
      <Titulo>{t.titulo}</Titulo>
      <div className={`tarjeta ${styles.tarjeta}`}>
        {/* Mientras se leen los parámetros del link se muestra el formulario genérico */}
        <Suspense fallback={<Formulario familiaLink="" lugaresLink={null} />}>
          <RsvpConParametros />
        </Suspense>
      </div>
    </Revelar>
  );
}

function RsvpConParametros() {
  const { familia, lugares } = useInvitado();
  // key: si cambian los parámetros, el formulario empieza de cero
  return <Formulario key={`${familia}|${lugares}`} familiaLink={familia} lugaresLink={lugares} />;
}

/* ==========================================================
   Formulario
   ========================================================== */
type PropsFormulario = { familiaLink: string; lugaresLink: number | null };

function Formulario({ familiaLink, lugaresLink }: PropsFormulario) {
  const ids = useId();
  const maxLugares = Math.min(MAX_LUGARES, lugaresLink ?? CONFIG.lugaresSinLink);

  // Estas dos banderas dependen del reloj y del navegador, por eso se calculan después de montar
  const [cerrado, setCerrado] = useState(false);
  const [guardado, setGuardado] = useState<Guardado | null>(null);

  const [familia, setFamilia] = useState(familiaLink);
  const [asiste, setAsiste] = useState<boolean | null>(null);
  const [cantidad, setCantidad] = useState(maxLugares);
  const [invitados, setInvitados] = useState<Invitado[]>(() =>
    Array.from({ length: maxLugares }, () => ({ nombre: "", edad: "adulto" as Edad })),
  );
  const [hayCumple, setHayCumple] = useState(false);
  const [cumpleNombre, setCumpleNombre] = useState("");
  const [cumpleDia, setCumpleDia] = useState("");
  const [restricciones, setRestricciones] = useState("");
  const [mensaje, setMensaje] = useState("");
  const [website, setWebsite] = useState("");

  const [estado, setEstado] = useState<Estado>("editando");
  const [error, setError] = useState("");
  const [ultimo, setUltimo] = useState<CuerpoRsvp | null>(null);

  useEffect(() => {
    setCerrado(Date.now() > LIMITE);
    setGuardado(leerGuardado(familiaLink));
  }, [familiaLink]);

  const activos = invitados.slice(0, cantidad);
  const textoResumen = resumen(activos);

  const cambiarInvitado = (i: number, cambio: Partial<Invitado>) =>
    setInvitados((lista) => lista.map((inv, j) => (j === i ? { ...inv, ...cambio } : inv)));

  /** Carga en el formulario la respuesta guardada para poder modificarla */
  const modificar = () => {
    if (!guardado) return;
    const c = guardado.cuerpo;
    setAsiste(c.asiste);
    if (c.asiste && c.invitados.length) {
      const n = Math.min(maxLugares, c.invitados.length);
      setCantidad(n);
      setInvitados(
        Array.from({ length: maxLugares }, (_, i) => c.invitados[i] ?? { nombre: "", edad: "adulto" as Edad }),
      );
    }
    setHayCumple(Boolean(c.cumpleanero));
    setCumpleNombre(c.cumpleanero?.nombre ?? "");
    setCumpleDia(c.cumpleanero?.dia ? String(c.cumpleanero.dia) : "");
    setRestricciones(c.restricciones);
    setMensaje(c.mensaje);
    setGuardado(null);
    setEstado("editando");
  };

  const armarCuerpo = (): CuerpoRsvp => {
    const dia = Number.parseInt(cumpleDia, 10);
    return {
      familia: sanitizarFamilia(familia),
      lugares: maxLugares,
      asiste: asiste === true,
      invitados: asiste ? activos.map((i) => ({ nombre: i.nombre.trim(), edad: i.edad })) : [],
      cumpleanero:
        asiste && hayCumple && cumpleNombre.trim()
          ? { nombre: cumpleNombre.trim(), dia: Number.isInteger(dia) && dia >= 1 && dia <= 31 ? dia : null }
          : null,
      restricciones: asiste ? restricciones.trim() : "",
      mensaje: mensaje.trim(),
      website,
    };
  };

  const enviar = async (cuerpo: CuerpoRsvp) => {
    setUltimo(cuerpo);
    setEstado("enviando");
    setError("");
    try {
      const res = await fetch("/api/rsvp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(cuerpo),
      });
      const datos = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string };
      if (!res.ok || !datos.ok) throw new Error(datos.error || `Error ${res.status}`);

      escribirGuardado(cuerpo);
      setEstado("exito");
      if (cuerpo.asiste) lanzarConfeti();
    } catch (e) {
      setError(e instanceof Error ? e.message : "");
      setEstado("error");
    }
  };

  const alEnviar = (e: FormEvent) => {
    e.preventDefault();
    if (asiste === null || estado === "enviando") return;
    void enviar(armarCuerpo());
  };

  /* ---------- confirmación cerrada ---------- */
  if (cerrado) {
    return (
      <div className={styles.aviso}>
        <p>{t.cerrado}</p>
        <a className="boton" href={enlaceConfirmacion(familia, null)} target="_blank" rel="noopener noreferrer">
          <IconoWhatsapp />
          WhatsApp
        </a>
      </div>
    );
  }

  /* ---------- ya había confirmado ---------- */
  if (guardado && estado === "editando") {
    const c = guardado.cuerpo;
    return (
      <div className={styles.aviso}>
        <p className={styles.yaConfirmaste}>
          <span aria-hidden="true">✦ </span>
          {t.yaConfirmaste}
          <span aria-hidden="true"> ✦</span>
        </p>
        <p>{c.asiste ? resumen(c.invitados) : t.no}</p>
        <button type="button" className="boton boton-claro" onClick={modificar}>
          {t.modificar}
        </button>
      </div>
    );
  }

  /* ---------- envío exitoso ---------- */
  if (estado === "exito" && ultimo) {
    return (
      <div className={styles.aviso} role="status">
        <p className={`${styles.exito} texto-degradado`}>{ultimo.asiste ? "¡Gracias!" : "Gracias"}</p>
        <p>{ultimo.asiste ? t.exitoSi : t.exitoNo}</p>
        {ultimo.asiste && <p className={styles.resumen}>{resumen(ultimo.invitados)}</p>}
        <button
          type="button"
          className="boton boton-claro"
          // El formulario conserva los datos, solo se vuelve a mostrar
          onClick={() => setEstado("editando")}
        >
          {t.modificar}
        </button>
      </div>
    );
  }

  const enviando = estado === "enviando";

  return (
    <form className={styles.formulario} onSubmit={alEnviar}>
      <p className={styles.limite}>{rellenar(t.limite, { fecha: fechaLimiteLegible() })}</p>

      {/* Sin link personalizado se pide el nombre de la familia */}
      {!familiaLink && (
        <div className={styles.campo}>
          <label htmlFor={`${ids}-familia`}>{t.familiaEtiqueta}</label>
          <input
            id={`${ids}-familia`}
            value={familia}
            onChange={(e) => setFamilia(e.target.value)}
            maxLength={MAX_TEXTO_FAMILIA}
            autoComplete="family-name"
            required
          />
        </div>
      )}

      <fieldset className={styles.pregunta}>
        <legend>{t.pregunta}</legend>
        <div className={styles.opciones}>
          <button
            type="button"
            className={styles.opcion}
            aria-pressed={asiste === true}
            onClick={() => setAsiste(true)}
          >
            {t.si}
          </button>
          <button
            type="button"
            className={styles.opcion}
            aria-pressed={asiste === false}
            onClick={() => setAsiste(false)}
          >
            {t.no}
          </button>
        </div>
      </fieldset>

      {/* Bloque que se despliega con altura animada cuando la respuesta es Sí */}
      <div className={styles.plegable} data-abierto={asiste === true} inert={asiste !== true}>
        <div className={styles.plegableInterior}>
          {maxLugares > 1 && (
            <div className={styles.campo}>
              <label htmlFor={`${ids}-cantidad`}>{t.cuantos}</label>
              <select
                id={`${ids}-cantidad`}
                value={cantidad}
                onChange={(e) => setCantidad(Number(e.target.value))}
              >
                {Array.from({ length: maxLugares }, (_, i) => i + 1).map((n) => (
                  <option key={n} value={n}>
                    {n}
                  </option>
                ))}
              </select>
            </div>
          )}

          <ol className={styles.invitados}>
            {activos.map((inv, i) => (
              <li key={i} className={styles.fila}>
                <span className={styles.numero} aria-hidden="true">
                  {i + 1}
                </span>
                <div className={styles.campo}>
                  <label htmlFor={`${ids}-nombre-${i}`} className="sr-only">
                    {t.nombre} {i + 1}
                  </label>
                  <input
                    id={`${ids}-nombre-${i}`}
                    placeholder={t.nombre}
                    value={inv.nombre}
                    onChange={(e) => cambiarInvitado(i, { nombre: e.target.value })}
                    maxLength={LIMITES.nombre}
                    autoComplete={i === 0 ? "name" : "off"}
                    required={asiste === true}
                  />
                </div>
                <div className={styles.campo}>
                  <label htmlFor={`${ids}-edad-${i}`} className="sr-only">
                    {t.edad} {i + 1}
                  </label>
                  <select
                    id={`${ids}-edad-${i}`}
                    value={inv.edad}
                    onChange={(e) => cambiarInvitado(i, { edad: e.target.value as Edad })}
                  >
                    {EDADES.map((ed) => (
                      <option key={ed} value={ed}>
                        {t.edades[ed]}
                      </option>
                    ))}
                  </select>
                </div>
              </li>
            ))}
          </ol>

          <p className={styles.resumen} aria-live="polite">
            {textoResumen}
          </p>

          {/* Cumpleañero del mes */}
          <div className={styles.extra}>
            <label className={styles.casilla}>
              <input type="checkbox" checked={hayCumple} onChange={(e) => setHayCumple(e.target.checked)} />
              <span>{rellenar(t.cumpleanero, { mes: mesDelEvento() })}</span>
            </label>
            {hayCumple && (
              <div className={styles.cumple}>
                <div className={styles.campo}>
                  <label htmlFor={`${ids}-cumple`}>{t.cumpleaneroNombre}</label>
                  <input
                    id={`${ids}-cumple`}
                    value={cumpleNombre}
                    onChange={(e) => setCumpleNombre(e.target.value)}
                    maxLength={LIMITES.nombre}
                  />
                </div>
                <div className={styles.campo}>
                  <label htmlFor={`${ids}-dia`}>{t.cumpleaneroDia}</label>
                  <input
                    id={`${ids}-dia`}
                    type="number"
                    inputMode="numeric"
                    min={1}
                    max={31}
                    value={cumpleDia}
                    onChange={(e) => setCumpleDia(e.target.value)}
                  />
                </div>
              </div>
            )}
          </div>

          <div className={styles.campo}>
            <label htmlFor={`${ids}-restricciones`}>{t.restricciones}</label>
            <input
              id={`${ids}-restricciones`}
              value={restricciones}
              onChange={(e) => setRestricciones(e.target.value)}
              maxLength={LIMITES.restricciones}
            />
          </div>
        </div>
      </div>

      {asiste !== null && (
        <>
          <div className={styles.campo}>
            <label htmlFor={`${ids}-mensaje`}>{t.mensaje}</label>
            <textarea
              id={`${ids}-mensaje`}
              rows={3}
              value={mensaje}
              onChange={(e) => setMensaje(e.target.value)}
              maxLength={LIMITES.mensaje}
            />
          </div>

          {/* Campo trampa para bots: oculto a la vista y a los lectores de pantalla */}
          <div className={styles.trampa} aria-hidden="true">
            <label htmlFor={`${ids}-website`}>Website</label>
            <input
              id={`${ids}-website`}
              name="website"
              tabIndex={-1}
              autoComplete="off"
              value={website}
              onChange={(e) => setWebsite(e.target.value)}
            />
          </div>

          <button type="submit" className="boton" disabled={enviando}>
            {enviando ? t.enviando : t.enviar}
          </button>
        </>
      )}

      {estado === "error" && (
        <div className={styles.error} role="alert">
          <p>{t.error}</p>
          {error && <p className={styles.detalleError}>{error}</p>}
          <div className="botones">
            <button
              type="button"
              className="boton boton-claro"
              onClick={() => ultimo && void enviar(ultimo)}
              disabled={!ultimo}
            >
              {t.reintentar}
            </button>
            <a
              className="boton"
              href={enlaceConfirmacion(sanitizarFamilia(familia), ultimo)}
              target="_blank"
              rel="noopener noreferrer"
            >
              <IconoWhatsapp />
              {t.porWhatsapp}
            </a>
          </div>
        </div>
      )}
    </form>
  );
}
