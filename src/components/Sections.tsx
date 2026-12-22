import { useEffect, useMemo, useRef, useState } from 'react'
import { Icon, Logo, type IconName } from '../icons'
import { categories, jobs, marqueeItems, products, services, stats, type CategoryId, type Lang } from '../data'
import type { Strings } from '../i18n'
import type { Cart } from '../App'

const egp = (n: number) => new Intl.NumberFormat('en-US').format(n)
const cur = (lang: Lang) => (lang === 'ar' ? 'ج.م' : 'EGP')

/* ---------------- hero ---------------- */
function nextThursdayEnd(): Date {
  const now = new Date()
  const d = new Date(now)
  const day = d.getDay()
  let diff = (4 - day + 7) % 7
  if (diff === 0 && (now.getHours() > 23 || (now.getHours() === 23 && now.getMinutes() >= 59))) diff = 7
  d.setDate(d.getDate() + diff)
  d.setHours(23, 59, 59, 999)
  return d
}

function useCountdown() {
  const [left, setLeft] = useState(() => nextThursdayEnd().getTime() - Date.now())
  useEffect(() => {
    const id = setInterval(() => setLeft(nextThursdayEnd().getTime() - Date.now()), 1000)
    return () => clearInterval(id)
  }, [])
  const s = Math.max(0, Math.floor(left / 1000))
  return { d: Math.floor(s / 86400), h: Math.floor((s % 86400) / 3600), m: Math.floor((s % 3600) / 60), s: s % 60 }
}

export function Hero({ t, onOpenOffers }: { t: Strings; onOpenOffers: () => void }) {
  const c = useCountdown()
  const boxes: [number, string][] = [[c.d, t.hero.days], [c.h, t.hero.hours], [c.m, t.hero.mins], [c.s, t.hero.secs]]
  return (
    <section className="hero" id="home">
      <div className="container hero-inner">
        <div className="hero-copy">
          <span className="badge-live"><b>{t.hero.offerKicker}</b>{t.hero.badge}</span>
          <h1 className="hero-title">
            {t.hero.title1}<br />
            <span className="accent">{t.hero.title2}</span>
          </h1>
          <p className="hero-sub">{t.hero.sub}</p>
          <div className="hero-cta">
            <button className="btn btn-primary" onClick={onOpenOffers}>
              {t.hero.cta1} <Icon name="arrow" className="arrow" />
            </button>
            <a className="btn btn-ghost" href="#branches">{t.hero.cta2}</a>
          </div>
          <div className="trust-row">
            <span className="trust-item"><Icon name="truck" />{t.hero.trust1}</span>
            <span className="trust-item"><Icon name="leaf" />{t.hero.trust2}</span>
            <span className="trust-item"><Icon name="card" />{t.hero.trust3}</span>
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-img-wrap">
            <img className="hero-img" src="/img/hero-store.webp" alt={t.hero.offerTitle} />
            <div className="countdown-card">
              <span className="lbl">{t.hero.endsIn}</span>
              <div className="countdown">
                {boxes.map(([v, l]) => (
                  <div className="cd-box" key={l}>
                    <div className="cd-num">{String(v).padStart(2, '0')}</div>
                    <div className="cd-lab">{l}</div>
                  </div>
                ))}
              </div>
            </div>
            <div className="offer-float">
              <span className="kicker">{t.hero.offerKicker}</span>
              <span className="big">{t.hero.offerTitle}</span>
              <span className="small">{t.hero.offerSub}</span>
            </div>
          </div>
          <div className="discount-sticker">
            <div><b>65%</b><span>{t.hero.discountUp}</span></div>
          </div>
          <div className="float-card">
            <span className="fc-icon"><Icon name="percent" /></span>
            <div>
              <div className="fc-title">{t.hero.floatingTitle}</div>
              <div className="fc-sub">{t.hero.floatingSub}</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ---------------- marquee ---------------- */
export function Marquee({ t, lang }: { t: Strings; lang: Lang }) {
  const items = [...marqueeItems, ...marqueeItems]
  return (
    <div className="marquee" aria-label={t.marqueeLabel}>
      <div className="marquee-track">
        {items.map((m, i) => (
          <span className="marquee-item" key={i}>
            <span>{m[lang]}</span>
            <span className="star">✦</span>
          </span>
        ))}
      </div>
    </div>
  )
}

/* ---------------- stats ---------------- */
function Counter({ value, suffix }: { value: number; suffix: string }) {
  const [n, setN] = useState(0)
  const ref = useRef<HTMLSpanElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver((entries) => {
      if (!entries[0].isIntersecting) return
      io.disconnect()
      const start = performance.now()
      const tick = (now: number) => {
        const p = Math.min(1, (now - start) / 1400)
        setN(Math.round(value * (1 - Math.pow(1 - p, 3))))
        if (p < 1) requestAnimationFrame(tick)
      }
      requestAnimationFrame(tick)
    }, { threshold: 0.4 })
    io.observe(el)
    return () => io.disconnect()
  }, [value])
  return <span ref={ref}>{new Intl.NumberFormat('en-US').format(n)}{suffix}</span>
}

