import { KURAK_PATHS } from "@/components/brand/KurakLogo";
import s from "./V9.module.css";

/**
 * Лоскуты знака KURAK: каждая буква разрезана по шву на два куска (K: стойка и клин, U: два квадрата и полукруг,
 * R: стойка и чаша, A целиком, K: стойка и клин). Значения для CSS-анимаций в V9.module.css:
 * o: точка, откуда кусок вылетает (из красной точки в центре знака); a, b, c: опорные точки полёта по кругу;
 * h: сдвиг при наведении; s: куда кусок разлетается при прокрутке первого экрана.
 */
const FRAGS = [
  { d: "M0 6.5H40V93H0Z", v: "--ox:201.5px;--oy:-3.2px;--ax:201.5px;--ay:-121.2px;--ar:-40deg;--bx:277.3px;--by:-93.6px;--br:-90deg;--cx:317.7px;--cy:-23.7px;--cr:-140deg;--hx:-7px;--hy:0.1px;--hr:-6deg;--sx:-90px;--sy:-28.1px;--sr:-30deg" },
  { d: "M40 6.5H82L52 49.75L82 93H40Z", v: "--ox:165.5px;--oy:-3.2px;--ax:165.5px;--ay:114.8px;--ar:93deg;--bx:89.7px;--by:87.1px;--br:127deg;--cx:49.3px;--cy:17.2px;--cr:169deg;--hx:-7px;--hy:0.1px;--hr:6deg;--sx:-76px;--sy:-39.6px;--sr:71deg" },
  { d: "M88 6.5H130.5V50.5H88Z", v: "--ox:112.3px;--oy:18px;--ax:42.9px;--ay:-77.5px;--ar:-146deg;--bx:120.5px;--by:-99.7px;--br:-164deg;--cx:194.2px;--cy:-66.9px;--cr:-198deg;--hx:-6.9px;--hy:-1.1px;--hr:-6deg;--sx:-60.9px;--sy:-73px;--sr:-112deg" },
  { d: "M130.5 6.5H173V50.5H130.5Z", v: "--ox:69.8px;--oy:18px;--ax:182px;--ay:-18.5px;--ar:79deg;--bx:179.2px;--by:62.2px;--br:201deg;--cx:125.1px;--cy:122.2px;--cr:227deg;--hx:-6.8px;--hy:-1.7px;--hr:6deg;--sx:-87.1px;--sy:-96px;--sr:63deg" },
  { d: "M173 50.5A42.5 42.5 0 0 1 88 50.5Z", v: "--ox:91px;--oy:-25.2px;--ax:-21.2px;--ay:11.2px;--ar:-132deg;--bx:-18.4px;--by:-69.5px;--br:-98deg;--cx:35.6px;--cy:-129.4px;--cr:-256deg;--hx:-6.7px;--hy:1.9px;--hr:-6deg;--sx:-72.7px;--sy:2.1px;--sr:-104deg" },
  { d: "M181 6.5H219.5V93H181Z", v: "--ox:21.3px;--oy:-3.2px;--ax:90.6px;--ay:92.2px;--ar:65deg;--bx:13px;--by:114.5px;--br:135deg;--cx:-60.7px;--cy:81.6px;--cr:285deg;--hx:-6.9px;--hy:1.1px;--hr:6deg;--sx:-61px;--sy:-23.9px;--sr:55deg" },
  { d: "M219.5 6.5A37 37 0 0 1 243.7 71L255 93H219.5Z", v: "--ox:-15.5px;--oy:-3.2px;--ax:-127.7px;--ay:-39.7px;--ar:-118deg;--bx:-78px;--by:-103.3px;--br:-172deg;--cx:0.9px;--cy:-120.1px;--cr:-154deg;--hx:6.9px;--hy:1.4px;--hr:-6deg;--sx:88.1px;--sy:-29.4px;--sr:-96deg" },
  { d: "M305.5 0L359.5 93H251.5Z", v: "--ox:-84px;--oy:-15.5px;--ax:-14.6px;--ay:-111px;--ar:51deg;--bx:30.5px;--by:-44px;--br:209deg;--cx:22.1px;--cy:36.2px;--cr:183deg;--hx:6.9px;--hy:1.3px;--hr:6deg;--sx:102.5px;--sy:-44.2px;--sr:47deg" },
  { d: "M361 6.5H401V93H361Z", v: "--ox:-159.5px;--oy:-3.2px;--ax:-228.9px;--ay:92.2px;--ar:-104deg;--bx:-274px;--by:25.3px;--br:-106deg;--cx:-265.6px;--cy:-55px;--cr:-212deg;--hx:7px;--hy:0.1px;--hr:-6deg;--sx:118px;--sy:-27.6px;--sr:-88deg" },
  { d: "M401 6.5H443L413 49.75L443 93H401Z", v: "--ox:-195.5px;--oy:-3.2px;--ax:-83.3px;--ay:33.2px;--ar:157deg;--bx:-133px;--by:96.8px;--br:143deg;--cx:-211.9px;--cy:113.6px;--cr:241deg;--hx:7px;--hy:0.1px;--hr:6deg;--sx:90px;--sy:-40px;--sr:39deg" },
];

/** "--a:1px;--b:2" → { "--a": "1px", "--b": "2" } */
const vars = (v: string, i: number) =>
  Object.fromEntries([...v.split(";").map((p) => p.split(":") as [string, string]), ["--i", String(i)]]) as React.CSSProperties;

/**
 * Вордмарк первого экрана, который сшивается из лоскутов: из красной точки в центре вылетают десять кусков,
 * делают круг и встают на место, потом их подменяет цельный знак (без швов). При наведении куски чуть
 * расходятся по швам, при прокрутке разлетаются. Без анимаций (или при «уменьшить движение») виден цельный знак.
 */
export function AMark({ title, className }: { title: string; className?: string }) {
  return (
    <svg viewBox="0 0 443 93" className={[s.amark, className].filter(Boolean).join(" ")} role="img" aria-label={title} focusable="false">
      <title>{title}</title>
      <g className={s.amSolidWrap} aria-hidden="true">
        <g className={s.amSolid} fill="currentColor">
          {KURAK_PATHS.map((d) => (
            <path key={d} d={d} />
          ))}
        </g>
      </g>
      <circle className={s.amDot} cx="221.5" cy="46.5" r="15" fill="var(--v9-brand)" aria-hidden="true" />
      {FRAGS.map((f, i) => (
        <g key={f.d} className={s.amWrap} style={vars(f.v, i)} aria-hidden="true">
          <path className={s.amFrag} d={f.d} fill="currentColor" />
        </g>
      ))}
    </svg>
  );
}
