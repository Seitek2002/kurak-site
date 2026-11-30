import {
  ADDRESS,
  BRAND_TEXT,
  CASES,
  CATEGORIES,
  CHANNELS,
  CLIENT_LOGOS,
  EMAIL,
  PRINCIPLES,
  RESPONSE_TIME,
  REVIEWS,
  STATS,
  STEPS,
  TEAM,
  UI,
  dt,
  htmlLang,
  type Lang,
} from "@/content/kurak";
import { CASE_TOPIC, PHOTOS, SECTIONS, V9 } from "@/content/v9";
import { KURAK_TAGLINE } from "@/components/brand/KurakLogo";
import { Fill } from "../Fill";
import { PhotoSlot } from "../brand/PhotoSlot";
import { SLOT_TEXT, casePhoto, clientLogo, reviewPhoto, teamPhoto } from "@/content/photos";
import { Header, LangSwitch } from "./Header";
import { Bundles, OpenCategory, ServiceCards } from "./Services";
import { Reveal } from "./Reveal";
import { LeadForm } from "./LeadForm";
import { MobileBar } from "./MobileBar";
import { KMark } from "./Shape";
import { BADGE_ORDER, KBadge } from "./KBadge";
import { Ribbon } from "./Ribbon";
import { Contacts } from "./Contacts";
import { PortfolioShare } from "./PortfolioShare";
import { Photo } from "./Photo";
import { AMark } from "./AMark";
import { StatCount } from "./StatCount";
import { SmoothScroll } from "./SmoothScroll";
import s from "./V9.module.css";

const SHORT = Object.fromEntries(CATEGORIES.map((c) => [c.id, c.short]));

/** Откуда прилетает каждый лоскут курака в контрастной секции (сдвиг в % своего размера и поворот) */
const QUILT_FROM = [
  { dx: "-260%", dy: "-170%", r: "-38deg" },
  { dx: "-60%", dy: "-260%", r: "24deg" },
  { dx: "140%", dy: "-230%", r: "-18deg" },
  { dx: "300%", dy: "-120%", r: "34deg" },
  { dx: "-300%", dy: "110%", r: "22deg" },
  { dx: "-120%", dy: "250%", r: "-30deg" },
  { dx: "110%", dy: "270%", r: "40deg" },
  { dx: "280%", dy: "170%", r: "-26deg" },
];

/** «Руководитель SMM» → «руководитель SMM» для подписи «Фото: …»; аббревиатуры не трогаем */
const lowerFirst = (t: string) => (t.length > 1 && t[1] === t[1]!.toLowerCase() ? t[0]!.toLowerCase() + t.slice(1) : t);

const pad = (i: number) => String(i).padStart(2, "0");
const words = (t: string) => t.split(/\s+/).filter(Boolean);
const css = (v: Record<string, string | number>) => v as React.CSSProperties;

/** Подпись над заголовком: красный треугольник, номер секции и название */
function Eyebrow({ n, children }: { n?: number; children: React.ReactNode }) {
  return (
    <p className={s.eyebrow}>
      {n ? <span className={s.eyebrowNum}>{pad(n)}</span> : null}
      <span>{children}</span>
    </p>
  );
}

/** Шапка секции: номер и подпись, крупный заголовок слева, вводный текст справа */
function SecHead({ n, label, id, title, lede }: { n: number; label: string; id: string; title: string; lede?: React.ReactNode }) {
  return (
    <div className={s.secHead}>
      <Eyebrow n={n}>{label}</Eyebrow>
      <h2 id={id} className={s.h2}>
        {title}
      </h2>
      {lede ? <p className={s.secLede}>{lede}</p> : null}
    </div>
  );
}

/** Заголовок первого экрана по словам (каждое слово всплывает с задержкой --i), слова акцента красные */
function HeroTitle({ lang }: { lang: Lang }) {
  const w = words(V9.heroTitle[lang]);
  const acc = words(V9.heroAccent[lang]);
  const start = w.findIndex((_, i) => acc.every((a, j) => w[i + j] === a));
  return (
    <h1 id="v9-h1" className={s.heroTitle}>
      {w.map((x, i) => (
        <span key={i} className={start >= 0 && i >= start && i < start + acc.length ? `${s.wi} ${s.hl}` : s.wi} style={css({ "--i": i })}>
          {x}{" "}
        </span>
      ))}
    </h1>
  );
}

