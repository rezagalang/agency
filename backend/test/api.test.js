// API integration tests — run the real Express app in-process against the real
// database (records created here are cleaned up again; seed data is never touched).
// Run with: npm --prefix backend run test
import { test, before, after } from 'node:test'
import assert from 'node:assert/strict'
import app from '../src/app.js'
import { prisma } from '../src/lib/prisma.js'

let server
let base
let adminToken

const req = async (method, path, { body, token, headers = {}, raw } = {}) => {
  const h = { ...headers }
  if (body !== undefined && !raw) h['Content-Type'] = 'application/json'
  if (token) h.Cookie = `token=${token}`
  const res = await fetch(base + path, {
    method,
    headers: h,
    body: raw ?? (body !== undefined ? JSON.stringify(body) : undefined),
  })
  const ct = res.headers.get('content-type') ?? ''
  const data = ct.includes('application/json') ? await res.json().catch(() => null) : await res.text()
  const sc = res.headers.get('set-cookie') ?? ''
  return { status: res.status, data, token: sc.match(/token=([^;]+)/)?.[1], headers: res.headers }
}

const ADMIN_EMAIL = process.env.ADMIN_EMAIL
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD

before(async () => {
  assert.ok(ADMIN_EMAIL && ADMIN_PASSWORD, 'ADMIN_EMAIL/ADMIN_PASSWORD must be set in backend/.env')
  server = app.listen(0)
  await new Promise((r) => server.once('listening', r))
  base = `http://127.0.0.1:${server.address().port}/api`
})

after(async () => {
  await new Promise((r) => server.close(r))
  await prisma.$disconnect()
})

// ---------------------------------------------------------------- health/public

test('GET /api/health returns ok', async () => {
  const r = await req('GET', '/health')
  assert.equal(r.status, 200)
  assert.equal(r.data.status, 'ok')
})

test('GET /api/public/terms returns the terms page content', async () => {
  const r = await req('GET', '/public/terms')
  assert.equal(r.status, 200)
  assert.ok(r.data.title, 'title')
  assert.ok(Array.isArray(r.data.sections) && r.data.sections.length > 0, 'sections')
  assert.ok(r.data.sections.every((x) => x.heading && typeof x.body === 'string'), 'section shape')
})

test('GET /api/public/home returns the full homepage payload', async () => {
  const r = await req('GET', '/public/home')
  assert.equal(r.status, 200)
  const h = r.data
  assert.ok(Array.isArray(h.nav) && h.nav.length > 0, 'nav items')
  assert.ok(h.hero?.title, 'hero')
  assert.ok(h.trust.length > 0, 'trust')
  assert.ok(h.services.items.length > 0, 'services')
  assert.deepEqual(h.footer.services.map((x) => x.href), h.services.items.map((x) => `/services/${x.slug}`), 'footer services mirror services')
  assert.ok(h.footer.info.every((i) => typeof i.label === 'string' && typeof i.href === 'string'), 'footer info items are {label, href}')
  const svcNav = h.nav.find((n) => n.href === '/services')
  assert.ok(svcNav, 'services nav item')
  assert.equal(svcNav.children[0].href, '/services', 'All services first')
  assert.deepEqual(svcNav.children.slice(1).map((c) => c.href), h.services.items.map((x) => `/services/${x.slug}`), 'dropdown mirrors services')
  assert.ok(h.about?.title, 'about')
  assert.ok(h.targetClients.items.length > 0, 'target clients')
  assert.ok(h.benefits.items.length > 0, 'benefits')
  assert.ok(h.expertise.stats.length > 0, 'stats')
  assert.ok(h.caseStudies.items.length > 0, 'case studies')
  assert.ok(h.cta?.title, 'cta')
  assert.ok(h.partners.items.length > 0, 'partners')
  assert.ok(h.blog.items.length > 0, 'blog')
  assert.ok(h.footer, 'footer')
  assert.ok(h.seo || h.general, 'settings')
  // Every service must expose the fields the public cards render.
  for (const s of h.services.items) {
    assert.equal(typeof s.title, 'string')
    assert.equal(typeof s.slug, 'string')
    assert.notEqual(s.description, undefined)
  }
})

