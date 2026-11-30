"use client";

import { useEffect } from "react";

/**
 * Плавная прокрутка Lenis на компьютере (с мышью): подгружается отдельно, после первого экрана.
 * Якорные ссылки с отступом под шапку, внутри открытых окон (dialog) прокрутка своя, пока открыто окно,
 * Lenis стоит. На телефоне (pointer: coarse) и при «уменьшить движение» не включается.
 */
export function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || window.matchMedia("(pointer: coarse)").matches) return;
    let alive = true;
    let cleanup = () => {};
    import("lenis").then(({ default: Lenis }) => {
      if (!alive) return;
      const lenis = new Lenis({
        lerp: 0.09,
        autoRaf: true,
        anchors: { offset: -88 },
        prevent: (node: HTMLElement) => !!node.closest("dialog"),
      });
      const w = window as Window & { __lenis?: unknown };
      w.__lenis = lenis;
      const mo = new MutationObserver(() => (document.querySelector("dialog[open]") ? lenis.stop() : lenis.start()));
      mo.observe(document.body, { subtree: true, attributes: true, attributeFilter: ["open"] });
      cleanup = () => {
        mo.disconnect();
        lenis.destroy();
        delete w.__lenis;
      };
    });
    return () => {
      alive = false;
      cleanup();
    };
  }, []);
  return null;
}
