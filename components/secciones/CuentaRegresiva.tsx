"use client";

import { useEffect, useState } from "react";
import { CONFIG } from "@/lib/config";
import { enlaceGoogleCalendar, inicioDelDiaEvento } from "@/lib/utilidades";
import { Calendario } from "../Iconos";

type Estado =
  | { tipo: "cargando" }
  | { tipo: "falta" | "hoy"; partes: [number, number, number, number] | null }
  | { tipo: "pasado" };

const EVENTO = new Date(CONFIG.fechaISO).getTime();
const INICIO_DIA = inicioDelDiaEvento().getTime();
// El "gran día" dura hasta la madrugada siguiente (30 h desde las 00:00)
const FIN_DIA = INICIO_DIA + 30 * 3_600_000;

function calcular(ahora: number): Estado {
  if (ahora >= FIN_DIA) return { tipo: "pasado" };
  const restante = EVENTO - ahora;
  const partes: [number, number, number, number] | null =
    restante > 0
      ? [
          Math.floor(restante / 86_400_000),
          Math.floor(restante / 3_600_000) % 24,
          Math.floor(restante / 60_000) % 60,
          Math.floor(restante / 1000) % 60,
        ]
      : null;
  return { tipo: ahora >= INICIO_DIA ? "hoy" : "falta", partes };
}

const dos = (n: number) => String(n).padStart(2, "0");

export default function CuentaRegresiva() {
  // En el servidor y en el primer render del cliente se muestra "–" para evitar diferencias de hidratación
  const [estado, setEstado] = useState<Estado>({ tipo: "cargando" });

  useEffect(() => {
    const actualizar = () => setEstado(calcular(Date.now()));
    actualizar();
    const id = window.setInterval(actualizar, 1000);
    return () => window.clearInterval(id);
  }, []);

  const t = CONFIG.textos.cuenta;

  if (estado.tipo === "pasado") {
    return (
      <div className="cuenta">
        <p className="cuenta-mensaje">{t.gracias}</p>
      </div>
    );
  }

  const partes = estado.tipo === "cargando" ? null : estado.partes;
  const mostrarContador = estado.tipo !== "hoy" || partes !== null;

  return (
    <>
      <div className="cuenta">
        {estado.tipo === "hoy" ? (
          <p className="cuenta-mensaje" role="status">{t.hoy}</p>
        ) : (
          <p className="cuenta-titulo">{t.titulo}</p>
        )}
        {mostrarContador && (
          <div className="contador" role="timer" aria-live="off">
            {t.unidades.map((unidad, i) => (
              <div key={unidad} className="contador-celda">
                <span className="contador-numero">{partes ? (i === 0 ? partes[0] : dos(partes[i])) : "–"}</span>
                <span className="contador-unidad">{unidad}</span>
              </div>
            ))}
          </div>
        )}
      </div>
      {estado.tipo !== "hoy" && (
        <div className="botones reservar">
          <a className="boton" href={enlaceGoogleCalendar(CONFIG.urlSitio)} target="_blank" rel="noopener noreferrer">
            <Calendario />
            {t.reservar}
          </a>
        </div>
      )}
    </>
  );
}
