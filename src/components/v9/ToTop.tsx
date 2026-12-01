"use client";

import type { Lang } from "@/content/kurak";
import { V9 } from "@/content/v9";
import { getLenis } from "@/lib/motion";
import s from "./V9.module.css";

/**
 * Подвал: небольшая скруглённая кнопка «Вверх» с тонкой стрелкой. Плавно возвращает к началу страницы
 * (Lenis на компьютере, иначе встроенная плавная прокрутка; при «уменьшить движение» сразу) и переводит
 * фокус на знак в шапке, чтобы с клавиатуры продолжить сверху. Без JS работает как ссылка на #top.
 */
export function ToTop({ lang }: { lang: Lang }) {
  function onClick(e: React.MouseEvent<HTMLAnchorElement>) {
    e.preventDefault();
    e.stopPropagation(); // якоря Lenis слушают window: здесь прокрутка своя, с длительностью
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const lenis = getLenis();
    if (lenis && !reduce) lenis.scrollTo(0, { duration: 1.6, force: true });
    else window.scrollTo({ top: 0, behavior: reduce ? "instant" : "smooth" });
    document.querySelector<HTMLElement>("header a")?.focus({ preventScroll: true });
  }

  return (
    <a href="#top" className={s.toTop} onClick={onClick}>
      <span>{V9.toTop[lang]}</span>
      <svg viewBox="0 0 24 24" className={s.toTopArrow} aria-hidden="true" focusable="false">
        <path d="M12 19V5M6.5 10.5 12 5l5.5 5.5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </a>
  );
}
