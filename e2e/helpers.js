import fs from 'node:fs'
import path from 'node:path'
import { expect } from '@playwright/test'

// Admin credentials come from backend/.env — the same values the seed uses.
export function adminCredentials() {
  const file = path.join('backend', '.env')
  const out = {}
  if (fs.existsSync(file)) {
    for (const line of fs.readFileSync(file, 'utf8').split(/\r?\n/)) {
      const m = line.match(/^\s*([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*)\s*$/)
      if (m) out[m[1]] = m[2].replace(/^["']|["']$/g, '')
    }
  }
  return { email: out.ADMIN_EMAIL, password: out.ADMIN_PASSWORD }
}

// Collects console errors and uncaught page errors for the lifetime of the page.
export function trackPageErrors(page) {
  const errors = []
  page.on('console', (msg) => {
    if (msg.type() !== 'error') return
    const text = msg.text()
    const url = msg.location()?.url ?? ''
    // favicon.ico 404s are browser noise, not app errors.
    if (/favicon/i.test(text)) return
    // Expected 401s: AdminGuard probing /auth/me and negative login tests.
    if (/status of 401/.test(text) && (/\/api\/auth\//.test(url) || !url)) return
    errors.push(`console: ${text}`)
  })
  page.on('pageerror', (err) => errors.push(`pageerror: ${err.message}`))
  page.on('requestfailed', (req) => {
    const failure = req.failure()?.errorText ?? ''
    // Aborted requests happen when React unmounts during navigation; ignore them.
    if (/ERR_ABORTED|NS_BINDING_ABORTED/.test(failure)) return
    errors.push(`requestfailed: ${req.url()} (${failure})`)
  })
  return errors
}

// Toasts stack for 4.5s, so assertions must target a single element.
export async function expectToast(page, text) {
  await expect(page.getByRole('status').getByText(text, { exact: true }).first()).toBeVisible()
}

export async function expectNoHorizontalOverflow(page) {
  const overflow = await page.evaluate(() => {
    const doc = document.documentElement
    return { scrollWidth: doc.scrollWidth, clientWidth: doc.clientWidth }
  })
  expect(
    overflow.scrollWidth,
    `horizontal overflow: scrollWidth ${overflow.scrollWidth} > clientWidth ${overflow.clientWidth}`,
  ).toBeLessThanOrEqual(overflow.clientWidth + 1)
}

// Every <img> on the page must have actually decoded (no broken/404 images).
export async function expectImagesLoaded(page) {
  await page.waitForFunction(
    () => Array.from(document.images).every((img) => img.complete),
    null,
    { timeout: 20_000 },
  ).catch(() => {})
  const broken = await page.evaluate(() =>
    Array.from(document.images)
      .filter((img) => img.complete && img.naturalWidth === 0 && img.src)
      .map((img) => img.src),
  )
  expect(broken, `broken images: ${broken.join(', ')}`).toEqual([])
}
