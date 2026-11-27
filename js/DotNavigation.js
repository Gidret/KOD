/**
 * DotNavigation — vertical line-based scroll indicator & navigation.
 *
 * Discovers <section> elements inside <main> (including the hero without
 * an id) plus the <footer>, generates a fixed column of horizontal bars,
 * highlights the current section via IntersectionObserver + a scroll-end
 * guard for the footer, and scrolls smoothly on click.
 */
export default class DotNavigation {
  constructor() {
    /** @type {HTMLElement[]} */
    this.sections = this._collectSections()
    if (this.sections.length === 0) return

    /** @type {HTMLElement|null} */
    this.nav = null
    /** @type {Map<string, HTMLElement>} key → button */
    this.dots = new Map()
    /** @type {string|null} */
    this.activeId = null
    /** @type {HTMLElement|null} */
    this.footer = document.querySelector('footer.footer')

    this._build()
    this._observe()
    this._watchScrollEnd()
  }

  /* ── Collect tracked blocks ────────────────── */
  _collectSections() {
    const sections = []

    // 1. Hero — first <section> inside <main> (may lack an id)
    const hero = document.querySelector('main > section:first-of-type')
    if (hero) {
      if (!hero.id) hero.id = 'hero'
      sections.push(hero)
    }

    // 2. All named sections
    document.querySelectorAll('main > section[id]').forEach((s) => {
      if (!sections.includes(s)) sections.push(s)
    })

    // 3. Footer
    const footer = document.querySelector('footer.footer')
    if (footer) {
      if (!footer.id) footer.id = 'site-footer'
      sections.push(footer)
    }

    return sections
  }

  /* ── Build the DOM ─────────────────────────── */
  _build() {
    const ul = document.createElement('ul')
    ul.className = 'dot-nav'
    ul.setAttribute('aria-label', 'Навигация по секциям')

    this.sections.forEach((section) => {
      const li = document.createElement('li')
      li.className = 'dot-nav__item'

      const btn = document.createElement('button')
      btn.className = 'dot-nav__link'
      btn.type = 'button'
      btn.dataset.target = section.id

      // Accessible label: heading text, aria-label, or id
      const heading = section.querySelector('h1, h2')
      const ariaLabel = section.getAttribute('aria-label')
      const label = heading
        ? heading.textContent.trim().split('\n')[0]
        : ariaLabel || section.id
      btn.setAttribute('aria-label', label)

      btn.addEventListener('click', () => this._scrollTo(section))

      li.appendChild(btn)
      ul.appendChild(li)
      this.dots.set(section.id, btn)
    })

    document.body.appendChild(ul)
    this.nav = ul
  }

  /* ── IntersectionObserver ──────────────────── */
  _observe() {
    /** @type {Map<string, IntersectionObserverEntry>} */
    const visible = new Map()

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            visible.set(entry.target.id, entry)
          } else {
            visible.delete(entry.target.id)
          }
        })
        this._pickActive(visible)
      },
      {
        rootMargin: '-20% 0px -20% 0px',
        threshold: 0,
      }
    )

    this.sections.forEach((s) => observer.observe(s))
  }

  /**
   * Among all currently visible sections choose the one whose centre
   * is nearest to the viewport centre.
   */
  _pickActive(visible) {
    if (visible.size === 0) return

    const viewportMid = window.innerHeight / 2
    let best = null
    let bestDist = Infinity

    visible.forEach((entry) => {
      const rect = entry.target.getBoundingClientRect()
      const sectionMid = rect.top + rect.height / 2
      const dist = Math.abs(sectionMid - viewportMid)
      if (dist < bestDist) {
        bestDist = dist
        best = entry.target.id
      }
    })

    if (best && best !== this.activeId) {
      this._setActive(best)
    }
  }

  /* ── Scroll-end guard for footer ───────────── */
  _watchScrollEnd() {
    if (!this.footer) return
    const footerId = this.footer.id

    const check = () => {
      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 20
      if (atBottom && this.activeId !== footerId) {
        this._setActive(footerId)
      }
    }

    window.addEventListener('scroll', check, { passive: true })
    // Initial check (page may already be at the bottom)
    check()
  }

  _setActive(id) {
    if (this.activeId && this.dots.has(this.activeId)) {
      this.dots.get(this.activeId).classList.remove('is-active')
    }

    this.activeId = id
    const dot = this.dots.get(id)
    if (dot) dot.classList.add('is-active')
  }

  /* ── Smooth scroll ─────────────────────────── */
  _scrollTo(section) {
    section.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }
}
