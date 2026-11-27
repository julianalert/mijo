"use client";

import Image from "next/image";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useBoxComposer } from "@/components/box/use-box-composer";
import type { Plan, Sauce } from "@/lib/catalog/types";
import { formatEuros, shippingLabel } from "@/lib/format";
import { PALET_PHOTOS } from "@/lib/images";
import { Moon } from "./moons";

export function BoxComposer({ plans, sauces }: { plans: Plan[]; sauces: Sauce[] }) {
  const box = useBoxComposer({ plans, sauces, source: "playful" });
  const preview = usePaletPreview(sauces);
  const { plan, counts, total, remaining } = box;

  let orderLabel = "Commander →";
  if (box.isPending) orderLabel = "Envoi…";
  else if (remaining > 0) orderLabel = `Encore ${remaining} palet${remaining > 1 ? "s" : ""}`;

  return (
    <>
      <div className="plans" role="group" aria-label="Taille de la box">
        {plans.map((p) => (
          <button
            key={p.id}
            className="plan"
            type="button"
            aria-pressed={p.id === plan.id}
            onClick={() => box.selectPlan(p.id)}
          >
            {p.badge && <span className="flag">{p.badge}</span>}
            <span className="name">{p.name}</span>
            <span className="price">{formatEuros(p.priceCents)}</span>
            <span className="per">
              {p.paletCount} palets · {p.paletCount} assiettes ·{" "}
              {formatEuros(p.priceCents / p.paletCount)} l’assiette
            </span>
            <span className="desc">
              {p.description} Livraison : {shippingLabel(p.freeShipping).toLowerCase()}.
            </span>
            <span className="moons">
              {Array.from({ length: p.paletCount }, (_, i) => (
                <Moon key={i} color="#E8431F" width={16} height={9} />
              ))}
            </span>
          </button>
        ))}
      </div>

      <div className="composer">
        <div>
          <h3>Compose ta box</h3>
          <p className="sub">Choisis {plan.paletCount} palets, panache comme tu veux.</p>
          <div>
            {sauces.map((s) => {
              const count = counts[s.id] ?? 0;
              const photo = PALET_PHOTOS[s.id];
              return (
                <div className="row" key={s.id}>
                  {photo ? (
                    <button
                      type="button"
                      className="palbtn"
                      aria-label={`Voir le palet ${s.name} en grand`}
                      {...preview.triggerProps(s.id)}
                    >
                      <Image className="pal real" src={photo} alt="" width={68} height={68} />
                    </button>
                  ) : (
                    <Moon color={s.color} width={68} height={36} />
                  )}
                  <span className="nm">
                    {s.name}
                    <span>{s.tagline}</span>
                  </span>
                  <span className="stepper">
                    <button
                      type="button"
                      aria-label={`Retirer un palet ${s.name}`}
                      disabled={count === 0}
                      onClick={() => box.step(s.id, -1)}
                    >
                      −
                    </button>
                    <output>{count}</output>
                    <button
                      type="button"
                      aria-label={`Ajouter un palet ${s.name}`}
                      disabled={remaining <= 0}
                      onClick={() => box.step(s.id, 1)}
                    >
                      +
                    </button>
                  </span>
                </div>
              );
            })}
          </div>
        </div>
        <div className="summary" aria-live="polite">
          <div className="sumline">
            <span>Palets</span>
            <b>
              {total} / {plan.paletCount}
            </b>
          </div>
          <div className="bar">
            <i style={{ width: `${(100 * total) / plan.paletCount}%` }} />
          </div>
          <div className="sumline">
            <span>Assiettes</span>
            <b>{total}</b>
          </div>
          <div className="sumline">
            <span>Par assiette</span>
            <b>{formatEuros(plan.priceCents / plan.paletCount)}</b>
          </div>
          <div className="sumline">
            <span>Livraison</span>
            <b>{shippingLabel(plan.freeShipping)}</b>
          </div>
          <div className="sumtotal">
            <span>Total</span>
            <b>{formatEuros(plan.priceCents)}</b>
          </div>
          <button
            className="btn red"
            type="button"
            disabled={remaining !== 0 || box.isPending}
            onClick={box.order}
          >
            {orderLabel}
          </button>
          <p className="notice">{box.notice}</p>
        </div>
      </div>

      {preview.overlay}
    </>
  );
}

