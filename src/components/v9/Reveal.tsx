import s from "./V9.module.css";

/**
 * Кремовая карточка с кураком. С JS и без «уменьшить движение» секция выше экрана, а карточка внутри
 * липкая: пока она стоит, Motion.tsx ведёт прогресс --p от 0 до 1 и лоскуты слетаются в один курак.
 * Без скрипта --p = 1: курак сразу собран, карточка обычной высоты.
 */
export function Reveal({ children, id, labelledBy }: { children: React.ReactNode; id?: string; labelledBy?: string }) {
  return (
    <section id={id} className={s.reveal} aria-labelledby={labelledBy}>
      <div className={s.revealStage}>
        <div className={s.revealContent}>{children}</div>
      </div>
    </section>
  );
}
