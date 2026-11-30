"use client";

import { useEffect, useRef, useState } from "react";
import type { Draft } from "@/content/site";
import { Fill } from "../Fill";

/**
 * Цифра, которая досчитывает от нуля, когда половина блока показалась на экране (1,6 с, замедление к концу).
 * Считается только целая часть в начале ("120+" → 0…120 и "+"). Если цифра уже была видна при загрузке
 * или включено «уменьшить движение», стоит готовое значение. Черновик обведён пунктиром, как <Fill>.
 */
export function StatCount({ value, className }: { value: Draft; className?: string }) {
  const m = /^(\d+)(.*)$/.exec(value.value);
  const target = m ? Number(m[1]) : 0;
  const tail = m ? m[2] : "";
  const ref = useRef<HTMLSpanElement>(null);
  const [n, setN] = useState<number | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !m || window.matchMedia("(prefers-reduced-motion: reduce)").matches || el.getBoundingClientRect().top < window.innerHeight * 0.9) return;
    // Сброс в ноль до появления: сама анимация стартует из IntersectionObserver
    setN(0);
    let raf = 0;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e?.isIntersecting) return;
        io.disconnect();
        const t0 = performance.now();
        const tick = (t: number) => {
          const p = Math.min(1, (t - t0) / 1600);
          setN(Math.round(target * (1 - Math.pow(2, -10 * p))));
          if (p < 1) raf = requestAnimationFrame(tick);
          else setN(null);
        };
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.5 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value.value]);

  const shown = n === null ? value.value : `${n}${tail}`;
  return (
    <span ref={ref} className={className}>
      {value.draft ? <Fill note={value.note}>{shown}</Fill> : shown}
    </span>
  );
}
