const eventDetails = {
    exhibition: ['Русский орнамент', 'Выставка, 12.04–30.06. Орнамент в керамике, текстиле и других предметах культуры.'],
    lecture: ['Искусство и город', 'Лекция, 21.05 в 19:00. Разговор о том, как искусство меняет восприятие городского пространства.'],
    workshop: ['Керамика: от формы к смыслу', 'Мастер-класс, 27.05 в 14:00. Практическое занятие по работе с глиной.'],
}

const info = {
    projects: ['Творческие проекты', 'По вопросам коллабораций, резиденций и междисциплинарных проектов напишите команде центра.'],
    research: ['Исследования', 'Центр работает с культурным наследием и современными художественными практиками. Предложения об исследовательском сотрудничестве можно направить по электронной почте.'],
    collection: ['Коллекция «Культурный код»', 'В коллекции — шопер, платок, блокнот и значки. Онлайн-магазин пока недоступен. Наличие можно уточнить по электронной почте.'],
    telegram: ['Telegram', 'Ссылка на канал центра пока недоступна.'],
    vk: ['VK', 'Ссылка на страницу центра пока недоступна.'],
    identity: ['Визуальная идентичность', 'Геометрический знак, бордовый и синий цвета и мотивы орнамента объединяют оформление сайта и коллекцию «Культурный код».'],
    team: ['Команда проекта', 'Связаться с командой центра можно по электронной почте.'],
    ticket: ['Купить билет', 'Онлайн-продажа пока недоступна. Стоимость и наличие билетов можно уточнить у команды центра.'],
}

class InfoDialog {
    selectors = {
        root: '[data-js-info-dialog]',
        title: '[data-js-dialog-title]',
        copy: '[data-js-dialog-copy]',
        contact: '[data-js-dialog-contact]',
        close: '[data-js-dialog-close]',
        event: '[data-event]',
        info: '[data-info], [data-ticket]',
    }

    constructor() {
        this.root = document.querySelector(this.selectors.root)
        if (!this.root) return

        this.title = this.root.querySelector(this.selectors.title)
        this.copy = this.root.querySelector(this.selectors.copy)
        this.contact = this.root.querySelector(this.selectors.contact)
        this.bindEvents()
    }

    show([title, copy], showContact = true) {
        this.title.textContent = title
        this.copy.textContent = copy
        this.contact.hidden = !showContact
        this.root.showModal()
    }

    onEvent = (event) => {
        this.show(eventDetails[event.currentTarget.dataset.event])
    }

    onInfo = (event) => {
        event.preventDefault()
        const key = event.currentTarget.dataset.info || 'ticket'
        this.show(info[key], key !== 'identity')
    }

    bindEvents() {
        document.querySelectorAll(this.selectors.event).forEach((button) => {
            button.addEventListener('click', this.onEvent)
        })
        document.querySelectorAll(this.selectors.info).forEach((control) => {
            control.addEventListener('click', this.onInfo)
        })
        this.root.querySelector(this.selectors.close).addEventListener('click', () => this.root.close())
    }
}

export default InfoDialog
