import type { Audience } from "./content";

export const PREFILL_EVENT = "nil:prefill";

export type Prefill = { message?: string; audience?: Audience; interest?: string };

/** Deja el formulario de propuesta ya preparado según el botón que se pulsó. */
export function prefillContact(detail: Prefill) {
  window.dispatchEvent(new CustomEvent<Prefill>(PREFILL_EVENT, { detail }));
}
