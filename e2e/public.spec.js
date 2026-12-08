import { test, expect } from '@playwright/test'
import {
  expectImagesLoaded,
  expectNoHorizontalOverflow,
  trackPageErrors,
} from './helpers.js'

test.describe('public website', () => {
  test('homepage renders every section with data, no console errors, images load', async ({ page }) => {
    const errors = trackPageErrors(page)
    await page.goto('/')
    await expect(page.locator('header')).toBeVisible()
    await expect(page.locator('footer')).toBeVisible()

    // Hero comes from the API — if data failed to load the page shows an error state instead.
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
    await expect(page.getByRole('heading', { level: 1 })).not.toContainText('tidak dapat dimuat')

    // One marker per homepage section (all are API-driven).
    const sections = page.locator('main section')
    await expect(sections).toHaveCount(11)

    // Nav comes from DB nav items.
    const nav = page.getByRole('navigation', { name: 'Utama' })
    await expect(nav.getByRole('link')).not.toHaveCount(0)

    await expectImagesLoaded(page)
    await expectNoHorizontalOverflow(page)
    expect(errors, errors.join('\n')).toEqual([])
  })

  test('no broken images and no horizontal overflow at every breakpoint', async ({ page }) => {
    test.setTimeout(180_000) // 5 breakpoints x remote image loads
    const errors = trackPageErrors(page)
    const widths = [1440, 1280, 768, 390, 360]
    for (const width of widths) {
      await page.setViewportSize({ width, height: width > 1000 ? 900 : 800 })
      await page.goto('/')
      await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
      await expectNoHorizontalOverflow(page)
      await expectImagesLoaded(page)
    }
    expect(errors, errors.join('\n')).toEqual([])
  })

  test('header navigation reaches every public page', async ({ page }) => {
    const errors = trackPageErrors(page)
    await page.goto('/')
    const nav = page.getByRole('navigation', { name: 'Utama' })

    // Nav items are seeded: Beranda, Tentang, Layanan, Studi kasus, Blog, Kontak.
    for (const [label, url, heading] of [
      ['Tentang', /\/about$/, 'Tentang perusahaan kami'],
      ['Layanan', /\/services$/, 'Layanan kami'],
      ['Studi kasus', /\/case-studies$/, 'Studi kasus'],
      ['Blog', /\/blog$/, 'Wawasan terbaru'],
      ['Kontak', /\/contact$/, 'Kontak'],
    ]) {
      await nav.getByRole('link', { name: label, exact: true }).click()
      await expect(page).toHaveURL(url)
      await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
      if (heading) await expect(page.getByRole('heading', { level: 1, name: heading })).toBeVisible()
      await expectNoHorizontalOverflow(page)
    }
    expect(errors, errors.join('\n')).toEqual([])
  })

  test('about page renders every section from the CMS', async ({ page }) => {
    const errors = trackPageErrors(page)
    await page.goto('/about')
    await expect(page.getByRole('heading', { level: 1, name: 'Tentang perusahaan kami' })).toBeVisible()
    // Sections below the fold stay hidden until scrolled into view (scroll reveal), so only assert they are rendered.
    for (const name of ['Kami membantu bisnis mengambil keputusan keuangan yang cerdas', 'Filosofi bisnis kami', 'Bermitralah dengan kami untuk hasil yang praktis dan andal', 'Tim ahli yang berdedikasi untuk Anda', 'Telusuri sejarah kami']) {
      await expect(page.getByRole('heading', { level: 2, name })).toBeAttached()
    }
    await expect(page.getByRole('heading', { level: 3, name: 'Langkah pertama kami' })).toBeAttached()
    await expectNoHorizontalOverflow(page)
    expect(errors, errors.join('\n')).toEqual([])
  })

  test('services list shows seeded services and detail page opens', async ({ page }) => {
    const errors = trackPageErrors(page)
    await page.goto('/services')
    const cards = page.locator('main article')
    await expect(cards.first()).toBeVisible()
    expect(await cards.count()).toBeGreaterThanOrEqual(4)

    await cards.first().click()
    await expect(page).toHaveURL(/\/services\/[\w-]+$/)
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
    await expect(page.getByRole('link', { name: 'Bicara dengan ahli kami' })).toBeVisible()
    expect(errors, errors.join('\n')).toEqual([])
  })

  test('blog list and article detail render', async ({ page }) => {
    const errors = trackPageErrors(page)
    await page.goto('/blog')
    const posts = page.locator('main article, main a[href*="/blog/"]')
    await expect(posts.first()).toBeVisible()

    await page.locator('main h3 a[href^="/blog/"]').first().click()
    await expect(page).toHaveURL(/\/blog\/[\w-]+$/)
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
    expect(errors, errors.join('\n')).toEqual([])
  })

  test('contact form validates input and submits to the API', async ({ page }) => {
    const errors = trackPageErrors(page)
    await page.goto('/contact')

    // Empty submit is blocked by required-field validation.
    await page.getByRole('button', { name: 'Kirim pesan' }).click()
    await expect(page).toHaveURL(/\/contact$/)
    await expect(page.locator('input#name')).toHaveJSProperty('validationMessage', 'Please fill out this field.')

    // Invalid email is blocked too.
    await page.fill('#name', 'QA Tester')
    await page.fill('#email', 'not-an-email')
    await page.fill('#message', 'Hello')
    await page.getByRole('button', { name: 'Kirim pesan' }).click()
    expect(await page.$eval('#email', (el) => el.validity.valid)).toBe(false)

    // Valid submit hits POST /api/public/contact and shows the success state.
    await page.fill('#email', 'qa@example.com')
    const [response] = await Promise.all([
      page.waitForResponse((r) => r.url().includes('/api/public/contact') && r.request().method() === 'POST'),
      page.getByRole('button', { name: 'Kirim pesan' }).click(),
    ])
    expect(response.status()).toBe(201)
    await expect(page.getByText('Pesan berhasil terkirim!')).toBeVisible()
    // Form resets after success.
    await expect(page.locator('#name')).toHaveValue('')
    expect(errors, errors.join('\n')).toEqual([])
  })

  test('unknown route shows the 404 page', async ({ page }) => {
    const errors = trackPageErrors(page)
    await page.goto('/definitely-not-a-page')
    await expect(page.getByRole('heading', { name: /404|tidak ditemukan/i })).toBeVisible()
    await page.getByRole('link', { name: /beranda/i }).first().click()
    await expect(page).toHaveURL(/\/$/)
    expect(errors, errors.join('\n')).toEqual([])
  })
})
