import { useSyncExternalStore } from "react";

const STORAGE_KEY = "portfolio-motion";
const OFF_CLASS = "motion-off";

// Animações ligadas por padrão; o botão no menu grava "off" e desliga.
function readStoredEnabled() {
  if (typeof window === "undefined") return true;
  try {
    return window.localStorage.getItem(STORAGE_KEY) !== "off";
  } catch {
    return true;
  }
}

let motionEnabled = readStoredEnabled();
const listeners = new Set();

function applyToDocument() {
  if (typeof document === "undefined") return;
  document.documentElement.classList.toggle(OFF_CLASS, !motionEnabled);
}

/** Lê a escolha salva e marca o <html> antes do primeiro render. */
export function initMotionPreference() {
  motionEnabled = readStoredEnabled();
  applyToDocument();
}

/** Estado atual (não reativo). */
export function isMotionEnabled() {
  return motionEnabled;
}

/** true quando o usuário desligou as animações. */
export function prefersReducedMotion() {
  return !motionEnabled;
}

export function setMotionEnabled(enabled) {
  const next = Boolean(enabled);
  if (next === motionEnabled) return;

  motionEnabled = next;
  try {
    if (next) window.localStorage.removeItem(STORAGE_KEY);
    else window.localStorage.setItem(STORAGE_KEY, "off");
  } catch {
    // sem acesso ao localStorage: a escolha vale só para esta aba
  }
  applyToDocument();
  listeners.forEach((listener) => listener());
}

export function toggleMotion() {
  setMotionEnabled(!motionEnabled);
}

function subscribe(listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function getSnapshot() {
  return !motionEnabled;
}

/** Versão reativa (para componentes): false com animações ligadas, true desligadas. */
export function useReducedMotionPref() {
  return useSyncExternalStore(subscribe, getSnapshot, () => false);
}
