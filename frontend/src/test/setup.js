import '@testing-library/jest-dom/vitest'

// jsdom lacks the browser APIs the app relies on (GSAP, reveal, carousels).
// prefers-reduced-motion reports "reduce" so animation hooks take their
// no-op path — deterministic unit tests; real animation paths are E2E-tested.
if (!window.matchMedia) {
  window.matchMedia = (query) => ({
    matches: /prefers-reduced-motion/.test(query),
    media: query,
    onchange: null,
    addEventListener() {},
    removeEventListener() {},
    addListener() {},
    removeListener() {},
    dispatchEvent: () => false,
  })
}
if (!window.ResizeObserver) {
  window.ResizeObserver = class {
    observe() {}
    unobserve() {}
    disconnect() {}
  }
}
if (!window.IntersectionObserver) {
  window.IntersectionObserver = class {
    observe() {}
    unobserve() {}
    disconnect() {}
    takeRecords() { return [] }
  }
}
window.scrollTo = () => {}
Element.prototype.scrollBy ??= () => {}
