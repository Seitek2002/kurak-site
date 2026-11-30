import { PRINCIPLES, VALUES, type Lang } from "@/content/kurak";
import { V9 } from "@/content/v9";
import s from "./V9.module.css";

/** Разделители ленты: фигуры знака KURAK (срез K, чаша U, треугольник A, полукруг R), по кругу */
const SPARKS = ["M0 0H24L15 12L24 24H0Z", "M0 4H24A12 12 0 0 1 0 4Z", "M12 0L24 24H0Z", "M0 0H12A12 12 0 0 1 12 24H0Z"];

/**
 * Красная бегущая лента с ценностями и принципами агентства, после каждой фразы фигура из знака.
 * Первая копия читается скринридером как список, вторая (для бесшовного круга) скрыта.
 * При наведении лента останавливается; при «уменьшить движение» стоит, фразы переносятся в несколько строк.
 */
export function Ribbon({ lang }: { lang: Lang }) {
  const items = [...VALUES.map((v) => v.title[lang]), ...PRINCIPLES.map((p) => p.title[lang])];
  const run = (copy: number) => (
    <ul key={copy} className={s.ribbonRun} aria-hidden={copy ? true : undefined} aria-label={copy ? undefined : V9.ribbonLabel[lang]}>
      {items.map((t, i) => (
        <li key={i} className={s.ribbonItem}>
          <span>{t}</span>
          <svg viewBox="0 0 24 24" className={s.ribbonSpark} aria-hidden="true" focusable="false">
            <path d={SPARKS[i % SPARKS.length]} fill="currentColor" />
          </svg>
        </li>
      ))}
    </ul>
  );
  return (
    <div className={s.ribbon}>
      <div className={s.ribbonTrack}>{[0, 1].map(run)}</div>
    </div>
  );
}
