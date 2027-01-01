import { useCallback } from "react";
import { useLenis } from "lenis/react";

/** Altura da barra fixa + respiro, para o título da seção não ficar escondido. */
export const NAV_OFFSET = -84;

const EASE_OUT_CUBIC = (t) => 1 - Math.pow(1 - t, 3);

export function prefersReducedMotion() {
  return (
    typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

/**
 * Rola até uma âncora (#id).
 * - Com Lenis ativo: usa o scrollTo do Lenis (um único movimento suave, sem conflito
 *   com o smooth nativo do navegador).
 * - Sem Lenis (prefers-reduced-motion ou ambiente sem provider): usa o scroll nativo,
 *   instantâneo quando o usuário pediu menos movimento.
 */
export function scrollToHash(hash, { lenis, offset = NAV_OFFSET } = {}) {
  if (typeof document === "undefined") return;
  const id = hash && hash.startsWith("#") ? hash : `#${hash}`;
  const el = id && id !== "#" ? document.querySelector(id) : null;
  if (!el) return;

  const reduced = prefersReducedMotion();

  if (lenis && !reduced) {
    lenis.scrollTo(el, {
      offset,
      duration: 1.05,
      easing: EASE_OUT_CUBIC,
      force: true,
    });
    return;
  }

  const top = el.getBoundingClientRect().top + window.scrollY + offset;
  window.scrollTo({
    top: Math.max(0, top),
    behavior: reduced ? "auto" : "smooth",
  });
}

/** Hook de conveniência: devolve uma função (hash) => void já ligada ao Lenis. */
export function useSectionScroll(offset = NAV_OFFSET) {
  const lenis = useLenis();
  return useCallback(
    (hash) => scrollToHash(hash, { lenis, offset }),
    [lenis, offset]
  );
}
