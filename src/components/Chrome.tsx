import { useEffect, useMemo, useState } from 'react'
import { Icon, Logo } from '../icons'
import { products, categories, type Lang } from '../data'
import type { Strings } from '../i18n'
import type { Cart, Theme } from '../App'

const NAV = [
  { id: 'home', key: 'home' },
  { id: 'categories', key: 'categories' },
  { id: 'offers', key: 'offers' },
  { id: 'branches', key: 'branches' },
  { id: 'loyalty', key: 'loyalty' },
  { id: 'services', key: 'services' },
  { id: 'jobs', key: 'jobs' },
  { id: 'contact', key: 'contact' },
] as const

type HeaderProps = {
  t: Strings
  lang: Lang
  theme: Theme
  scrolled: boolean
  activeSection: string
  cartCount: number
  mobileOpen: boolean
  onToggleLang: () => void
  onToggleTheme: () => void
  onOpenCart: () => void
  onOpenSearch: () => void
  onToggleMenu: () => void
  onNavigate: () => void
}

export function Header({
  t, theme, scrolled, activeSection, cartCount, mobileOpen,
  onToggleLang, onToggleTheme, onOpenCart, onOpenSearch, onToggleMenu, onNavigate,
}: HeaderProps) {
  return (
    <>
      <div className="topbar">
        <div className="container topbar-inner">
          <span><i className="dot" />{t.announce}</span>
          <span>{t.hero.trust1} · {t.hero.trust2}</span>
        </div>
      </div>
      <header className={`header ${scrolled ? 'scrolled' : ''}`}>
        <div className="container header-inner">
          <a className="brand" href="#home" aria-label={t.brand}>
            <span className="brand-mark"><Logo /></span>
            <span className="brand-text">
              <span className="brand-name">{t.brand}</span>
              <span className="brand-sub">{t.tagline}</span>
            </span>
          </a>

          <nav className="nav" aria-label={t.menu}>
            {NAV.map((n) => (
              <a key={n.id} href={`#${n.id}`} className={activeSection === n.id ? 'active' : ''}>
                {t.nav[n.key]}
              </a>
            ))}
          </nav>

          <div className="header-actions">
            <button className="icon-btn" onClick={onOpenSearch} aria-label={t.searchTitle} title={t.searchTitle}>
              <Icon name="search" />
            </button>
            <button className="icon-btn" onClick={onToggleTheme} aria-label={t.theme} title={theme === 'light' ? t.dark : t.light}>
              <Icon name={theme === 'light' ? 'moon' : 'sun'} />
            </button>
            <button className="lang-btn" onClick={onToggleLang} aria-label={t.langToggle}>{t.langToggle}</button>
            <button className="icon-btn cart-btn" onClick={onOpenCart} aria-label={t.cart}>
              <Icon name="cart" />
              {cartCount > 0 && <span className="cart-count">{cartCount}</span>}
            </button>
            <button className="icon-btn burger" onClick={onToggleMenu} aria-label={t.menu} aria-expanded={mobileOpen}>
              <Icon name={mobileOpen ? 'close' : 'menu'} />
            </button>
          </div>
        </div>
        {mobileOpen && (
          <div className="container">
            <nav className="mobile-nav" aria-label={t.menu}>
              {NAV.map((n) => (
                <a key={n.id} href={`#${n.id}`} onClick={onNavigate}>{t.nav[n.key]}</a>
              ))}
            </nav>
          </div>
        )}
      </header>
    </>
  )
}

type CartProps = {
  t: Strings
  lang: Lang
  open: boolean
  cart: Cart
  totals: { total: number; saving: number }
  onClose: () => void
  onQty: (id: string, qty: number) => void
}

const egp = (n: number) => new Intl.NumberFormat('en-US').format(n)

