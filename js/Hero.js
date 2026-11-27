const slides = [
    {
        image: 'hero',
        alt: 'Античная скульптура в коллаже с вышивкой, керамикой и архитектурой',
    },
    {
        image: 'gallery-wide',
        alt: 'Выставочный зал с бордовыми занавесями и живописью',
    },
    {
        image: 'pottery',
        alt: 'Мастер формует глиняную чашу на гончарном круге',
    },
]

class Hero {
    selectors = {
        art: '[data-js-hero-art]',
        button: '[data-hero]',
    }

    constructor() {
        this.art = document.querySelector(this.selectors.art)
        if (!this.art) return

        this.image = this.art.querySelector('img')
        this.buttons = document.querySelectorAll(this.selectors.button)
        this.bindEvents()
    }

    selectSlide(index, activeButton) {
        const { image, alt } = slides[index]
        this.art.dataset.slide = index === 0 ? 'original' : 'alternate'
        this.image.src = `media/web/${image}.webp`
        this.image.alt = alt
        this.buttons.forEach((button) => {
            button.setAttribute('aria-pressed', String(button === activeButton))
        })
    }

    bindEvents() {
        this.buttons.forEach((button) => {
            button.addEventListener('click', () => this.selectSlide(Number(button.dataset.hero), button))
        })
    }
}

export default Hero