test('GET /api/public/about returns every About page block', async () => {
  const r = await req('GET', '/public/about')
  assert.equal(r.status, 200)
  assert.ok(r.data.intro?.title, 'intro.title')
  assert.ok(Array.isArray(r.data.stats?.items), 'stats.items')
  assert.ok(Array.isArray(r.data.philosophy?.items), 'philosophy.items')
  assert.ok(Array.isArray(r.data.why?.bullets), 'why.bullets')
  assert.ok(Array.isArray(r.data.team?.items), 'team.items')
  assert.ok(Array.isArray(r.data.history?.items), 'history.items')
  assert.ok(r.data.cta?.title, 'cta.title')
  assert.ok(r.data.history.items.every((m) => m.year && m.title), 'milestone shape')
})

test('public service endpoints incl. 404 for unknown slug', async () => {
  const list = await req('GET', '/public/services')
  assert.equal(list.status, 200)
  assert.ok(list.data.items.length > 0)

  const slug = list.data.items[0].slug
  const one = await req('GET', `/public/services/${slug}`)
  assert.equal(one.status, 200)
  assert.equal(one.data.slug, slug)

  const missing = await req('GET', '/public/services/no-such-slug-xyz')
  assert.equal(missing.status, 404)
  assert.equal(missing.data.error.code, 'NOT_FOUND')
})

test('public case-studies and blog endpoints incl. 404', async () => {
  const cases = await req('GET', '/public/case-studies')
  assert.equal(cases.status, 200)
  assert.ok(cases.data.items.length > 0)

  const posts = await req('GET', '/public/blog-posts')
  assert.equal(posts.status, 200)
  assert.ok(posts.data.items.length > 0)

  const slug = posts.data.items[0].slug
  const one = await req('GET', `/public/blog-posts/${slug}`)
  assert.equal(one.status, 200)
  assert.notEqual(one.data.body, undefined)
  assert.ok(one.data.date, 'formatted date')

  const missing = await req('GET', '/public/blog-posts/nope-xyz')
  assert.equal(missing.status, 404)
})

test('public cases: list with categories, detail, 404', async () => {
  const list = await req('GET', '/public/cases')
  assert.equal(list.status, 200)
  assert.ok(Array.isArray(list.data.categories) && Array.isArray(list.data.items))
  assert.ok(list.data.categories.every((c) => c.name && c.slug && typeof c.count === 'number'), 'category shape')
  assert.ok(list.data.items.every((c) => c.title && c.slug && Array.isArray(c.categories)), 'item shape')
  if (list.data.items.length) {
    const one = await req('GET', `/public/cases/${list.data.items[0].slug}`)
    assert.equal(one.status, 200)
    assert.ok(Array.isArray(one.data.challenges) && Array.isArray(one.data.approach))
  }
  const missing = await req('GET', '/public/cases/nope-xyz')
  assert.equal(missing.status, 404)
})

test('POST /api/public/contact validates input', async () => {
  const okRes = await req('POST', '/public/contact', {
    body: { name: 'QA Tester', email: 'qa@example.com', message: 'Hello from tests', consent: true },
  })
  assert.equal(okRes.status, 201)
  assert.equal(okRes.data.ok, true)

  const bad = await req('POST', '/public/contact', { body: { name: '', email: 'bad', message: '' } })
  assert.equal(bad.status, 400)
  assert.equal(bad.data.error.code, 'VALIDATION_ERROR')

  const missing = await req('POST', '/public/contact', { body: { name: 'Only name' } })
  assert.equal(missing.status, 400)

  const noConsent = await req('POST', '/public/contact', { body: { name: 'QA', email: 'qa@example.com', message: 'Hi' } })
  assert.equal(noConsent.status, 400, 'privacy consent is required')

  const page = await req('GET', '/public/contact-page')
  assert.equal(page.status, 200)
  assert.ok(page.data.eyebrow && page.data.title && page.data.formTitle, 'contact page texts have defaults')
})

// ---------------------------------------------------------------------- auth

test('login with valid credentials returns a session cookie', async () => {
  const r = await req('POST', '/auth/login', { body: { email: ADMIN_EMAIL, password: ADMIN_PASSWORD } })
  assert.equal(r.status, 200, JSON.stringify(r.data))
  assert.ok(r.token, 'set-cookie token')
  assert.equal(r.data.user.email, ADMIN_EMAIL)
  assert.equal(r.data.user.role, 'ADMIN')
  assert.ok(!('passwordHash' in r.data.user), 'no password hash leaked')
  adminToken = r.token
})

