"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import styles from "./generador.module.css";

/** Formulario del PIN. El route handler valida y guarda la cookie httpOnly */
export default function AccesoPin() {
  const router = useRouter();
  const [pin, setPin] = useState("");
  const [error, setError] = useState("");
  const [enviando, setEnviando] = useState(false);

  const entrar = async (e: FormEvent) => {
    e.preventDefault();
    setEnviando(true);
    setError("");
    try {
      const res = await fetch("/api/generador", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ pin }),
      });
      const datos = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string };
      if (!res.ok || !datos.ok) throw new Error(datos.error || "No se pudo entrar");
      // Vuelve a pedir la página al servidor, ahora con la cookie
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "No se pudo entrar");
      setEnviando(false);
    }
  };

  return (
    <form className={`tarjeta ${styles.acceso}`} onSubmit={entrar}>
      <label htmlFor="pin">PIN de acceso</label>
      <input
        id="pin"
        type="password"
        inputMode="numeric"
        autoComplete="current-password"
        value={pin}
        onChange={(e) => setPin(e.target.value)}
        required
        autoFocus
      />
      {error && (
        <p className={styles.error} role="alert">
          {error}
        </p>
      )}
      <button type="submit" className="boton" disabled={enviando || !pin}>
        {enviando ? "Entrando…" : "Entrar"}
      </button>
    </form>
  );
}
