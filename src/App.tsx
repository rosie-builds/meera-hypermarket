import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { strings } from './i18n'
import { branches, products, type CategoryId, type Lang } from './data'
import { Header, CartDrawer, SearchOverlay, ToTop } from './components/Chrome'
import { Hero, Marquee, StatsStrip, Categories, Offers, Loyalty, Services, Jobs, Contact, Footer } from './components/Sections'
import { Branches } from './components/Branches'

export type Cart = Record<string, number>
export type Theme = 'light' | 'dark'

const SECTIONS = ['home', 'categories', 'offers', 'branches', 'loyalty', 'services', 'jobs', 'contact'] as const

export default function App() {
  const [lang, setLang] = useState<Lang>(() => (localStorage.getItem('meera-lang') as Lang) || 'ar')
  const [theme, setTheme] = useState<Theme>(() => (localStorage.getItem('meera-theme') as Theme) || 'light')
  const [cart, setCart] = useState<Cart>(() => {
    try { return JSON.parse(localStorage.getItem('meera-cart') || '{}') } catch { return {} }
  })
  const [cartOpen, setCartOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [filter, setFilter] = useState<CategoryId | 'all'>('all')
  const [activeBranch, setActiveBranch] = useState(branches[0].id)
  const [activeSection, setActiveSection] = useState<string>('home')
  const [scrolled, setScrolled] = useState(false)
  const [progress, setProgress] = useState(0)
  const [showTop, setShowTop] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [contactSubject, setContactSubject] = useState<string>('')
  const touchLock = useRef(false)

  const t = strings[lang]

  useEffect(() => {
    document.documentElement.lang = lang
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr'
    localStorage.setItem('meera-lang', lang)
  }, [lang])

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    localStorage.setItem('meera-theme', theme)
  }, [theme])

  useEffect(() => {
    localStorage.setItem('meera-cart', JSON.stringify(cart))
  }, [cart])

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY
      setScrolled(y > 12)
      setShowTop(y > 700)
      const h = document.documentElement.scrollHeight - window.innerHeight
      setProgress(h > 0 ? Math.min(100, (y / h) * 100) : 0)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add('in')),
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' },
    )
    const nodes = document.querySelectorAll('.reveal')
    nodes.forEach((n) => io.observe(n))
    return () => io.disconnect()
  }, [lang])

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActiveSection(e.target.id)
        })
      },
      { rootMargin: '-45% 0px -50% 0px', threshold: 0 },
    )
    SECTIONS.forEach((id) => {
      const el = document.getElementById(id)
      if (el) io.observe(el)
    })
    return () => io.disconnect()
  }, [lang])

  useEffect(() => {
    const locked = cartOpen || searchOpen || mobileOpen
    document.body.style.overflow = locked ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [cartOpen, searchOpen, mobileOpen])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { setCartOpen(false); setSearchOpen(false); setMobileOpen(false) }
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); setSearchOpen(true) }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const addToCart = useCallback((id: string) => {
    setCart((c) => ({ ...c, [id]: (c[id] || 0) + 1 }))
  }, [])

  const setQty = useCallback((id: string, qty: number) => {
    setCart((c) => {
      const next = { ...c }
      if (qty <= 0) delete next[id]
      else next[id] = qty
      return next
    })
  }, [])

  const cartCount = useMemo(() => Object.values(cart).reduce((a, b) => a + b, 0), [cart])
  const totals = useMemo(() => {
    let total = 0, saving = 0
    for (const [id, qty] of Object.entries(cart)) {
      const p = products.find((x) => x.id === id)
      if (!p) continue
      total += p.price * qty
      saving += (p.old - p.price) * qty
    }
    return { total, saving }
  }, [cart])

  const pickCategory = useCallback((id: CategoryId) => {
    setFilter(id)
    document.getElementById('offers')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }, [])

  const applyForJob = useCallback((subject: string) => {
    setContactSubject(subject)
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }, [])

  return (
    <>
      <div className="progress" style={{ width: `${progress}%` }} />
      <Header
        t={t} lang={lang} theme={theme} scrolled={scrolled} activeSection={activeSection}
        cartCount={cartCount} mobileOpen={mobileOpen}
        onToggleLang={() => setLang(lang === 'ar' ? 'en' : 'ar')}
        onToggleTheme={() => setTheme(theme === 'light' ? 'dark' : 'light')}
        onOpenCart={() => setCartOpen(true)}
        onOpenSearch={() => setSearchOpen(true)}
        onToggleMenu={() => setMobileOpen((v) => !v)}
        onNavigate={() => setMobileOpen(false)}
      />

      <main>
        <Hero t={t} onOpenOffers={() => document.getElementById('offers')?.scrollIntoView({ behavior: 'smooth' })} />
        <Marquee t={t} lang={lang} />
        <StatsStrip t={t} lang={lang} />
        <Categories t={t} lang={lang} onPick={pickCategory} />
        <Offers
          t={t} lang={lang} filter={filter} cart={cart}
          onFilter={setFilter} onAdd={addToCart} onOpenCart={() => setCartOpen(true)}
        />
        <Branches t={t} lang={lang} active={activeBranch} onSelect={setActiveBranch} />
        <Loyalty t={t} lang={lang} />
        <Services t={t} lang={lang} />
        <Jobs t={t} lang={lang} onApply={applyForJob} />
        <Contact t={t} lang={lang} presetSubject={contactSubject} onConsumePreset={() => setContactSubject('')} />
      </main>

      <Footer t={t} lang={lang} />

      <CartDrawer
        t={t} lang={lang} open={cartOpen} cart={cart} totals={totals}
        onClose={() => setCartOpen(false)} onQty={setQty}
      />
      <SearchOverlay
        t={t} lang={lang} open={searchOpen} onClose={() => setSearchOpen(false)}
        onAdd={(id) => { addToCart(id) }}
        onPick={(id) => {
          setSearchOpen(false)
          const p = products.find((x) => x.id === id)
          if (p) setFilter(p.cat)
          document.getElementById('offers')?.scrollIntoView({ behavior: 'smooth' })
        }}
      />
      <ToTop label={t.top} show={showTop} />
      <div className={`backdrop ${cartOpen ? 'open' : ''}`} onClick={() => setCartOpen(false)} />
    </>
  )
}
