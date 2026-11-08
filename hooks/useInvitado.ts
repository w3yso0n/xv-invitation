"use client";

import { useSearchParams } from "next/navigation";
import { sanitizarFamilia, sanitizarLugares } from "@/lib/utilidades";

/**
 * Lee ?f= (familia) y ?n= (lugares) del link personalizado, ya sanitizados.
 * Debe usarse dentro de un <Suspense>.
 */
export function useInvitado() {
  const params = useSearchParams();
  const familia = sanitizarFamilia(params.get("f"));
  const lugares = sanitizarLugares(params.get("n"));
  return { familia, lugares };
}
