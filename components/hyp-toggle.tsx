"use client";

import { useEffect, useSyncExternalStore } from "react";

const CHANGE_EVENT = "mijo:hyp-change";

// Repli en mémoire si localStorage est indisponible (navigation privée…).
const memory = new Map<string, boolean>();

function read(key: string): boolean {
  try {
    const stored = window.localStorage.getItem(key);
    if (stored !== null) return stored !== "0";
  } catch {}
  return memory.get(key) ?? true;
}

function write(key: string, visible: boolean) {
  memory.set(key, visible);
  try {
    window.localStorage.setItem(key, visible ? "1" : "0");
  } catch {}
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

function subscribe(onChange: () => void) {
  window.addEventListener("storage", onChange);
  window.addEventListener(CHANGE_EVENT, onChange);
  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener(CHANGE_EVENT, onChange);
  };
}

/**
 * Bouton « Hypothèses visibles / masquées » : affiche ou masque les pastilles
 * .hyp (chiffres et allégations encore à valider) via la classe body.clean.
 * Le choix est mémorisé dans localStorage, sous une clé propre à chaque page.
 */
export function HypToggle({ storageKey }: { storageKey: string }) {
  const visible = useSyncExternalStore(
    subscribe,
    () => read(storageKey),
    () => true,
  );

  useEffect(() => {
    document.body.classList.toggle("clean", !visible);
    return () => document.body.classList.remove("clean");
  }, [visible]);

  return (
    <button
      className="hyptoggle"
      type="button"
      aria-pressed={visible}
      onClick={() => write(storageKey, !visible)}
    >
      <i aria-hidden="true" />
      <span>{visible ? "Hypothèses visibles" : "Hypothèses masquées"}</span>
    </button>
  );
}
