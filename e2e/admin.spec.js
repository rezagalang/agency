import fs from 'node:fs'
import path from 'node:path'
import { test, expect } from '@playwright/test'
import { adminCredentials, expectToast, trackPageErrors } from './helpers.js'

const AUTH_STATE = path.join('e2e', '.auth', 'admin.json')
const { email, password } = adminCredentials()

test.describe('admin authentication', () => {
  test('login page validates input and rejects wrong credentials', async ({ page }) => {
    const errors = trackPageErrors(page)
    await page.goto('/admin/login')
    await expect(page.getByRole('heading', { name: 'Sign in' })).toBeVisible()

    // Empty / invalid email never reaches the API — client-side validation shows.
    await page.getByRole('button', { name: 'Sign in' }).click()
    await expect(page.getByText('Enter a valid email address')).toBeVisible()
    await page.fill('#email', 'not-an-email')
    await page.getByRole('button', { name: 'Sign in' }).click()
    await expect(page.getByText('Enter a valid email address')).toBeVisible()

    // Wrong password -> server rejects with the auth error banner.
    await page.fill('#email', email)
    await page.fill('#password', 'definitely-the-wrong-password')
    await page.getByRole('button', { name: 'Sign in' }).click()
    await expect(page.getByRole('alert')).toHaveText(/Email or password is incorrect/)
    await expect(page).toHaveURL(/\/admin\/login/)
    expect(errors, errors.join('\n')).toEqual([])
  })

  test('login with valid credentials reaches the dashboard', async ({ page, context }) => {
    const errors = trackPageErrors(page)
    await page.goto('/admin/login')
    await page.fill('#email', email)
    await page.fill('#password', password)
    await page.getByRole('button', { name: 'Sign in' }).click()

    await expect(page).toHaveURL(/\/admin$/)
    await expect(page.getByRole('heading', { name: 'Dashboard' })).toBeVisible()

    // Every module shows a numeric count coming from GET /api/admin/dashboard.
    const counts = page.locator('main ul li p.text-2xl')
    await expect(counts.first()).toBeVisible()
    const values = await counts.allTextContents()
    expect(values.length).toBeGreaterThanOrEqual(10)
    for (const v of values) expect(v).toMatch(/^\d+$/)

    // Persist the session so the rest of the suite can reuse it.
    fs.mkdirSync(path.dirname(AUTH_STATE), { recursive: true })
    await context.storageState({ path: AUTH_STATE })
    expect(errors, errors.join('\n')).toEqual([])
  })

  test('protected pages redirect to login when there is no session', async ({ page }) => {
    await page.goto('/admin/services')
    await expect(page).toHaveURL(/\/admin\/login$/)
    await page.goto('/admin')
    await expect(page).toHaveURL(/\/admin\/login$/)
  })
})

