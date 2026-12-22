import { chromium } from 'playwright-core'
import fs from 'node:fs'

const base = 'https://meera-hypermarket.vercel.app'
const out = '/workspace/meera-hypermarket/screenshots'
fs.mkdirSync(out, { recursive: true })
const browser = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox', '--hide-scrollbars', '--force-color-profile=srgb'] })

async function page(width, height, { lang = 'ar', theme = 'light', dsf = 2 } = {}) {
  const ctx = await browser.newContext({ viewport: { width, height }, deviceScaleFactor: dsf, locale: lang === 'ar' ? 'ar-EG' : 'en-US' })
  const p = await ctx.newPage()
  await p.addInitScript(({ lang, theme }) => {
    localStorage.setItem('meera-lang', lang)
    localStorage.setItem('meera-theme', theme)
    localStorage.removeItem('meera-cart')
  }, { lang, theme })
  await p.goto(base, { waitUntil: 'domcontentloaded' })
  await p.addStyleTag({ content: 'html{scroll-behavior:auto !important}' })
  await p.waitForTimeout(1800)
  await p.evaluate(async () => {
    const step = Math.round(window.innerHeight * 0.9)
    for (let y = 0; y < document.body.scrollHeight; y += step) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 80)) }
    window.scrollTo(0, 0)
  })
  await p.waitForTimeout(1000)
  return { ctx, p }
}

async function shootAt(p, sel, file) {
  await p.evaluate((s) => { const el = document.querySelector(s); if (el) window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY - 80) }, sel)
  await p.waitForTimeout(900)
  await p.screenshot({ path: `${out}/${file}` })
  console.log('shot', file)
}

{
  const { ctx, p } = await page(1440, 950)
  await p.screenshot({ path: `${out}/desktop-home-ar.png` })
  await shootAt(p, '#offers', 'desktop-offers-ar.png')
  await shootAt(p, '#branches', 'desktop-branches-ar.png')
  await shootAt(p, '#loyalty', 'desktop-loyalty-ar.png')
  await ctx.close()
}
{
  const { ctx, p } = await page(1440, 950, { lang: 'en' })
  await p.screenshot({ path: `${out}/desktop-home-en.png` })
  await ctx.close()
}
{
  const { ctx, p } = await page(1440, 950, { theme: 'dark' })
  await p.screenshot({ path: `${out}/desktop-dark-ar.png` })
  await ctx.close()
}
{
  const { ctx, p } = await page(390, 844)
  await p.screenshot({ path: `${out}/mobile-home-ar.png` })
  await shootAt(p, '#offers', 'mobile-offers-ar.png')
  await shootAt(p, '#branches', 'mobile-branches-ar.png')
  await ctx.close()
}
await browser.close()