test('login rejects wrong password, unknown email and invalid input', async () => {
  const wrongPw = await req('POST', '/auth/login', { body: { email: ADMIN_EMAIL, password: 'wrong-password-123' } })
  assert.equal(wrongPw.status, 401)
  assert.equal(wrongPw.data.error.code, 'INVALID_CREDENTIALS')

  const unknown = await req('POST', '/auth/login', { body: { email: 'nobody@example.com', password: 'whatever123' } })
  assert.equal(unknown.status, 401)
  assert.equal(unknown.data.error.code, 'INVALID_CREDENTIALS')

  const empty = await req('POST', '/auth/login', { body: { email: '', password: '' } })
  assert.equal(empty.status, 400)

  const badEmail = await req('POST', '/auth/login', { body: { email: 'not-an-email', password: 'x' } })
  assert.equal(badEmail.status, 400)

  const wrongTypes = await req('POST', '/auth/login', { body: { email: 123, password: true } })
  assert.equal(wrongTypes.status, 400)

  const noBody = await req('POST', '/auth/login')
  assert.equal(noBody.status, 400)
})

test('passwords are stored as bcrypt hashes, never plaintext', async () => {
  const user = await prisma.user.findUnique({ where: { email: ADMIN_EMAIL } })
  assert.ok(user, 'admin exists')
  assert.match(user.passwordHash, /^\$2[aby]\$\d{2}\$/, 'bcrypt prefix')
  assert.notEqual(user.passwordHash, ADMIN_PASSWORD, 'not plaintext')
})

test('GET /api/auth/me works with a token and fails without one', async () => {
  const withToken = await req('GET', '/auth/me', { token: adminToken })
  assert.equal(withToken.status, 200)
  assert.equal(withToken.data.user.email, ADMIN_EMAIL)

  const without = await req('GET', '/auth/me')
  assert.equal(without.status, 401)
  assert.equal(without.data.error.code, 'UNAUTHENTICATED')

  const invalid = await req('GET', '/auth/me', { token: 'invalid.token.here' })
  assert.equal(invalid.status, 401)

  const garbage = await req('GET', '/auth/me', { token: 'garbage' })
  assert.equal(garbage.status, 401)

  const forged = await req('GET', '/auth/me', {
    token: Buffer.from(JSON.stringify({ sub: 'x', role: 'ADMIN' })).toString('base64url') + '.eyJhIjoxfQ.sig',
  })
  assert.equal(forged.status, 401, 'forged token rejected')
})

test('logout clears the session cookie', async () => {
  const r = await req('POST', '/auth/logout')
  assert.equal(r.status, 204)
})

// ------------------------------------------------------------ auth guard

for (const [method, path, body] of [
  ['GET', '/admin/services'],
  ['GET', '/admin/dashboard'],
  ['GET', '/admin/media'],
  ['GET', '/admin/messages'],
  ['GET', '/admin/sections/hero'],
  ['GET', '/admin/settings/general'],
  ['POST', '/admin/services', { title: 'x', slug: 'x', description: 'x' }],
  ['DELETE', '/admin/services/anything'],
]) {
  test(`unauthenticated ${method} ${path} -> 401`, async () => {
    const r = await req(method, path, { body })
    assert.equal(r.status, 401)
  })
}

// ---------------------------------------------------------------- dashboard

test('GET /api/admin/dashboard counts every module', async () => {
  const r = await req('GET', '/admin/dashboard', { token: adminToken })
  assert.equal(r.status, 200)
  for (const key of ['services', 'hero-slides', 'trust-indicators', 'benefits', 'case-studies', 'partners', 'blog-posts', 'nav-items', 'team-members', 'milestones']) {
    assert.equal(typeof r.data[key], 'number', `${key} count`)
  }
})

// -------------------------------------------------------- services CRUD

