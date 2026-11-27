class Header {
    selectors = {
        root: '[data-js-header]',
        menu: '[data-js-header-menu]',
        toggle: '[data-js-header-toggle]',
    }

    constructor() {
        this.root = document.querySelector(this.selectors.root)
        if (!this.root) return

        this.menu = this.root.querySelector(this.selectors.menu)
        this.toggle = this.root.querySelector(this.selectors.toggle)
        this.bindEvents()
    }

    setMenu(open) {
        this.menu.hidden = !open
        this.toggle.setAttribute('aria-expanded', String(open))
        this.toggle.setAttribute('aria-label', open ? 'Закрыть меню' : 'Открыть меню')
    }

    onToggle = () => this.setMenu(this.menu.hidden)

    onMenuClick = (event) => {
        const link = event.target.closest('a')
        if (!link) return

        this.setMenu(false)
        const section = document.getElementById(link.hash.slice(1))
        if (section) {
            section.tabIndex = -1
            section.focus({ preventScroll: true })
        }
    }

    onOutsideClick = (event) => {
        if (!this.menu.hidden && !this.menu.contains(event.target) && !this.toggle.contains(event.target)) {
            this.setMenu(false)
        }
    }

    onKeyDown = (event) => {
        if (event.key === 'Escape' && !this.menu.hidden) {
            this.setMenu(false)
            this.toggle.focus()
        }
    }

    bindEvents() {
        this.toggle.addEventListener('click', this.onToggle)
        this.menu.addEventListener('click', this.onMenuClick)
        document.addEventListener('click', this.onOutsideClick)
        document.addEventListener('keydown', this.onKeyDown)
    }
}

export default Header