test.describe('admin CMS', () => {
  test.use({ storageState: AUTH_STATE })

  test('services CRUD works end to end and reflects on the public site', async ({ page, request }) => {
    const errors = trackPageErrors(page)
    const slug = `e2e-test-service-${Date.now()}`
    const title = 'E2E Test Service'

    // CREATE via the UI form.
    await page.goto('/admin/services')
    await page.getByRole('button', { name: 'Add service' }).click()
    await page.getByLabel('Title').fill(title)
    await page.getByLabel('Slug').fill(slug)
    await page.getByLabel('Description').fill('Created by the E2E suite')
    await page.getByRole('button', { name: 'Create service' }).click()
    await expectToast(page, 'Created service')
    await expect(page.getByRole('cell', { name: title })).toBeVisible()

    // The new service is served by the public API and shown on /services.
    const apiRes = await request.get(`http://localhost:4000/api/public/services/${slug}`)
    expect(apiRes.status()).toBe(200)
    await page.goto('/services')
    await expect(page.getByRole('heading', { name: title })).toBeVisible()

    // UPDATE via the UI.
    await page.goto('/admin/services')
    await page.getByRole('row', { name: new RegExp(title) }).getByRole('button', { name: 'Edit' }).click()
    await page.getByLabel('Title').fill(`${title} Updated`)
    await page.getByRole('button', { name: 'Save changes' }).click()
    await expectToast(page, 'Saved')
    await expect(page.getByRole('cell', { name: `${title} Updated` })).toBeVisible()
    await page.goto('/services')
    await expect(page.getByRole('heading', { name: `${title} Updated` })).toBeVisible()

    // DELETE via the UI and verify it disappears from the public site.
    await page.goto('/admin/services')
    await page.getByRole('row', { name: new RegExp(title) }).getByRole('button', { name: 'Delete' }).click()
    await page.getByRole('button', { name: 'Delete', exact: true }).last().click()
    await expectToast(page, 'Deleted')
    await expect(page.getByRole('cell', { name: title })).toHaveCount(0)
    const gone = await request.get(`http://localhost:4000/api/public/services/${slug}`)
    expect(gone.status()).toBe(404)
    expect(errors, errors.join('\n')).toEqual([])
  })

  test('list page search and status filter work', async ({ page }) => {
    const errors = trackPageErrors(page)
    await page.goto('/admin/services')

    await page.getByPlaceholder('Search…').fill('E2E-should-not-match-anything')
    await expect(page.getByText('No results')).toBeVisible()

    await page.getByPlaceholder('Search…').fill('')
    await expect(page.getByRole('cell')).not.toHaveCount(0)

    await page.getByLabel('Filter by status').selectOption('true')
    await expect(page.getByRole('cell', { name: 'Published', exact: true }).first()).toBeVisible()
    expect(errors, errors.join('\n')).toEqual([])
  })

  test('section editor saves and the change shows on the homepage', async ({ page, request }) => {
    const errors = trackPageErrors(page)
    await page.goto('/admin/sections/servicesIntro')
    const heading = page.getByLabel('Heading')
    await expect(heading).toBeVisible()
    const original = await heading.inputValue()

    const marker = `E2E Marker ${Date.now()}`
    await heading.fill(marker)
    await page.getByRole('button', { name: 'Save changes' }).click()
    await expectToast(page, 'Saved')

    const home = await request.get('http://localhost:4000/api/public/home')
    expect((await home.json()).services.title).toBe(marker)

    // Restore the original value so the site stays as it was.
    await heading.fill(original)
    await page.getByRole('button', { name: 'Save changes' }).click()
    await expectToast(page, 'Saved')
    const restored = await request.get('http://localhost:4000/api/public/home')
    expect((await restored.json()).services.title).toBe(original)
    expect(errors, errors.join('\n')).toEqual([])
  })

  test('media upload shows preview and delete removes the file', async ({ page, request }) => {
    const errors = trackPageErrors(page)
    await page.goto('/admin/media')
    await expect(page.getByRole('heading', { name: 'Media library' })).toBeVisible()
    // Wait until the grid (or empty state) has rendered — counting during the
    // AdminGuard/Spinner phase would read 0 and invalidate the comparison.
    await expect(page.locator('ul li').first().or(page.getByText('No images yet')).first()).toBeVisible()

    const before = await page.locator('ul li').count()

    // 1x1 transparent PNG.
    const png = Buffer.from(
      'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==',
      'base64',
    )
    await page.locator('input[type="file"]').setInputFiles({
      name: 'e2e-test-image.png',
      mimeType: 'image/png',
      buffer: png,
    })
    await expectToast(page, 'Uploaded')
    await expect(page.getByText('e2e-test-image.png')).toBeVisible()

    // The uploaded file is served by the backend (request fixture shares the session cookies).
    const mediaList = await request.get('http://localhost:4000/api/admin/media')
    expect(mediaList.status()).toBe(200)
    const created = (await mediaList.json()).items.find((m) => m.filename === 'e2e-test-image.png')
    expect(created).toBeTruthy()
    const fileRes = await request.get(`http://localhost:4000${created.path}`)
    expect(fileRes.status()).toBe(200)

    // Delete through the UI (newest item is first in the grid); both the record
    // and the physical file must go away.
    await page.getByRole('button', { name: 'Delete image' }).first().click()
    await page.getByRole('button', { name: 'Delete', exact: true }).last().click()
    await expectToast(page, 'Deleted')
    await expect(page.getByText('e2e-test-image.png')).toHaveCount(0)
    const fileGone = await request.get(`http://localhost:4000${created.path}`)
    expect(fileGone.status()).toBe(404)
    expect(await page.locator('ul li').count()).toBeLessThanOrEqual(before)
    expect(errors, errors.join('\n')).toEqual([])
  })

  test('logout ends the session and protects admin pages again', async ({ page }) => {
    const errors = trackPageErrors(page)
    await page.goto('/admin')
    await page.getByRole('button', { name: 'Log out' }).click()
    await expect(page).toHaveURL(/\/admin\/login$/)
    await page.goto('/admin/services')
    await expect(page).toHaveURL(/\/admin\/login$/)
    expect(errors, errors.join('\n')).toEqual([])
  })
})