export function StatsStrip({ t, lang }: { t: Strings; lang: Lang }) {
  return (
    <div className="container" style={{ paddingBlock: 'clamp(24px,3vw,40px)' }}>
      <div className="stats-band reveal">
        {stats.map((s) => (
          <div className="stat" key={s.label.en}>
            <b><Counter value={s.value} suffix={s.suffix} /></b>
            <span>{s.label[lang]}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

/* ---------------- categories ---------------- */
export function Categories({ t, lang, onPick }: { t: Strings; lang: Lang; onPick: (id: CategoryId) => void }) {
  return (
    <section className="section" id="categories">
      <div className="container">
        <div className="head-row">
          <div className="section-head">
            <span className="eyebrow">{t.cats.eyebrow}</span>
            <h2 className="h2">{t.cats.title}</h2>
            <p className="lead">{t.cats.sub}</p>
          </div>
        </div>
        <div className="cats">
          {categories.map((c, i) => (
            <button className={`cat reveal d${i % 4}`} key={c.id} onClick={() => onPick(c.id)}>
              <img className="cat-img" src={c.img} alt={c.name[lang]} loading="lazy" />
              <span className="cat-name">{c.name[lang]}</span>
              <span className="cat-desc">{c.desc[lang]}</span>
              <span className="cat-foot">
                <span className="cat-count">{egp(c.count)} {t.cats.items}</span>
                <span className="cat-arrow"><Icon name="arrow" /></span>
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ---------------- offers ---------------- */
type OffersProps = {
  t: Strings
  lang: Lang
  filter: CategoryId | 'all'
  cart: Cart
  onFilter: (f: CategoryId | 'all') => void
  onAdd: (id: string) => void
  onOpenCart: () => void
}

export function Offers({ t, lang, filter, cart, onFilter, onAdd, onOpenCart }: OffersProps) {
  const list = useMemo(() => (filter === 'all' ? products : products.filter((p) => p.cat === filter)), [filter])
  return (
    <section className="section tint" id="offers">
      <div className="container">
        <div className="head-row">
          <div className="section-head">
            <span className="eyebrow">{t.offers.eyebrow}</span>
            <h2 className="h2">{t.offers.title}</h2>
            <p className="lead">{t.offers.sub}</p>
          </div>
          <button className="btn btn-dark btn-sm" onClick={onOpenCart}>
            <Icon name="cart" /> {t.cart}
          </button>
        </div>

        <div className="filters reveal" style={{ marginBottom: 24 }}>
          <button className={`chip ${filter === 'all' ? 'active' : ''}`} onClick={() => onFilter('all')}>{t.offers.all}</button>
          {categories.map((c) => (
            <button key={c.id} className={`chip ${filter === c.id ? 'active' : ''}`} onClick={() => onFilter(c.id)}>
              {c.name[lang]}
            </button>
          ))}
        </div>

        <div className="products">
          {list.map((p, i) => {
            const off = Math.round((1 - p.price / p.old) * 100)
            const inCart = Boolean(cart[p.id])
            return (
              <article className="product" key={p.id} style={{ animationDelay: `${Math.min(i, 8) * 40}ms` }}>
                <div className="product-img-wrap">
                  <img className="product-img" src={p.img} alt={p.name[lang]} loading="lazy" />
                  <span className="product-badge">-{off}%</span>
                  {p.tag && <span className="product-tag">{p.tag[lang]}</span>}
                </div>
                <div className="product-body">
                  <span className="product-cat">{categories.find((c) => c.id === p.cat)!.name[lang]}</span>
                  <h3 className="product-name">{p.name[lang]}</h3>
                  <span className="product-unit">{p.unit[lang]}</span>
                  <div className="product-prices">
                    <span className="price-now">{egp(p.price)}<span className="price-cur">{cur(lang)}</span></span>
                    <span className="price-old">{egp(p.old)}</span>
                    <span className="save-chip">{t.offers.save} {egp(p.old - p.price)}</span>
                  </div>
                  <div className="product-foot">
                    <button className={`add-btn ${inCart ? 'added' : ''}`} onClick={() => onAdd(p.id)}>
                      <Icon name={inCart ? 'check' : 'plus'} />
                      {inCart ? t.offers.added : t.offers.add}
                    </button>
                  </div>
                </div>
              </article>
            )
          })}
        </div>
        <p className="offers-note"><Icon name="shield" /> {t.offers.note}</p>
      </div>
    </section>
  )
}

/* ---------------- loyalty ---------------- */
export function Loyalty({ t, lang }: { t: Strings; lang: Lang }) {
  const [spend, setSpend] = useState(4000)
  const points = Math.round(spend / 10)
  const voucher = Math.round(points * 0.5)
  const tierIndex = points >= 12000 ? 3 : points >= 5000 ? 2 : points >= 2000 ? 1 : 0
  const tiers = t.loyalty.tiersList
  return (
    <section className="section" id="loyalty">
      <div className="container loyalty-wrap">
        <div className="loyalty-panel reveal">
          <div className="lp-eyebrow">{t.loyalty.eyebrow}</div>
          <h2 className="lp-title">{t.loyalty.title}</h2>
          <p className="lp-sub">{t.loyalty.sub}</p>
          <div className="lc">
            <div className="lc-top">
              <span className="lc-name">{t.loyalty.cardName}</span>
              <span className="lc-chip" />
            </div>
            <div className="lc-mid">
              <div>
                <div className="lc-label">{t.loyalty.cardPoints}</div>
                <div className="lc-points">{egp(points)}</div>
              </div>
              <div style={{ textAlign: 'end' }}>
                <div className="lc-label">{t.loyalty.tier}</div>
                <div style={{ fontWeight: 700 }}>{tiers[tierIndex].name}</div>
              </div>
            </div>
            <div className="lc-bottom">
              <span>**** 4821</span>
              <span>{t.loyalty.cardValid} 12/29</span>
            </div>
          </div>
          <button className="btn btn-primary" style={{ marginTop: 22 }}>{t.loyalty.cta}</button>
        </div>

        <div className="reveal d1">
          <div className="tiers">
            {tiers.map((tier, i) => (
              <div className={`tier ${i === tierIndex ? 'active' : ''}`} key={tier.name}>
                <span className="tier-dot" />
                <div>
                  <div className="tier-name">{tier.name}</div>
                  <div className="tier-from">{tier.from}</div>
                </div>
                <div className="tier-perks">{tier.perks}</div>
              </div>
            ))}
          </div>

          <div className="calc">
            <div className="calc-head">
              <span className="calc-title">{t.loyalty.calcTitle}</span>
              <span style={{ fontWeight: 700, direction: 'ltr' }}>{egp(spend)} {cur(lang)}</span>
            </div>
            <input
              className="calc-range" type="range" min={500} max={20000} step={250} value={spend}
              onChange={(e) => setSpend(Number(e.target.value))}
              style={{ ['--pct' as string]: `${((spend - 500) / 19500) * 100}%` }}
              aria-label={t.loyalty.calcLabel}
            />
            <div className="calc-row"><span>{t.loyalty.calcLabel}</span><span dir="ltr">{egp(500)} — {egp(20000)}</span></div>
            <div className="calc-out">
              <div className="calc-box"><b>{egp(points)}</b><span>{t.loyalty.points}</span></div>
              <div className="calc-box"><b>{egp(voucher)}</b><span>{t.loyalty.worth} {cur(lang)}</span></div>
              <div className="calc-box"><b>{tiers[tierIndex].name}</b><span>{t.loyalty.tier}</span></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ---------------- services ---------------- */
export function Services({ t, lang }: { t: Strings; lang: Lang }) {
  return (
    <section className="section tint" id="services">
      <div className="container">
        <div className="head-row">
          <div className="section-head">
            <span className="eyebrow">{t.services.eyebrow}</span>
            <h2 className="h2">{t.services.title}</h2>
            <p className="lead">{t.services.sub}</p>
          </div>
        </div>
        <div className="services">
          {services.map((s, i) => (
            <article className={`service reveal d${i % 3}`} key={s.id}>
              <img className="service-img" src={s.img} alt={s.title[lang]} loading="lazy" />
              <div className="service-body">
                <span className="service-icon"><Icon name={s.icon as IconName} /></span>
                <h3 className="service-title">{s.title[lang]}</h3>
                <p className="service-desc">{s.desc[lang]}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ---------------- jobs ---------------- */
export function Jobs({ t, lang, onApply }: { t: Strings; lang: Lang; onApply: (subject: string) => void }) {
  return (
    <section className="section" id="jobs">
      <div className="container">
        <div className="head-row">
          <div className="section-head">
            <span className="eyebrow">{t.jobs.eyebrow}</span>
            <h2 className="h2">{t.jobs.title}</h2>
            <p className="lead">{t.jobs.sub}</p>
          </div>
          <span className="chip" style={{ pointerEvents: 'none' }}>{jobs.reduce((a, j) => a + j.open, 0)} {t.jobs.openings}</span>
        </div>
        <div className="jobs">
          {jobs.map((j, i) => (
            <div className={`job reveal d${i % 3}`} key={j.id}>
              <div className="job-main">
                <span className="job-title">{j.title[lang]}</span>
                <span className="job-dept">{j.dept[lang]}</span>
              </div>
              <div className="job-tags">
                <span className="tag">{j.city[lang]}</span>
                <span className="tag">{j.type[lang]}</span>
              </div>
              <span className="job-openings">{j.open} {t.jobs.positions}</span>
              <button className="btn btn-ghost btn-sm job-apply" onClick={() => onApply(t.contact.subjects[3])}>
                {t.jobs.apply}
              </button>
            </div>
          ))}
        </div>
        <p className="offers-note"><Icon name="mail" /> {t.jobs.formNote}</p>
      </div>
    </section>
  )
}

/* ---------------- contact ---------------- */
type ContactProps = {
  t: Strings
  lang: Lang
  presetSubject: string
  onConsumePreset: () => void
}

export function Contact({ t, lang, presetSubject, onConsumePreset }: ContactProps) {
  const [subject, setSubject] = useState('')
  const [sent, setSent] = useState(false)
  const [form, setForm] = useState({ name: '', phone: '', branch: '', message: '' })

  useEffect(() => {
    if (presetSubject) {
      setSubject(presetSubject)
      setSent(false)
      onConsumePreset()
    }
  }, [presetSubject, onConsumePreset])

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    setSent(true)
    setForm({ name: '', phone: '', branch: '', message: '' })
  }

  const cities = lang === 'ar' ? ['القاهرة', 'الجيزة', 'الإسكندرية'] : ['Cairo', 'Giza', 'Alexandria']

  return (
    <section className="section tint" id="contact">
      <div className="container">
        <div className="head-row">
          <div className="section-head">
            <span className="eyebrow">{t.contact.eyebrow}</span>
            <h2 className="h2">{t.contact.title}</h2>
            <p className="lead">{t.contact.sub}</p>
          </div>
        </div>
        <div className="contact-grid">
          <form className="form-card reveal" onSubmit={submit}>
            <span className="demo-note"><Icon name="spark" /> {t.contact.demo}</span>
            <div className="form-grid">
              <div className="field">
                <label htmlFor="c-name">{t.contact.name}</label>
                <input id="c-name" className="input" required value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })} />
              </div>
              <div className="field">
                <label htmlFor="c-phone">{t.contact.phone}</label>
                <input id="c-phone" className="input" inputMode="tel" dir="ltr" value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="01X XXXX XXXX" />
              </div>
              <div className="field">
                <label htmlFor="c-subject">{t.contact.subject}</label>
                <select id="c-subject" className="select" value={subject} onChange={(e) => setSubject(e.target.value)}>
                  <option value="">{t.contact.choose}</option>
                  {t.contact.subjects.map((s) => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>
              <div className="field">
                <label htmlFor="c-branch">{t.contact.branch}</label>
                <select id="c-branch" className="select" value={form.branch}
                  onChange={(e) => setForm({ ...form, branch: e.target.value })}>
                  <option value="">{t.contact.choose}</option>
                  {cities.map((c) => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
              <div className="field full">
                <label htmlFor="c-msg">{t.contact.message}</label>
                <textarea id="c-msg" className="textarea" required value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })} />
              </div>
            </div>
            <div className="form-foot">
              <button className="btn btn-primary" type="submit">{t.contact.submit} <Icon name="arrow" className="arrow" /></button>
              <span className="form-hint">{t.contact.demo}</span>
            </div>
            {sent && <div className="form-success"><Icon name="check" /> {t.contact.success}</div>}
          </form>

          <aside className="info-card reveal d1">
            <span className="info-title">{t.contact.infoTitle}</span>
            <div className="info-row">
              <b>{t.contact.hotline}</b>
              <span className="info-hot">{t.contact.hotlineValue}</span>
            </div>
            <div className="info-row">
              <b>{t.contact.hours}</b>
              <span>{t.contact.hoursValue}</span>
            </div>
            <div className="info-row">
              <b>{t.contact.hq}</b>
              <span>{t.contact.hqValue}</span>
            </div>
            <div className="info-row">
              <b>{t.contact.email}</b>
              <span dir="ltr">{t.contact.emailValue}</span>
            </div>
          </aside>
        </div>
      </div>
    </section>
  )
}

/* ---------------- footer ---------------- */
export function Footer({ t, lang }: { t: Strings; lang: Lang }) {
  return (
    <footer className="footer">
      <div className="container">
        <div className="foot-grid">
          <div className="foot-brand">
            <a className="brand" href="#home">
              <span className="brand-mark"><Logo /></span>
              <span className="brand-text">
                <span className="brand-name">{t.brand}</span>
                <span className="brand-sub">{t.tagline}</span>
              </span>
            </a>
            <p className="foot-about">{t.footer.about}</p>
          </div>
          <div className="foot-col">
            <h4>{t.footer.quick}</h4>
            <a href="#offers">{t.nav.offers}</a>
            <a href="#branches">{t.nav.branches}</a>
            <a href="#loyalty">{t.nav.loyalty}</a>
            <a href="#services">{t.nav.services}</a>
          </div>
          <div className="foot-col">
            <h4>{t.footer.cats}</h4>
            {categories.slice(0, 5).map((c) => <a key={c.id} href="#categories">{c.name[lang]}</a>)}
          </div>
          <div className="foot-col">
            <h4>{t.footer.support}</h4>
            <a href="#contact">{t.nav.contact}</a>
            <a href="#jobs">{t.nav.jobs}</a>
            <a href="#branches">{t.branches.all}</a>
            <a href="#loyalty">{t.loyalty.calcTitle}</a>
          </div>
        </div>
        <div className="foot-bottom">
          <span className="fictional">{t.footer.fictional}</span>
          <span>© {new Date().getFullYear()} {t.brand} — {t.footer.rights}</span>
        </div>
      </div>
    </footer>
  )
}