/**
 * Вариант 9: подача креативного агентства. Первый экран: знак KURAK во всю ширину сшивается из лоскутов,
 * заголовок, заявка, наклейка, контакты, портфолио и красная лента ценностей. Дальше утверждение (слова
 * проявляются на прокрутке), фото-вставка, контрастный эллипс с кураком из восьми лоскутов, «Мы делаем»,
 * кейсы, цифры, команда, фото-вставка, клиенты и отзывы, подход, заявка и подвал с атрибуцией фото и
 * «Главная ↑». Тёмный и светлый режимы, плавная прокрутка Lenis на компьютере.
 */
export function V9Page({ lang }: { lang: Lang }) {
  const socials = CHANNELS.filter((x) => x.id === "instagram");
  const phone = CHANNELS.find((x) => x.id === "phone")!;
  const used = [...new Set([...CASES.filter((k) => !casePhoto(k.id) && CASE_TOPIC[k.id]).map((k) => CASE_TOPIC[k.id]!), "print" as const, "camera" as const])];
  const statement = words(V9.statement[lang]);

  return (
    <div lang={htmlLang(lang)} className={s.page} id="top">
      <Header lang={lang} />

      <main id="main">
        {/* Первый экран: знак во всю ширину, кто мы, заявка, наклейка, контакты, портфолио, лента ценностей */}
        <section className={s.hero} aria-labelledby="v9-h1">
          <div className={`${s.wrap} ${s.heroWrap}`}>
            <p className={s.heroMark}>
              <AMark className={s.wordmark} title={BRAND_TEXT.name[lang]} />
            </p>
            <div className={s.heroMain}>
              <HeroTitle lang={lang} />
              <p className={s.lede}>{BRAND_TEXT.promise[lang]}</p>
              <div className={s.heroCta}>
                <a href="#form" id="v9-hero-cta" className={`${s.btn} ${s.btnRed} ${s.btnL}`}>
                  {UI.apply[lang]}
                </a>
                <a href="#cases" className={`${s.btn} ${s.btnL} ${s.btnGhost}`}>
                  {V9.nav.cases[lang]}
                </a>
              </div>
            </div>
            <div className={s.heroSide}>
              {/* Наклейка: текст по кругу вращается, стрелка поворачивается при наведении */}
              <a href="#form" className={s.sticker} aria-label={UI.apply[lang]}>
                <svg viewBox="0 0 200 200" className={s.stickerRing} aria-hidden="true" focusable="false">
                  <defs>
                    <path id={`v9-st-${lang}`} d="M100,100 m-76,0 a76,76 0 1,1 152,0 a76,76 0 1,1 -152,0" />
                  </defs>
                  <text>
                    <textPath href={`#v9-st-${lang}`} textLength="474" lengthAdjust="spacing">
                      {V9.stickerRing[lang].repeat(2)}
                    </textPath>
                  </text>
                </svg>
                <span className={s.stickerCore} aria-hidden="true">
                  <svg viewBox="0 0 24 24" className={s.stickerArrow} focusable="false">
                    <path d="M7 17 17 7M9 7h8v8" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
              </a>
              <h2 className={s.sideTitle}>{V9.contactsTitle[lang]}</h2>
              <Contacts lang={lang} />
              <PortfolioShare lang={lang} />
            </div>
          </div>
          <Ribbon lang={lang} />
        </section>

        {/* О нас: слова утверждения проявляются по очереди на прокрутке */}
        <section id="about" className={`${s.wrap} ${s.statement}`} aria-label={V9.nav.about[lang]}>
          <div className={s.statementSide}>
            <Eyebrow>{V9.nav.about[lang]}</Eyebrow>
            <p className={s.aside}>{V9.statementAside[lang]}</p>
          </div>
          <p className={s.statementText}>
            {statement.map((x, i) => (
              <span key={i} className={s.sw} style={css({ "--i": i, "--n": statement.length })}>
                {x}{" "}
              </span>
            ))}
          </p>
        </section>

        {/* Фото-вставка: ручная работа */}
        <figure className={s.band}>
          <Photo id="print" lang={lang} className={s.bandImg} />
          <figcaption className={s.bandCap}>
            {V9.photoBy[lang]}: {PHOTOS.print.author}, {PHOTOS.print.license}
          </figcaption>
        </figure>

        {/* Контрастный эллипс заливает экран, восемь лоскутов направлений слетаются в один курак */}
        <Reveal labelledBy="v9-quilt">
          <ul className={s.quiltGrid} aria-label={V9.quiltLabel[lang]}>
            {BADGE_ORDER.map((id, i) => {
              const f = QUILT_FROM[i]!;
              return (
                <li key={id} className={s.qPatch} style={css({ "--i": i, "--dx": f.dx, "--dy": f.dy, "--r": f.r })}>
                  <KBadge id={id} className={s.qBadge} stitched />
                  <span className={s.qLabel}>{SHORT[id]?.[lang]}</span>
                </li>
              );
            })}
          </ul>
          <h2 id="v9-quilt" className={s.quilt}>
            {V9.quilt[lang]}
          </h2>
          <p className={s.quiltNote}>{BRAND_TEXT.nameStory[lang]}</p>
        </Reveal>

        {/* 01 Мы делаем */}
        <section id="services" className={`${s.wrap} ${s.section}`} aria-labelledby="v9-services">
          <SecHead n={1} label={V9.nav.services[lang]} id="v9-services" title={V9.servicesTitle[lang]} lede={V9.servicesLede[lang]} />
          <ServiceCards lang={lang} />

          {/* Промо-баннер: ивенты и тои */}
          <aside className={s.promo} aria-labelledby="v9-promo">
            <div className={s.promoCopy}>
              <span className={s.pill}>
                <KBadge id="events" />
                {V9.promoLabel[lang]}
              </span>
              <h3 id="v9-promo" className={s.promoTitle}>
                {V9.promoTitle[lang]}
              </h3>
              <p className={s.promoText}>{V9.promoText[lang]}</p>
              <OpenCategory id="events" className={`${s.btn} ${s.btnLight} ${s.btnGo}`}>
                {V9.promoCta[lang]}
              </OpenCategory>
            </div>
            <div className={s.ring} aria-hidden="true">
              <svg viewBox="0 0 200 200" className={s.ringText} style={css({ "--ring-fs": lang === "ru" ? "9px" : "11.5px" })}>
                <defs>
                  <path id={`v9-ring-${lang}`} d="M100,100 m-84,0 a84,84 0 1,1 168,0 a84,84 0 1,1 -168,0" />
                </defs>
                <text>
                  <textPath href={`#v9-ring-${lang}`} textLength="527" lengthAdjust="spacing">
                    {V9.promoRing[lang].repeat(lang === "ru" ? 2 : 1)}
                  </textPath>
                </text>
              </svg>
            </div>
            <p className={s.ringNum}>
              <span className={s.ringBig}>5</span>
              <span className={s.ringLabel}>{V9.promoYears[lang]}</span>
            </p>
          </aside>

          <div className={s.bundles}>
            <div className={s.bundlesHead}>
              <h3 className={s.h3}>{V9.bundlesTitle[lang]}</h3>
              <p className={s.secLede}>{V9.bundlesLede[lang]}</p>
            </div>
            <Bundles lang={lang} />
          </div>
        </section>

        {/* 02 Кейсы: фото по теме и результат */}
        <section id="cases" className={`${s.wrap} ${s.section}`} aria-labelledby="v9-cases">
          <SecHead
            n={2}
            label={V9.nav.cases[lang]}
            id="v9-cases"
            title={V9.casesTitle[lang]}
            lede={
              <>
                {UI.nda[lang]} {UI.draftNote[lang]}
              </>
            }
          />
          <ul className={s.caseGrid}>
            {CASES.map((k) => {
              const real = casePhoto(k.id);
              const topic = CASE_TOPIC[k.id];
              return (
                <li key={k.id} className={s.case} style={css({ "--n": k.result.value[lang].length })}>
                  <div className={s.casePic}>
                    {real || !topic ? (
                      <PhotoSlot kind="scene" src={real} label={SLOT_TEXT.project[lang]} className={real ? s.casePicImg : s.casePicSlot} />
                    ) : (
                      <>
                        <Photo id={topic} lang={lang} className={s.casePicImg} />
                        <span className={s.picNote}>{V9.topicPhoto[lang]}</span>
                      </>
                    )}
                  </div>
                  <div className={s.caseBody}>
                    <div className={s.caseTop}>
                      <p className={s.caseClient}>{k.client[lang]}</p>
                      <ul className={s.caseTags} aria-label={V9.nav.services[lang]}>
                        {k.categories.map((id) => (
                          <li key={id}>{SHORT[id]?.[lang]}</li>
                        ))}
                      </ul>
                    </div>
                    <h3 className={s.caseHead}>
                      <Fill value={dt(k.result, lang)} className={s.caseNum} />
                      <span className={s.caseLabel}>{k.resultLabel[lang]}</span>
                    </h3>
                    <dl className={s.caseText}>
                      <div>
                        <dt>{V9.task[lang]}</dt>
                        <dd>{k.task[lang]}</dd>
                      </div>
                      <div>
                        <dt>{V9.did[lang]}</dt>
                        <dd>{k.did[lang]}</dd>
                      </div>
                    </dl>
                  </div>
                </li>
              );
            })}
          </ul>
        </section>

        {/* Контрастная секция: цифры досчитывают при появлении */}
        <section className={s.stats} aria-labelledby="v9-stats">
          <div className={s.wrap}>
            <Eyebrow>{V9.statsLabel[lang]}</Eyebrow>
            <h2 id="v9-stats" className="visually-hidden">
              {V9.statsLabel[lang]}
            </h2>
            <ul className={s.statGrid}>
              {STATS.map((x, i) => (
                <li key={i} className={s.stat}>
                  <span className={s.statTop} aria-hidden="true">
                    <span>{pad(i + 1)}</span>
                    <KBadge id={BADGE_ORDER[(i * 2) % BADGE_ORDER.length]!} className={s.statBadge} stitched />
                  </span>
                  <StatCount value={dt(x.value, lang)} className={s.statNum} />
                  <span className={s.statLabel}>{x.label[lang]}</span>
                </li>
              ))}
            </ul>
            <div className={s.statsFoot}>
              <p className={s.statsNote}>{UI.draftNote[lang]}</p>
              <a href="#team" className={`${s.btn} ${s.btnInv}`}>
                {V9.toTeam[lang]}
              </a>
            </div>
          </div>
        </section>

        {/* 03 Команда */}
        <section id="team" className={`${s.wrap} ${s.section}`} aria-labelledby="v9-team">
          <SecHead n={3} label={V9.nav.team[lang]} id="v9-team" title={V9.teamTitle[lang]} lede={V9.teamLede[lang]} />
          <ul className={s.people}>
            {TEAM.map((p) => {
              const label = `${SLOT_TEXT.portrait[lang]}: ${p.name.draft ? lowerFirst(p.role[lang]) : p.name.value[lang]}`;
              return (
                <li key={p.id} className={s.person}>
                  <div className={s.portrait} data-slot={`team-${p.id}`}>
                    <PhotoSlot kind="person" src={teamPhoto(p.id)} label={label} className={s.portraitPhoto} />
                    <KBadge id={p.category} className={s.portraitBadge} stitched />
                  </div>
                  <h3 className={s.personName}>
                    <Fill value={dt(p.name, lang)} />
                  </h3>
                  <p className={s.personRole}>{p.role[lang]}</p>
                  {p.exp && (
                    <p className={s.personExp}>
                      <Fill value={dt(p.exp, lang)} />
                    </p>
                  )}
                  <p className={s.personLine}>{p.line[lang]}</p>
                </li>
              );
            })}
          </ul>
          <div className={s.teamFoot}>
            <p>{BRAND_TEXT.partners[lang]}</p>
            <p className={s.muted}>{V9.portraitNote[lang]}</p>
          </div>
        </section>

        {/* Фото-вставка: съёмка */}
        <figure className={s.band}>
          <Photo id="camera" lang={lang} className={s.bandImg} />
          <figcaption className={s.bandCap}>
            {V9.photoBy[lang]}: {PHOTOS.camera.author}, {PHOTOS.camera.license}
          </figcaption>
        </figure>

        {/* 04 Клиенты: логотипы и отзывы */}
        <section className={`${s.wrap} ${s.section}`} aria-labelledby="v9-clients">
          <SecHead n={4} label={V9.eyebrow.clients[lang]} id="v9-clients" title={V9.clientsTitle[lang]} lede={V9.clientsText[lang]} />
          <ul className={s.logos}>
            {CLIENT_LOGOS.map((_, i) => (
              <li key={i} className={s.logo}>
                <PhotoSlot kind="logo" src={clientLogo(i)} label={SLOT_TEXT.client[lang]} className={s.logoSlot} />
              </li>
            ))}
          </ul>

          <h2 className={`${s.h3} ${s.reviewsTitle}`}>{V9.reviewsTitle[lang]}</h2>
          <ul className={s.reviews}>
            {REVIEWS.map((r, i) => (
              <li key={i} className={s.review}>
                <blockquote className={s.quote}>
                  <p>{r.text[lang]}</p>
                </blockquote>
                <div className={s.who}>
                  <div className={s.whoPhoto}>
                    <PhotoSlot kind="person" src={reviewPhoto(i)} label={SLOT_TEXT.author[lang]} hideLabel className={s.whoSlot} />
                  </div>
                  <p className={s.whoText}>
                    <Fill value={dt(r.who, lang)} />
                    <span className={s.whoRole}>{r.role[lang]}</span>
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </section>

        {/* 05 Контрастная секция: подход */}
        <section className={s.process} aria-labelledby="v9-process">
          <div className={s.wrap}>
            <SecHead n={5} label={V9.eyebrow.process[lang]} id="v9-process" title={V9.processTitle[lang]} />
            <ol className={s.principles}>
              {PRINCIPLES.map((p, i) => (
                <li key={i} className={s.principle}>
                  <span className={s.principleNum} aria-hidden="true">
                    {pad(i + 1)}
                  </span>
                  <h3 className={s.principleTitle}>{p.title[lang]}</h3>
                  <p className={s.principleText}>{p.text[lang]}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* 06 Заявка */}
        <section id="form" className={`${s.wrap} ${s.section}`} aria-labelledby="v9-form">
          <SecHead n={6} label={V9.eyebrow.form[lang]} id="v9-form" title={V9.formTitle[lang]} />
          <div className={s.formGrid}>
            <div className={s.stepsCol}>
              <h3 className={s.stepsTitle}>{V9.stepsTitle[lang]}</h3>
              <ol className={s.steps}>
                {STEPS.map((st, i) => (
                  <li key={i} className={s.step}>
                    <span className={s.stepNum} aria-hidden="true">
                      {pad(i + 1)}
                    </span>
                    <span className={s.stepTitle}>{st.title[lang]}</span>
                    <span className={s.stepText}>
                      {i === 0 ? (
                        <>
                          <Fill value={dt(RESPONSE_TIME, lang)} /> {st.text[lang]}
                        </>
                      ) : (
                        st.text[lang]
                      )}
                    </span>
                  </li>
                ))}
              </ol>
              <Contacts lang={lang} className={s.stepsContacts} />
            </div>
            <LeadForm lang={lang} />
          </div>
        </section>
      </main>

      {/* Подвал */}
      <footer id="contacts" className={s.footer}>
        <div className={s.wrap}>
          <div className={s.footGrid}>
            <div className={s.footMain}>
              <KMark className={s.footMark} />
              <p className={s.footPhone}>
                {phone.href ? <a href={phone.href}>{phone.value.value}</a> : <Fill value={phone.value} />}
              </p>
              <p className={s.footLine}>
                <Fill value={EMAIL} />
              </p>
              <p className={s.footLine}>
                {UI.address[lang]}: <Fill value={ADDRESS} />
              </p>
              <p className={s.footLine}>
                <Fill note={V9.map.ru}>{V9.map[lang]}</Fill>
              </p>
            </div>
            <div className={s.footSide}>
              <Contacts lang={lang} ids={["whatsapp", "telegram"]} />
              <ul className={s.socials}>
                {socials.map((x) =>
                  x.href ? (
                    <li key={x.id}>
                      <a href={x.href} className={s.social}>
                        {x.label[lang]}
                      </a>
                    </li>
                  ) : (
                    <li key={x.id} className={s.social}>
                      <Fill note={x.value.note}>{x.label[lang]}</Fill>
                    </li>
                  ),
                )}
              </ul>
              <PortfolioShare lang={lang} />
              <LangSwitch lang={lang} className={s.footLang} />
            </div>
          </div>

          <a href="#top" className={s.bigTop} aria-label={UI.toTop[lang]} style={css({ "--em": lang === "ru" ? 6.3 : 7.7 })}>
            {V9.toTop[lang]}
            <svg viewBox="0 0 80 100" className={s.bigTopArrow} aria-hidden="true" focusable="false">
              <polygon points="40,0 80,46 54,46 54,100 26,100 26,46 0,46" fill="currentColor" />
            </svg>
          </a>
          <nav aria-label={V9.footerNav[lang]}>
            <ul className={s.footNav}>
              {SECTIONS.map((x) => (
                <li key={x.key}>
                  <a href={x.href} className={s.footLink}>
                    {V9.nav[x.key][lang]}
                  </a>
                </li>
              ))}
              <li>
                <a href="#form" className={s.footLink}>
                  {UI.apply[lang]}
                </a>
              </li>
            </ul>
          </nav>
          <p className={s.credits}>
            {V9.credits[lang]}{" "}
            {used.map((id, i) => (
              <span key={id}>
                {PHOTOS[id].topic[lang]}: <a href={PHOTOS[id].page}>{PHOTOS[id].author}</a> ({PHOTOS[id].license}){i < used.length - 1 ? "; " : "."}
              </span>
            ))}
          </p>
          <div className={s.copy}>
            <span>
              © {new Date().getFullYear()} {V9.rights[lang]}
            </span>
            <span className={s.tagline}>{KURAK_TAGLINE}</span>
          </div>
        </div>
      </footer>

      <MobileBar lang={lang} />
      <SmoothScroll />
    </div>
  );
}