const PEEK_WIDTH = 300;

/**
 * Photo du palet : aperçu flottant au survol (souris uniquement), fenêtre
 * modale au clic. `triggerProps(id)` se pose sur chaque bouton, `overlay` se
 * rend une fois. L'overlay est monté dans <body>, comme sur la maquette, pour
 * ne pas hériter des couleurs de la section des box.
 */
function usePaletPreview(sauces: Sauce[]) {
  const [peek, setPeek] = useState<{ id: string; on: boolean } | null>(null);
  const [modalId, setModalId] = useState<string | null>(null);
  const peekRef = useRef<HTMLDivElement>(null);
  const anchorRef = useRef<DOMRect | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  // Place l'aperçu à droite du bouton, ou à gauche s'il déborde.
  useLayoutEffect(() => {
    const el = peekRef.current;
    const r = anchorRef.current;
    if (!el || !r || !peek?.on) return;
    const h = el.offsetHeight || 420;
    let x = r.right + 16;
    if (x + PEEK_WIDTH > window.innerWidth - 12) x = r.left - PEEK_WIDTH - 16;
    const y = Math.min(Math.max(12, r.top + r.height / 2 - h / 2), window.innerHeight - h - 12);
    el.style.left = `${x}px`;
    el.style.top = `${y}px`;
  }, [peek]);

  // Modale ouverte : focus sur « Fermer », Échap pour fermer.
  useEffect(() => {
    if (!modalId) return;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setModalId(null);
      triggerRef.current?.focus();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [modalId]);

  function closeModal() {
    setModalId(null);
    triggerRef.current?.focus();
  }

  const triggerProps = (sauceId: string) => ({
    onMouseEnter: (e: React.MouseEvent<HTMLButtonElement>) => {
      if (!window.matchMedia("(hover: hover)").matches) return;
      anchorRef.current = e.currentTarget.getBoundingClientRect();
      setPeek({ id: sauceId, on: true });
    },
    onMouseLeave: () => setPeek((p) => (p ? { ...p, on: false } : p)),
    onClick: (e: React.MouseEvent<HTMLButtonElement>) => {
      triggerRef.current = e.currentTarget;
      setPeek((p) => (p ? { ...p, on: false } : p));
      setModalId(sauceId);
    },
  });

  const peekSauce = peek ? sauces.find((s) => s.id === peek.id) : undefined;
  const modalSauce = modalId ? sauces.find((s) => s.id === modalId) : undefined;
  const peekPhoto = peekSauce && PALET_PHOTOS[peekSauce.id];
  const modalPhoto = modalSauce && PALET_PHOTOS[modalSauce.id];

  // Rien à monter avant la première interaction (et donc jamais côté serveur).
  const overlay = (peek || modalId) && createPortal(
    <>
      <div ref={peekRef} className={peek?.on ? "peek on" : "peek"} aria-hidden="true">
        {peekSauce && peekPhoto && (
          <>
            <Image src={peekPhoto} alt="" sizes={`${PEEK_WIDTH}px`} loading="eager" />
            <div className="cap">
              <b>{peekSauce.name}</b>
              <span>{peekSauce.tagline}</span>
            </div>
          </>
        )}
      </div>

      {modalSauce && modalPhoto && (
        <div
          className="modal"
          role="dialog"
          aria-modal="true"
          aria-labelledby="palet-modal-name"
          onClick={(e) => {
            if (e.target === e.currentTarget) closeModal();
          }}
        >
          <div className="box">
            <button ref={closeRef} className="x" type="button" aria-label="Fermer" onClick={closeModal}>
              ×
            </button>
            <Image
              src={modalPhoto}
              alt={`Palet surgelé ${modalSauce.name}`}
              sizes="(max-width: 492px) 100vw, 460px"
              loading="eager"
            />
            <div className="cap">
              <b id="palet-modal-name">{modalSauce.name}</b>
              <span>{modalSauce.tagline}</span>
            </div>
          </div>
        </div>
      )}
    </>,
    document.body,
  );

  return { triggerProps, overlay };
}
