"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import { gsap, MOTION, ScrollTrigger } from "@/lib/motion";
import s from "./V9.module.css";

/** Селектор по классам CSS-модуля (пропуская отсутствующие) */
const cls = (...names: (string | undefined)[]) =>
  names
    .filter((n): n is string => !!n)
    .map((n) => `.${CSS.escape(n)}`)
    .join(",") || ":not(*)";

/** Сглаживание scrub: прогресс догоняет прокрутку примерно за секунду, без рывков */
const SCRUB = 1;

/**
 * Движение варианта 9, одно место на всю страницу. Только без «уменьшить движение» (gsap.matchMedia
 * откатывает всё при смене настройки и при уходе со страницы).
 * - Lenis с мягким lerp на компьютере (мышь/тачпад), синхронизирован с ScrollTrigger через тикер GSAP.
 * - Первый экран: знак разлетается на прокрутке (--sp для CSS), со сглаживанием.
 * - «О нас»: слова утверждения проявляются по очереди.
 * - Содержимое секций поднимается группой (заголовок, сетка карточек), а не каждой карточкой отдельно:
 *   одновременно движется мало.
 * - Фото-карточки: снимок чуть медленнее карточки (параллакс), карточки-панели мягко «доезжают» до размера.
 * - Курак: прогресс сборки (--p) в кремовой карточке.
 * Без JS и при «уменьшить движение» всё сразу на месте.
 */
export function Motion() {
  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add(MOTION, () => {
      /* ---------- Плавная прокрутка (только точный указатель: на телефоне родная прокрутка) ---------- */
      let lenis: Lenis | null = null;
      let mo: MutationObserver | null = null;
      const tick = (t: number) => lenis?.raf(t * 1000);
      const w = window as Window & { __lenis?: Lenis };
      if (window.matchMedia("(pointer: fine)").matches) {
        lenis = new Lenis({
          lerp: 0.075,
          wheelMultiplier: 0.9,
          anchors: { offset: -88 },
          prevent: (node: HTMLElement) => !!node.closest("dialog"),
        });
        w.__lenis = lenis;
        lenis.on("scroll", ScrollTrigger.update);
        gsap.ticker.add(tick);
        gsap.ticker.lagSmoothing(0);
        const l = lenis;
        mo = new MutationObserver(() => (document.querySelector("dialog[open]") ? l.stop() : l.start()));
        mo.observe(document.body, { subtree: true, attributes: true, attributeFilter: ["open"] });
      }

      const all = <T extends Element = HTMLElement>(sel: string) => gsap.utils.toArray<T>(sel);

      /* ---------- Первый экран: разлёт знака ---------- */
      const hero = document.querySelector<HTMLElement>(cls(s.hero));
      if (hero) {
        gsap.fromTo(
          hero,
          { "--sp": 0 },
          { "--sp": 1, ease: "none", scrollTrigger: { trigger: hero, start: "top top", end: "bottom top", scrub: 1.2 } },
        );
      }

      /* ---------- «О нас»: слова проявляются ---------- */
      const words = all(cls(s.sw));
      const statement = words[0]?.parentElement;
      if (statement) {
        gsap.fromTo(
          words,
          { opacity: 0.18 },
          { opacity: 1, ease: "none", stagger: 0.1, scrollTrigger: { trigger: statement, start: "top 80%", end: "bottom 45%", scrub: SCRUB } },
        );
      }

      /* ---------- Содержимое секций: группами ---------- */
      const groups = cls(
        s.secHead,
        s.statementSide,
        s.cards,
        s.promo,
        s.bundlesHead,
        s.bundleList,
        s.caseGrid,
        s.statGrid,
        s.statsFoot,
        s.people,
        s.teamFoot,
        s.logos,
        s.reviewsTitle,
        s.reviews,
        s.principles,
        s.formGrid,
        s.footGrid,
      );
      for (const el of all(groups)) {
        gsap.fromTo(
          el,
          { autoAlpha: 0, y: 36 },
          { autoAlpha: 1, y: 0, ease: "power2.out", scrollTrigger: { trigger: el, start: "top 95%", end: "top 66%", scrub: SCRUB } },
        );
      }

      /* ---------- Фото-карточки: параллакс снимка ---------- */
      for (const fig of all(cls(s.band))) {
        const img = fig.querySelector("img");
        if (!img) continue;
        gsap.fromTo(
          img,
          { yPercent: -6 },
          { yPercent: 6, ease: "none", scrollTrigger: { trigger: fig, start: "top bottom", end: "bottom top", scrub: 1.2 } },
        );
      }

      /* ---------- Карточки-панели доезжают до полного размера ---------- */
      for (const el of all(cls(s.stats, s.process, s.formPanel))) {
        gsap.fromTo(
          el,
          { scale: 0.965 },
          { scale: 1, ease: "power2.out", scrollTrigger: { trigger: el, start: "top bottom", end: "top 50%", scrub: SCRUB } },
        );
      }

      /* ---------- Курак: лоскуты слетаются в кремовой карточке ---------- */
      const quilt = document.querySelector<HTMLElement>(cls(s.reveal));
      if (quilt) {
        gsap.fromTo(
          quilt,
          { "--p": 0 },
          { "--p": 1, ease: "none", scrollTrigger: { trigger: quilt, start: "top bottom", end: "bottom bottom", scrub: 1.2 } },
        );
      }

      const refresh = () => ScrollTrigger.refresh();
      document.fonts?.ready.then(refresh).catch(() => {});

      return () => {
        mo?.disconnect();
        gsap.ticker.remove(tick);
        lenis?.destroy();
        if (w.__lenis === lenis) delete w.__lenis;
      };
    });
    return () => mm.revert();
  }, []);
  return null;
}
