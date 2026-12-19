import type { CSSProperties } from "react";

export type Vars = CSSProperties & Record<`--${string}`, string | number>;
type Cleanup = (() => void) | undefined;

export const reduced = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

const GLYPHS = "X六0@ƒ1{!<>-_/[]░▒▓—∂©∆≈√∫=+*^?#λ$";
const glyph = () => GLYPHS[(Math.random() * GLYPHS.length) | 0];

/** Time-based text decode: letters resolve left→right out of random glyphs. */
export function decode(el: HTMLElement, text: string, ms = 750): () => void {
  if (reduced()) { el.textContent = text; return () => {}; }
  let raf = 0, last = 0;
  const t0 = performance.now();
  const tick = (now: number) => {
    const p = Math.min((now - t0) / ms, 1);
    if (p === 1) { el.textContent = text; return; }
    if (now - last > 40) {
      last = now;
      const n = Math.floor(p * text.length);
      el.textContent = [...text].map((c, i) => (c === " " || i < n ? c : glyph())).join("");
    }
    raf = requestAnimationFrame(tick);
  };
  raf = requestAnimationFrame(tick);
  return () => cancelAnimationFrame(raf);
}

let io: IntersectionObserver | undefined;
const observer = () =>
  (io ??= new IntersectionObserver(
    (entries) => {
      for (const e of entries) if (e.isIntersecting) { e.target.classList.add("in"); io!.unobserve(e.target); }
    },
    { threshold: 0.12, rootMargin: "0px 0px -6% 0px" },
  ));

/** Ref callback: staggered blur-in reveal when the element scrolls into view. */
export const reveal = (i = 0) => (el: HTMLElement | null): Cleanup => {
  if (!el) return;
  el.classList.add("rv");
  el.style.setProperty("--i", String(i % 8));
  observer().observe(el);
  return () => observer().unobserve(el);
};

/** Ref callback: lerp-smoothed 3D tilt + cursor spotlight (desktop pointers only). */
export function tilt(el: HTMLElement | null): Cleanup {
  if (!el || reduced() || !matchMedia("(hover: hover)").matches) return;
  el.style.transition = "border-color .2s, background .2s"; // no CSS transform transition: JS already smooths
  let tx = 0, ty = 0, tl = 0, x = 0, y = 0, l = 0, raf = 0;
  const frame = () => {
    x += (tx - x) * 0.14; y += (ty - y) * 0.14; l += (tl - l) * 0.14;
    const busy = Math.abs(tx - x) + Math.abs(ty - y) + Math.abs(tl - l) > 0.02 || tl !== 0;
    el.style.transform = busy ? `perspective(900px) rotateX(${y.toFixed(2)}deg) rotateY(${x.toFixed(2)}deg) translateY(${l.toFixed(2)}px)` : "";
    raf = busy ? requestAnimationFrame(frame) : 0;
  };
  const kick = () => { raf ||= requestAnimationFrame(frame); };
  const move = (e: PointerEvent) => {
    const r = el.getBoundingClientRect();
    tx = ((e.clientX - r.left) / r.width - 0.5) * 10;
    ty = (0.5 - (e.clientY - r.top) / r.height) * 10;
    tl = -4;
    el.style.setProperty("--mx", `${e.clientX - r.left}px`);
    el.style.setProperty("--my", `${e.clientY - r.top}px`);
    kick();
  };
  const leave = () => { tx = ty = tl = 0; kick(); };
  el.addEventListener("pointermove", move);
  el.addEventListener("pointerleave", leave);
  return () => {
    cancelAnimationFrame(raf);
    el.removeEventListener("pointermove", move);
    el.removeEventListener("pointerleave", leave);
  };
}

/** reveal + tilt in one ref. */
export const fx = (i = 0) => (el: HTMLElement | null): Cleanup => {
  const a = reveal(i)(el), b = tilt(el);
  return () => { a?.(); b?.(); };
};