export function CartDrawer({ t, lang, open, cart, totals, onClose, onQty }: CartProps) {
  const items = Object.entries(cart)
    .map(([id, qty]) => ({ p: products.find((x) => x.id === id)!, qty }))
    .filter((x) => x.p)
  return (
    <aside className={`drawer ${open ? 'open' : ''}`} aria-hidden={!open} aria-label={t.cart}>
      <div className="drawer-head">
        <span className="drawer-title">{t.cart} {items.length > 0 && `(${items.length})`}</span>
        <button className="icon-btn" onClick={onClose} aria-label={t.close}><Icon name="close" /></button>
      </div>
      <div className="drawer-body">
        {items.length === 0 && <p className="drawer-empty">{t.cartEmpty}</p>}
        {items.map(({ p, qty }) => (
          <div className="drawer-item" key={p.id}>
            <img src={p.img} alt={p.name[lang]} loading="lazy" />
            <div>
              <div className="di-name">{p.name[lang]}</div>
              <div className="di-price">{egp(p.price * qty)} {lang === 'ar' ? 'ج.م' : 'EGP'}</div>
            </div>
            <div className="qty">
              <button onClick={() => onQty(p.id, qty - 1)} aria-label="-"><Icon name="minus" /></button>
              <span>{qty}</span>
              <button onClick={() => onQty(p.id, qty + 1)} aria-label="+"><Icon name="plus" /></button>
            </div>
          </div>
        ))}
      </div>
      <div className="drawer-foot">
        <div className="sum-row"><span>{t.cartSaving}</span><span className="save">{egp(totals.saving)} {lang === 'ar' ? 'ج.م' : 'EGP'}</span></div>
        <div className="sum-row total"><span>{t.cartTotal}</span><b>{egp(totals.total)} {lang === 'ar' ? 'ج.م' : 'EGP'}</b></div>
        <button className="btn btn-primary" style={{ width: '100%' }} disabled={items.length === 0}>{t.cartCheckout}</button>
        <span className="drawer-note">{t.cartDemo}</span>
      </div>
    </aside>
  )
}

type SearchProps = {
  t: Strings
  lang: Lang
  open: boolean
  onClose: () => void
  onAdd: (id: string) => void
  onPick: (id: string) => void
}

export function SearchOverlay({ t, lang, open, onClose, onAdd, onPick }: SearchProps) {
  const [q, setQ] = useState('')
  useEffect(() => { if (open) setQ('') }, [open])
  const results = useMemo(() => {
    const term = q.trim().toLowerCase()
    if (!term) return products.slice(0, 6)
    return products.filter((p) => {
      const cat = categories.find((c) => c.id === p.cat)!
      return p.name.ar.includes(q.trim()) || p.name.en.toLowerCase().includes(term) ||
        cat.name.ar.includes(q.trim()) || cat.name.en.toLowerCase().includes(term)
    })
  }, [q])
  if (!open) return null
  return (
    <div className="search-overlay" onClick={onClose} role="dialog" aria-modal="true" aria-label={t.searchTitle}>
      <div className="search-panel" onClick={(e) => e.stopPropagation()}>
        <div className="search-top">
          <Icon name="search" />
          <input
            className="search-input" autoFocus value={q} onChange={(e) => setQ(e.target.value)}
            placeholder={t.search} aria-label={t.searchTitle}
          />
          <button className="icon-btn" onClick={onClose} aria-label={t.close}><Icon name="close" /></button>
        </div>
        <div className="search-results">
          {results.length === 0 && <p className="search-empty">{t.searchEmpty}</p>}
          {results.map((p) => (
            <div className="search-item" key={p.id}>
              <img src={p.img} alt="" />
              <button
                onClick={() => onPick(p.id)}
                style={{ background: 'none', border: 0, textAlign: 'start', padding: 0 }}
              >
                <div className="si-name">{p.name[lang]}</div>
                <div className="si-cat">{categories.find((c) => c.id === p.cat)!.name[lang]} · {p.unit[lang]}</div>
              </button>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <span className="si-price">{egp(p.price)}</span>
                <button className="add-btn" onClick={() => onAdd(p.id)} aria-label={t.offers.add}>
                  <Icon name="plus" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export function ToTop({ label, show }: { label: string; show: boolean }) {
  return (
    <button
      className={`to-top ${show ? 'show' : ''}`} aria-label={label}
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
    >
      <Icon name="up" />
    </button>
  )
}
