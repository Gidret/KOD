class EventFilter {
    selectors = {
        root: '[data-js-events]',
        list: '[data-js-events-list]',
        empty: '[data-js-events-empty]',
        status: '[data-js-events-status]',
        button: '[data-filter]',
        card: '[data-category]',
        reset: '[data-filter-reset]',
        link: '[data-filter-link]',
    }

    constructor() {
        this.root = document.querySelector(this.selectors.root)
        if (!this.root) return

        this.list = this.root.querySelector(this.selectors.list)
        this.empty = this.root.querySelector(this.selectors.empty)
        this.status = this.root.querySelector(this.selectors.status)
        this.buttons = [...this.root.querySelectorAll(this.selectors.button)]
        this.cards = [...this.list.querySelectorAll(this.selectors.card)]
        this.bindEvents()
    }

    selectCategory(category) {
        this.buttons.forEach((button) => {
            button.setAttribute('aria-pressed', String(button.dataset.filter === category))
        })
        this.list.classList.toggle('is-filtered', category !== 'all')
        this.cards.forEach((card) => {
            card.hidden = category !== 'all' && card.dataset.category !== category
        })
        const count = this.cards.filter((card) => !card.hidden).length
        this.empty.hidden = count !== 0
        this.status.textContent = count ? `Найдено: ${count}.` : ''
    }

    onReset = () => {
        this.selectCategory('all')
        this.list.focus({ preventScroll: true })
    }

    onCategoryLink = (event) => {
        const category = event.currentTarget.dataset.filterLink
        this.selectCategory(category)
        this.buttons.find((button) => button.dataset.filter === category)?.focus({ preventScroll: true })
    }

    bindEvents() {
        this.buttons.forEach((button) => {
            button.addEventListener('click', () => this.selectCategory(button.dataset.filter))
        })
        this.root.querySelector(this.selectors.reset).addEventListener('click', this.onReset)
        document.querySelectorAll(this.selectors.link).forEach((link) => {
            link.addEventListener('click', this.onCategoryLink)
        })
    }
}

export default EventFilter