test('services CRUD lifecycle: create, read, update, delete', async () => {
  const before = await req('GET', '/admin/services?pageSize=100', { token: adminToken })
  assert.equal(before.status, 200)
  const beforeTotal = before.data.total

  // create
  const created = await req('POST', '/admin/services', {
    token: adminToken,
    body: { title: 'QA Test Service', slug: 'qa-test-service', description: 'Created by tests', image: null, published: true },
  })
  assert.equal(created.status, 201, JSON.stringify(created.data))
  const id = created.data.id

  // duplicate slug -> 409
  const dup = await req('POST', '/admin/services', {
    token: adminToken,
    body: { title: 'Dup', slug: 'qa-test-service', description: 'dup' },
  })
  assert.equal(dup.status, 409)

  // invalid data -> 400
  const invalid = await req('POST', '/admin/services', {
    token: adminToken,
    body: { title: '', slug: 'Bad Slug', description: '' },
  })
  assert.equal(invalid.status, 400)
  assert.equal(invalid.data.error.code, 'VALIDATION_ERROR')

  // missing fields -> 400
  const missing = await req('POST', '/admin/services', { token: adminToken, body: { title: 'Only title' } })
  assert.equal(missing.status, 400)

  // wrong types -> 400
  const wrongTypes = await req('POST', '/admin/services', {
    token: adminToken,
    body: { title: 123, slug: true, description: {} },
  })
  assert.equal(wrongTypes.status, 400)

  // mass assignment: extra id/createdAt must be stripped by validation
  const mass = await req('POST', '/admin/services', {
    token: adminToken,
    body: { title: 'Mass', slug: 'qa-mass-assign', description: 'x', id: 'injected-id', createdAt: '2000-01-01' },
  })
  assert.equal(mass.status, 201)
  assert.notEqual(mass.data.id, 'injected-id', 'id not taken from input')
  await req('DELETE', `/admin/services/${mass.data.id}`, { token: adminToken })

  // read
  const read = await req('GET', `/admin/services/${id}`, { token: adminToken })
  assert.equal(read.status, 200)
  assert.equal(read.data.title, 'QA Test Service')

  // update
  const patched = await req('PATCH', `/admin/services/${id}`, {
    token: adminToken,
    body: { title: 'QA Test Service Updated' },
  })
  assert.equal(patched.status, 200)
  assert.equal(patched.data.title, 'QA Test Service Updated')

  const badPatch = await req('PATCH', `/admin/services/${id}`, { token: adminToken, body: { slug: 'INVALID SLUG' } })
  assert.equal(badPatch.status, 400)

  // not found cases
  assert.equal((await req('GET', '/admin/services/nonexistent-id', { token: adminToken })).status, 404)
  assert.equal((await req('PATCH', '/admin/services/nonexistent-id', { token: adminToken, body: { title: 'x' } })).status, 404)
  assert.equal((await req('DELETE', '/admin/services/nonexistent-id', { token: adminToken })).status, 404)

  // search + pagination validation
  const search = await req('GET', '/admin/services?q=QA+Test', { token: adminToken })
  assert.equal(search.status, 200)
  assert.ok(search.data.items.every((i) => /qa test/i.test(i.title)))
  assert.equal((await req('GET', '/admin/services?page=0', { token: adminToken })).status, 400)
  assert.equal((await req('GET', '/admin/services?pageSize=9999', { token: adminToken })).status, 400)
  assert.equal((await req('GET', '/admin/services?published=false', { token: adminToken })).status, 200)

  // delete + verify gone + totals restored
  const del = await req('DELETE', `/admin/services/${id}`, { token: adminToken })
  assert.equal(del.status, 204)
  assert.equal((await req('GET', `/admin/services/${id}`, { token: adminToken })).status, 404)
  const after = await req('GET', '/admin/services?pageSize=100', { token: adminToken })
  assert.equal(after.data.total, beforeTotal, 'total restored after CRUD')
})

// --------------------------------------------------- remaining modules smoke

