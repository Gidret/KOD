const rooms = [
    {
        image: 'gallery-wide',
        alt: 'Выставочный зал с бордовыми занавесями и живописью',
        description: 'Пространство для выставок, художественных инсталляций и междисциплинарных проектов.',
    },
    {
        image: 'lecture-room',
        alt: 'Лекторий с бордовыми креслами и экраном',
        description: 'Встречи с художниками, исследователями и экспертами в области культуры.',
    },
    {
        image: 'workshop',
        alt: 'Мастерская со столами, гончарным кругом и полками с керамикой',
        description: 'Пространство для практических занятий и художественных экспериментов.',
    },
    {
        image: 'installation',
        alt: 'Инсталляция из синих полотен',
        description: 'Место для встреч, общения и знакомства с современным искусством.',
    },
]

class SpaceGallery {
    selectors = {
        root: '[data-js-space]',
        nav: '[data-js-space-nav]',
        image: '[data-js-space-image]',
        count: '[data-js-space-count]',
        panel: '[data-js-space-panel]',
        name: '[data-js-space-name]',
        description: '[data-js-space-description]',
        stats: '[data-js-space-stats]',
        tab: '[data-space]',
        step: '[data-space-step]',
    }

    activeIndex = 0

    constructor() {
        this.root = document.querySelector(this.selectors.root)
        if (!this.root) return

        this.nav = this.root.querySelector(this.selectors.nav)
        this.image = this.root.querySelector(this.selectors.image)
        this.count = this.root.querySelector(this.selectors.count)
        this.panel = this.root.querySelector(this.selectors.panel)
        this.name = this.root.querySelector(this.selectors.name)
        this.description = this.root.querySelector(this.selectors.description)
        this.stats = this.root.querySelector(this.selectors.stats)
        this.tabs = this.root.querySelectorAll(this.selectors.tab)
        this.bindEvents()
    }

    selectRoom(index, focusTab = false) {
        this.activeIndex = (index + rooms.length) % rooms.length
        const { image, alt, description } = rooms[this.activeIndex]
        const activeTab = this.tabs[this.activeIndex]
        const showStats = this.activeIndex === 0

        this.tabs.forEach((tab) => {
            tab.setAttribute('aria-selected', String(tab === activeTab))
            tab.tabIndex = tab === activeTab ? 0 : -1
        })
        this.image.src = `media/web/${image}.webp`
        this.image.alt = alt
        this.image.dataset.room = image === 'installation' ? 'public' : ''
        this.count.textContent = String(this.activeIndex + 1).padStart(2, '0')
        this.name.textContent = activeTab.textContent
        this.description.textContent = description
        this.panel.setAttribute('aria-labelledby', activeTab.id)
        this.stats.hidden = !showStats
        this.nav.classList.toggle('is-alternate', !showStats)
        this.panel.classList.toggle('is-simple', !showStats)

        if (focusTab) activeTab.focus()
    }

    onTabKeyDown = (event) => {
        const index = Number(event.currentTarget.dataset.space)
        const indices = {
            ArrowLeft: index - 1,
            ArrowRight: index + 1,
            Home: 0,
            End: rooms.length - 1,
        }

        if (!Object.hasOwn(indices, event.key)) return
        event.preventDefault()
        this.selectRoom(indices[event.key], true)
    }

    bindEvents() {
        this.tabs.forEach((tab) => {
            tab.addEventListener('click', () => this.selectRoom(Number(tab.dataset.space)))
            tab.addEventListener('keydown', this.onTabKeyDown)
        })
        this.root.querySelectorAll(this.selectors.step).forEach((button) => {
            button.addEventListener('click', () => this.selectRoom(this.activeIndex + Number(button.dataset.spaceStep)))
        })
    }
}

export default SpaceGallery
