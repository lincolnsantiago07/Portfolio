import { useEffect, useState } from "react";

const QUERY = "(prefers-reduced-motion: reduce)";

/**
 * O parâmetro ?motion=full adiciona a classe `force-motion` no <html> e libera
 * as animações só naquela aba — útil para pré-visualizar o site em máquinas
 * que pedem menos movimento. Sem o parâmetro, o padrão acessível continua.
 */
export function isMotionForced() {
  if (typeof document === "undefined") return false;
  return document.documentElement.classList.contains("force-motion");
}

function systemAsksReduced() {
  return (
    typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia(QUERY).matches
  );
}

/** Preferência efetiva: respeita o sistema, a menos que ?motion=full esteja ativo. */
export function prefersReducedMotion() {
  return systemAsksReduced() && !isMotionForced();
}

/** Versão reativa (para componentes): acompanha mudanças do sistema. */
export function useReducedMotionPref() {
  const [reduced, setReduced] = useState(() => prefersReducedMotion());

  useEffect(() => {
    if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
      return undefined;
    }
    const mql = window.matchMedia(QUERY);
    const update = () => setReduced(mql.matches && !isMotionForced());
    update();
    mql.addEventListener("change", update);
    return () => mql.removeEventListener("change", update);
  }, []);

  return reduced;
}