const smokeModules = [
  ['hero-slides', { image: 'https://example.com/qa-hero.jpg', alt: 'QA hero' }],
  ['trust-indicators', { icon: 'star', text: 'QA smoke' }],
  ['target-clients', { title: 'QA client', description: 'desc', icon: 'user' }],
  ['benefits', { title: 'QA benefit', description: 'desc' }],
  ['stats', { value: '99%', label: 'QA stat' }],
  ['case-studies', { headline: 'QA case', description: 'desc', clientName: 'QA', clientRole: 'Tester' }],
  ['partners', { name: 'QA partner', url: null }],
  ['blog-posts', { title: 'QA post', slug: 'qa-post-test', category: 'News' }],
  ['social-links', { platform: 'QA', url: 'https://example.com' }],
  ['nav-items', { label: 'QA Nav', href: '/qa-nav' }],
  ['case-categories', { name: 'QA category', slug: 'qa-category-test' }],
  ['team-members', { name: 'QA person', role: 'Tester', photo: null }],
  ['milestones', { year: '2099', title: 'QA milestone', body: 'First paragraph.\n\nSecond paragraph.' }],
  ['cases', { title: 'QA case study', slug: 'qa-case-study-test', description: 'desc', categoryIds: [], challenges: [{ heading: 'h', body: 'b' }] }],
]

for (const [mod, payload] of smokeModules) {
  test(`${mod}: create, patch published, delete`, async () => {
    const created = await req('POST', `/admin/${mod}`, { token: adminToken, body: payload })
    assert.equal(created.status, 201, JSON.stringify(created.data))
    const id = created.data.id

    const patched = await req('PATCH', `/admin/${mod}/${id}`, { token: adminToken, body: { published: false } })
    assert.equal(patched.status, 200)
    assert.equal(patched.data.published, false)

    const deleted = await req('DELETE', `/admin/${mod}/${id}`, { token: adminToken })
    assert.equal(deleted.status, 204)
    assert.equal((await req('GET', `/admin/${mod}/${id}`, { token: adminToken })).status, 404)
  })
}

// ------------------------------------------------------------- hero slides

test('hero-slides: maksimal 5, tampil berurutan di /public/home', async () => {
  const made = []
  try {
    const before = (await req('GET', '/admin/hero-slides?pageSize=100', { token: adminToken })).data.total
    for (let i = before; i < 5; i++) {
      const r = await req('POST', '/admin/hero-slides', { token: adminToken, body: { image: `https://example.com/qa-${i}.jpg` } })
      assert.equal(r.status, 201, JSON.stringify(r.data))
      made.push(r.data.id)
    }
    const sixth = await req('POST', '/admin/hero-slides', { token: adminToken, body: { image: 'https://example.com/qa-6.jpg' } })
    assert.equal(sixth.status, 400)
    assert.equal(sixth.data.error.code, 'LIMIT_REACHED')

    const home = await req('GET', '/public/home')
    assert.equal(home.data.hero.slides.length, 5)
    assert.ok(home.data.hero.slides.every((x) => x.image && typeof x.alt === 'string'))

    const bad = await req('POST', '/admin/hero-slides', { token: adminToken, body: { image: '' } })
    assert.equal(bad.status, 400)
  } finally {
    for (const id of made) await req('DELETE', `/admin/hero-slides/${id}`, { token: adminToken })
  }
})

// ------------------------------------------------------- sections & settings

test('sections: list, get, put roundtrip, validation', async () => {
  const list = await req('GET', '/admin/sections', { token: adminToken })
  assert.equal(list.status, 200)
  assert.ok(Array.isArray(list.data) && list.data.length > 0)

  const hero = await req('GET', '/admin/sections/hero', { token: adminToken })
  assert.equal(hero.status, 200)
  assert.equal(hero.data.key, 'hero')

  const invalidKey = await req('GET', '/admin/sections/invalid-key', { token: adminToken })
  assert.equal(invalidKey.status, 400)

  // Roundtrip: save the exact content that is already there (no data change).
  const saved = await req('PUT', '/admin/sections/hero', {
    token: adminToken,
    body: { content: hero.data.content, published: hero.data.published },
  })
  assert.equal(saved.status, 200)
  assert.deepEqual(saved.data.content, hero.data.content)

  const badContent = await req('PUT', '/admin/sections/hero', { token: adminToken, body: { content: 'not-an-object' } })
  assert.equal(badContent.status, 400)

  const badKey = await req('PUT', '/admin/sections/nope', { token: adminToken, body: { content: {} } })
  assert.equal(badKey.status, 400)
})

