import { chromium } from 'playwright-core'
import fs from 'node:fs'

const base = process.env.BASE || 'http://127.0.0.1:4173'
const outDir = process.env.OUT || '/downloads/shots'
fs.mkdirSync(outDir, { recursive: true })

const browser = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox', '--force-color-profile=srgb', '--hide-scrollbars'] })

async function openPage(width, height, { lang = 'ar', theme = 'light', dsf = 1.5 } = {}) {
  const ctx = await browser.newContext({ viewport: { width, height }, deviceScaleFactor: dsf, locale: lang === 'ar' ? 'ar-EG' : 'en-US' })
  const page = await ctx.newPage()
  await page.addInitScript(({ lang, theme }) => {
    localStorage.setItem('meera-lang', lang)
    localStorage.setItem('meera-theme', theme)
  }, { lang, theme })
  await page.goto(base, { waitUntil: 'domcontentloaded' })
  await page.addStyleTag({ content: 'html{scroll-behavior:auto !important}' })
  await page.waitForTimeout(1500)
  // walk the page so lazy images load and reveal observers fire
  await page.evaluate(async () => {
    const step = Math.round(window.innerHeight * 0.9)
    for (let y = 0; y < document.body.scrollHeight; y += step) {
      window.scrollTo(0, y)
      await new Promise((r) => setTimeout(r, 90))
    }
    window.scrollTo(0, 0)
  })
  await page.waitForTimeout(1200)
  return { ctx, page }
}

const jobs = [
  { name: 'd1-hero-ar', w: 1440, h: 950, lang: 'ar', dsf: 2 },
  { name: 'd2-full-ar', w: 1440, h: 950, lang: 'ar', full: true },
  { name: 'd3-full-en', w: 1440, h: 950, lang: 'en', full: true },
  { name: 'd4-dark-ar', w: 1440, h: 950, lang: 'ar', theme: 'dark', full: true },
  { name: 'm1-hero-ar', w: 390, h: 844, lang: 'ar', dsf: 2 },
  { name: 'm2-full-ar', w: 390, h: 844, lang: 'ar', full: true },
]

const only = process.env.ONLY ? process.env.ONLY.split(',') : null
for (const j of jobs) {
  if (only && !only.includes(j.name)) continue
  const { ctx, page } = await openPage(j.w, j.h, j)
  await page.screenshot({ path: `${outDir}/${j.name}.png`, fullPage: !!j.full })
  console.log('shot', j.name)
  await ctx.close()
}
await browser.close()
