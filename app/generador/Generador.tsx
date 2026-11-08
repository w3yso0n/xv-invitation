"use client";

import QRCode from "qrcode";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { CONFIG } from "@/lib/config";
import { enlaceWhatsapp, rellenar, sanitizarFamilia, sanitizarLugares, textoLugares } from "@/lib/utilidades";
import BotonCopiar from "@/components/BotonCopiar";
import styles from "./generador.module.css";

type Fila = { familia: string; lugares: number; link: string; mensaje: string };
type Problema = { linea: number; texto: string };

const COLOR_QR = { dark: "#3A5266", light: "#FFFFFF" };

/**
 * Convierte el texto pegado desde Excel en filas.
 * Cada línea es "familia TAB lugares". También acepta ; o , como separador.
 */
function interpretar(texto: string, base: string): { filas: Fila[]; problemas: Problema[] } {
  const filas: Fila[] = [];
  const problemas: Problema[] = [];

  texto.split(/\r?\n/).forEach((linea, i) => {
    if (!linea.trim()) return;
    const separador = linea.includes("\t") ? "\t" : linea.includes(";") ? ";" : ",";
    const partes = linea.split(separador);
    const crudoLugares = (partes.pop() ?? "").trim();
    const familia = sanitizarFamilia(partes.join(" "));
    const lugares = /^\d+$/.test(crudoLugares) ? sanitizarLugares(crudoLugares) : null;

    if (!familia || lugares === null) {
      // La primera línea suele ser el encabezado de Excel; no se marca como problema
      if (i > 0 || /\d/.test(crudoLugares)) problemas.push({ linea: i + 1, texto: linea });
      return;
    }

    const params = new URLSearchParams({ f: familia, n: String(lugares) });
    const link = `${base}/?${params.toString()}`;
    const mensaje = rellenar(CONFIG.textos.whatsapp.invitacion, {
      familia,
      lugares: textoLugares(lugares),
      link,
      nombre: CONFIG.nombre,
    });
    filas.push({ familia, lugares, link, mensaje });
  });

  return { filas, problemas };
}

/** Escapa un valor para CSV */
const celda = (v: string | number) => `"${String(v).replace(/"/g, '""')}"`;

function descargar(nombre: string, contenido: Blob | string) {
  const a = document.createElement("a");
  const url = typeof contenido === "string" ? contenido : URL.createObjectURL(contenido);
  a.href = url;
  a.download = nombre;
  document.body.appendChild(a);
  a.click();
  a.remove();
  if (typeof contenido !== "string") window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

const nombreSeguro = (texto: string) =>
  texto
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-zA-Z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .toLowerCase() || "invitacion";

function Qr({ fila }: { fila: Fila }) {
  const lienzo = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (lienzo.current) {
      QRCode.toCanvas(lienzo.current, fila.link, { width: 192, margin: 1, color: COLOR_QR }).catch(() => {});
    }
  }, [fila.link]);

  const bajar = async () => {
    const dataUrl = await QRCode.toDataURL(fila.link, { width: 800, margin: 2, color: COLOR_QR });
    descargar(`qr-${nombreSeguro(fila.familia)}.png`, dataUrl);
  };

  return (
    <button type="button" className={styles.qr} onClick={bajar} aria-label={`Descargar QR de ${fila.familia}`}>
      <canvas ref={lienzo} width={192} height={192} />
      <span>Descargar</span>
    </button>
  );
}

export default function Generador() {
  const router = useRouter();
  const [texto, setTexto] = useState("");
  const [base, setBase] = useState(CONFIG.urlSitio);

  // Sin urlSitio en CONFIG se usa la dirección actual del navegador
  useEffect(() => {
    if (!CONFIG.urlSitio) setBase(window.location.origin);
  }, []);

  const { filas, problemas } = useMemo(() => interpretar(texto, base.replace(/\/+$/, "")), [texto, base]);
  const totalLugares = filas.reduce((s, f) => s + f.lugares, 0);

  const exportarCsv = () => {
    const encabezado = ["familia", "lugares", "link", "whatsapp"].map(celda).join(",");
    const lineas = filas.map((f) => [f.familia, f.lugares, f.link, enlaceWhatsapp(f.mensaje)].map(celda).join(","));
    // El BOM hace que Excel abra el archivo con acentos correctos
    const blob = new Blob(["﻿" + [encabezado, ...lineas].join("\r\n")], { type: "text/csv;charset=utf-8" });
    descargar("links-invitacion.csv", blob);
  };

  const salir = async () => {
    await fetch("/api/generador", { method: "DELETE" }).catch(() => {});
    router.refresh();
  };

  return (
    <div className={styles.generador}>
      <div className={`tarjeta ${styles.entrada}`}>
        <label htmlFor="lista">
          Pega desde Excel dos columnas: <strong>familia</strong> y <strong>lugares</strong>
        </label>
        <textarea
          id="lista"
          rows={8}
          value={texto}
          onChange={(e) => setTexto(e.target.value)}
          placeholder={"Familia López\t4\nFamilia Hernández\t2"}
          spellCheck={false}
        />
        <label htmlFor="base">Dirección base de la invitación</label>
        <input id="base" value={base} onChange={(e) => setBase(e.target.value)} inputMode="url" />

        <div className={styles.barra}>
          <p>
            {filas.length} {filas.length === 1 ? "familia" : "familias"} · {textoLugares(totalLugares)}
          </p>
          <div className="botones">
            <button type="button" className="boton" onClick={exportarCsv} disabled={filas.length === 0}>
              Exportar CSV
            </button>
            <button type="button" className="boton boton-claro" onClick={salir}>
              Salir
            </button>
          </div>
        </div>

        {problemas.length > 0 && (
          <div className={styles.error} role="status">
            <p>Estas líneas no se pudieron leer (revisa que tengan familia y un número de 1 a 20):</p>
            <ul>
              {problemas.map((p) => (
                <li key={p.linea}>
                  Línea {p.linea}: <code>{p.texto}</code>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {filas.length > 0 && (
        <div className={styles.tablaContenedor}>
          <table className={styles.tabla}>
            <thead>
              <tr>
                <th scope="col">Familia</th>
                <th scope="col">Lugares</th>
                <th scope="col">Link</th>
                <th scope="col">Acciones</th>
                <th scope="col">QR</th>
              </tr>
            </thead>
            <tbody>
              {filas.map((f, i) => (
                <tr key={`${i}-${f.link}`}>
                  <td data-titulo="Familia">{f.familia}</td>
                  <td data-titulo="Lugares">{f.lugares}</td>
                  <td data-titulo="Link" className={styles.link}>
                    <a href={f.link} target="_blank" rel="noopener noreferrer">
                      {f.link}
                    </a>
                  </td>
                  <td data-titulo="Acciones">
                    <div className={styles.acciones}>
                      <a className="boton" href={enlaceWhatsapp(f.mensaje)} target="_blank" rel="noopener noreferrer">
                        Enviar por WhatsApp
                      </a>
                      <BotonCopiar texto={f.link} etiquetaAccesible={`Copiar link de ${f.familia}`} />
                    </div>
                  </td>
                  <td data-titulo="QR">
                    <Qr fila={f} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