test('settings: get, put roundtrip, validation', async () => {
  const gen = await req('GET', '/admin/settings/general', { token: adminToken })
  assert.equal(gen.status, 200)

  const saved = await req('PUT', '/admin/settings/general', { token: adminToken, body: { value: gen.data.value } })
  assert.equal(saved.status, 200)
  assert.deepEqual(saved.data.value, gen.data.value)

  const bad = await req('PUT', '/admin/settings/general', { token: adminToken, body: { value: 'str' } })
  assert.equal(bad.status, 400)
})

// ---------------------------------------------------------------- media

const PNG = Buffer.from(
  'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==',
  'base64',
)

const upload = (token, filename, content, type) => {
  const fd = new FormData()
  fd.append('file', new Blob([content], { type }), filename)
  return req('POST', '/admin/media', { token, raw: fd })
}

test('media: upload valid png, serve it, list it, delete it (record + file)', async () => {
  const created = await upload(adminToken, 'test-image.png', PNG, 'image/png')
  assert.equal(created.status, 201, JSON.stringify(created.data))
  assert.ok(created.data.path.startsWith('/uploads/'))
  assert.ok(created.data.path.endsWith('.webp'), 'converted to webp')
  assert.equal(created.data.mimeType, 'image/webp')
  assert.equal(created.data.filename, 'test-image.webp')
  const id = created.data.id
  const url = new URL(created.data.path, base.replace(/\/api$/, '')).toString()

  const file = await fetch(url)
  assert.equal(file.status, 200)
  assert.match(file.headers.get('content-type') ?? '', /image/)

  const list = await req('GET', '/admin/media', { token: adminToken })
  assert.equal(list.status, 200)
  assert.ok(list.data.items.some((m) => m.id === id))

  const deleted = await req('DELETE', `/admin/media/${id}`, { token: adminToken })
  assert.equal(deleted.status, 204)

  const goneFile = await fetch(url)
  assert.equal(goneFile.status, 404, 'physical file removed')
  const goneRecord = await req('GET', `/admin/media/${id}`, { token: adminToken })
  assert.ok(goneRecord.status === 404 || goneRecord.status === 500, 'record removed')
})

test('media: rejects non-image files, oversized files and missing files', async () => {
  const txt = await upload(adminToken, 'evil.txt', Buffer.from('hello'), 'text/plain')
  assert.equal(txt.status, 400)

  const fakeExt = await upload(adminToken, 'fake.png', Buffer.from('not a png'), 'text/plain')
  assert.equal(fakeExt.status, 400)

  const big = await upload(adminToken, 'big.png', Buffer.alloc(2 * 1024 * 1024 + 1, 1), 'image/png')
  assert.equal(big.status, 400)
  assert.equal(big.data.error.code, 'UPLOAD_ERROR')
  assert.match(big.data.error.message, /2 MB/)

  const corrupt = await upload(adminToken, 'corrupt.png', Buffer.from('not really a png'), 'image/png')
  assert.equal(corrupt.status, 400)
  assert.equal(corrupt.data.error.code, 'INVALID_FILE')

  const fd = new FormData()
  const none = await req('POST', '/admin/media', { token: adminToken, raw: fd })
  assert.equal(none.status, 400)
  assert.equal(none.data.error.code, 'NO_FILE')
})

test('contact: message is stored and can be read, marked and deleted from admin', async () => {
  const text = `stored-message-${Date.now()}`
  const sent = await req('POST', '/public/contact', { body: { name: 'QA Sender', email: 'qa@example.com', phone: '+1 555 0100', company: 'QA Co', message: text, consent: true } })
  assert.equal(sent.status, 201)

  const list = await req('GET', '/admin/messages', { token: adminToken })
  assert.equal(list.status, 200)
  assert.equal(typeof list.data.unread, 'number')
  const row = list.data.items.find((m) => m.message === text)
  assert.ok(row, 'message saved')
  assert.equal(row.read, false)
  assert.equal(row.email, 'qa@example.com')
  assert.equal(row.phone, '+1 555 0100')
  assert.equal(row.company, 'QA Co')

  const marked = await req('PATCH', `/admin/messages/${row.id}`, { token: adminToken, body: { read: true } })
  assert.equal(marked.status, 200)
  assert.equal(marked.data.read, true)

  const badPatch = await req('PATCH', `/admin/messages/${row.id}`, { token: adminToken, body: { read: 'yes' } })
  assert.equal(badPatch.status, 400)

  const deleted = await req('DELETE', `/admin/messages/${row.id}`, { token: adminToken })
  assert.equal(deleted.status, 204)
  const after = await req('GET', '/admin/messages', { token: adminToken })
  assert.ok(!after.data.items.some((m) => m.id === row.id))
})

