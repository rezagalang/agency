#!/usr/bin/env node
/**
 * Verifikasi integrasi Docker: homepage menampilkan seluruh section CMS,
 * tidak ada error JavaScript, gambar termuat, dan admin bisa login + membuka dashboard.
 *
 * Jalankan setelah `docker compose up -d --build`:
 *   node verify-site.js
 */
import { chromium } from 'playwright'

const BASE = process.env.SITE_URL ?? 'http://localhost'
const ADMIN_EMAIL = process.env.ADMIN_EMAIL ?? 'admin@example.com'
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD ?? 'change_me_to_secure_password'

const sectionChecks = [
  ['Header / navigasi', 'header nav[aria-label="Primary"] a'],
  ['Hero (h1)', 'main h1'],
  ['Trust indicators', 'section[aria-label="Why clients trust us"] li'],
  ['Footer', 'footer p'],
  ['CTA banner (link studi kasus)', 'main a[href="/case-studies"]'],
  ['Partners', '#partners-title'],
]

const failures = []
const ok = (label, cond, detail = '') => {
  console.log(`${cond ? 'OK  ' : 'FAIL'} ${label}${detail ? ` — ${detail}` : ''}`)
  if (!cond) failures.push(label)
}

const browser = await chromium.launch()
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } })

const consoleErrors = []
const pageErrors = []
const failedRequests = []
page.on('console', (m) => { if (m.type() === 'error') consoleErrors.push(m.text()) })
page.on('pageerror', (e) => pageErrors.push(e.message))
page.on('requestfailed', (r) => failedRequests.push(`${r.url()} :: ${r.failure()?.errorText}`))
page.on('response', (r) => { if (r.status() >= 500) failedRequests.push(`${r.url()} :: HTTP ${r.status()}`) })

await page.goto(BASE, { waitUntil: 'networkidle', timeout: 60000 })
await page.waitForTimeout(1500)

const bodyText = await page.locator('body').innerText()
for (const [label, sel] of sectionChecks) {
  const n = await page.locator(sel).count()
  ok(`${label} tampil (${sel})`, n > 0)
}

// Konten CMS spesifik harus muncul (bukan fallback kosong)
ok('Judul hero CMS', (await page.locator('main h1').first().innerText()).includes('Strategi finansial'))
ok('Navigasi berbahasa Indonesia', bodyText.includes('Studi kasus'))
ok('Footer terisi', bodyText.includes('Menara Business Plaza'))
ok('Blog section terisi', bodyText.includes('Wawasan terbaru dari blog kami'))
ok('Section services terisi', bodyText.includes('Keahlian finansial yang dapat Anda andalkan'))
ok('Section benefits terisi', bodyText.includes('Manfaat dukungan dan perencanaan finansial profesional'))
ok('Section expertise/stats terisi', bodyText.includes('Tahun pengalaman'))
ok('Section case studies terisi', bodyText.includes('Kisah sukses klien'))
ok('Section target clients terisi', bodyText.includes('Startup & usaha kecil'))
ok('Section partners terisi', bodyText.includes('Dipercaya oleh perusahaan terkemuka'))
ok('Section about terisi', bodyText.includes('Mitra terpercaya dalam perencanaan keuangan'))
ok('CTA terisi', bodyText.includes('Dukungan strategis finansial'))

const brokenImages = await page.evaluate(() =>
  Array.from(document.images).filter((i) => i.complete && i.naturalWidth === 0).map((i) => i.src))
ok('Tidak ada gambar rusak', brokenImages.length === 0, brokenImages.join(', '))

ok('Tidak ada pageerror JS', pageErrors.length === 0, pageErrors.join(' | '))
ok('Tidak ada console error', consoleErrors.length === 0, consoleErrors.join(' | '))
ok('Tidak ada request gagal / HTTP 5xx', failedRequests.length === 0, failedRequests.join(' | '))

await page.screenshot({ path: 'visual-qa/homepage-docker.png', fullPage: true })

// Halaman lain (SPA route + API publik)
for (const route of ['/services', '/blog', '/case-studies', '/contact', '/admin']) {
  const resp = await page.goto(`${BASE}${route}`, { waitUntil: 'networkidle', timeout: 60000 })
  ok(`Route ${route} merespons 200`, resp?.status() === 200, `status=${resp?.status()}`)
}
await page.goto(`${BASE}/blog`, { waitUntil: 'networkidle' })
ok('Halaman blog menampilkan artikel CMS', (await page.locator('main').innerText()).includes('Mempersiapkan bisnis'))

// Login admin lewat UI
await page.goto(`${BASE}/admin/login`, { waitUntil: 'networkidle' })
await page.fill('input[type="email"]', ADMIN_EMAIL)
await page.fill('input[type="password"]', ADMIN_PASSWORD)
await page.click('button[type="submit"]')
await page.waitForURL((u) => !u.pathname.includes('/login'), { timeout: 30000 })
await page.waitForTimeout(1500)
const dash = await page.locator('body').innerText()
ok('Dashboard admin menampilkan jumlah konten', /4/.test(dash) && dash.includes('Services'), dash.slice(0, 120).replace(/\n/g, ' '))
await page.screenshot({ path: 'visual-qa/admin-dashboard-docker.png', fullPage: true })

await browser.close()

if (failures.length) {
  console.error(`\n${failures.length} pemeriksaan GAGAL:`)
  failures.forEach((f) => console.error(` - ${f}`))
  process.exit(1)
}
console.log('\nSemua pemeriksaan lulus.')