test('media: delete with traversal-style id cannot escape the table', async () => {
  const r = await req('DELETE', '/admin/media/..%2F..%2Fpackage.json', { token: adminToken })
  assert.ok([400, 404].includes(r.status), `unexpected status ${r.status}`)
})

// ---------------------------------------------------------------- reorder

test('reorder: benefits order changes and can be restored', async () => {
  const list = await req('GET', '/admin/benefits?pageSize=100', { token: adminToken })
  const ids = list.data.items.map((i) => i.id)
  assert.ok(ids.length >= 2, 'need at least two benefits')

  const reversed = [...ids].reverse()
  const reordered = await req('POST', '/admin/benefits/reorder', { token: adminToken, body: { ids: reversed } })
  assert.equal(reordered.status, 200)

  const check = await req('GET', '/admin/benefits?pageSize=100', { token: adminToken })
  assert.deepEqual(check.data.items.map((i) => i.id), reversed)

  await req('POST', '/admin/benefits/reorder', { token: adminToken, body: { ids } })
  const restored = await req('GET', '/admin/benefits?pageSize=100', { token: adminToken })
  assert.deepEqual(restored.data.items.map((i) => i.id), ids)

  const empty = await req('POST', '/admin/benefits/reorder', { token: adminToken, body: { ids: [] } })
  assert.equal(empty.status, 400)
})

// ---------------------------------------------------------------- security

test('SQL injection attempt through search is handled safely', async () => {
  const r = await req('GET', `/admin/services?q=${encodeURIComponent("'; DROP TABLE users;--")}`, { token: adminToken })
  assert.equal(r.status, 200)
  const health = await req('GET', '/health')
  assert.equal(health.status, 200, 'users table still alive')
  const count = await prisma.user.count()
  assert.ok(count >= 1, 'admin still exists')
})

test('error responses never leak stack traces, hashes or tokens', async () => {
  const weird = await req('GET', '/admin/services/%22%20OR%201%3D1--', { token: adminToken })
  assert.ok([400, 404, 500].includes(weird.status))
  const raw = JSON.stringify(weird.data ?? {})
  assert.ok(!/stack|passwordHash|jwt|SELECT|prisma/i.test(raw), `leaked: ${raw}`)

  const zod = await req('POST', '/admin/services', { token: adminToken, body: { bad: true } })
  const zodRaw = JSON.stringify(zod.data ?? {})
  assert.ok(!/passwordHash|jwt|SELECT/i.test(zodRaw))
})

test('CORS only allows the configured origin', async () => {
  const foreign = await fetch(`${base}/public/home`, { headers: { Origin: 'http://evil.example' } })
  assert.notEqual(foreign.headers.get('access-control-allow-origin'), 'http://evil.example')

  const allowed = await fetch(`${base}/public/home`, { headers: { Origin: 'http://localhost:5173' } })
  assert.equal(allowed.headers.get('access-control-allow-origin'), 'http://localhost:5173')
})

test('JSON body larger than 1 MB is rejected', async () => {
  const big = JSON.stringify({ title: 'x'.repeat(2 * 1024 * 1024), slug: 'big', description: 'y' })
  const r = await fetch(`${base}/admin/services`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Cookie: `token=${adminToken}` },
    body: big,
  })
  assert.equal(r.status, 413)
})

// NOTE: rate limiting must stay the LAST login test — it counts every
// POST /api/auth/login this process made (7 above + 4 here = the 11th gets 429).
test('login rate limit kicks in after 10 attempts per window', async () => {
  let limited = null
  for (let i = 0; i < 5; i++) {
    const r = await req('POST', '/auth/login', { body: { email: ADMIN_EMAIL, password: 'definitely-wrong-pw' } })
    if (r.status === 429) { limited = { attempt: i + 1, r }; break }
  }
  assert.ok(limited, 'expected a 429 within 5 attempts')
  assert.equal(limited.r.data.error.code, 'RATE_LIMITED')
  assert.equal(limited.attempt, 4, '7 earlier login hits + 4 = 11th request is blocked')
})