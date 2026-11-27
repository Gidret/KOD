(() => {
  // js/Hero.js
  var slides = [
    {
      image: "hero",
      alt: "\u0410\u043D\u0442\u0438\u0447\u043D\u0430\u044F \u0441\u043A\u0443\u043B\u044C\u043F\u0442\u0443\u0440\u0430 \u0432 \u043A\u043E\u043B\u043B\u0430\u0436\u0435 \u0441 \u0432\u044B\u0448\u0438\u0432\u043A\u043E\u0439, \u043A\u0435\u0440\u0430\u043C\u0438\u043A\u043E\u0439 \u0438 \u0430\u0440\u0445\u0438\u0442\u0435\u043A\u0442\u0443\u0440\u043E\u0439"
    },
    {
      image: "gallery-wide",
      alt: "\u0412\u044B\u0441\u0442\u0430\u0432\u043E\u0447\u043D\u044B\u0439 \u0437\u0430\u043B \u0441 \u0431\u043E\u0440\u0434\u043E\u0432\u044B\u043C\u0438 \u0437\u0430\u043D\u0430\u0432\u0435\u0441\u044F\u043C\u0438 \u0438 \u0436\u0438\u0432\u043E\u043F\u0438\u0441\u044C\u044E"
    },
    {
      image: "pottery",
      alt: "\u041C\u0430\u0441\u0442\u0435\u0440 \u0444\u043E\u0440\u043C\u0443\u0435\u0442 \u0433\u043B\u0438\u043D\u044F\u043D\u0443\u044E \u0447\u0430\u0448\u0443 \u043D\u0430 \u0433\u043E\u043D\u0447\u0430\u0440\u043D\u043E\u043C \u043A\u0440\u0443\u0433\u0435"
    }
  ];
  var Hero = class {
    selectors = {
      art: "[data-js-hero-art]",
      button: "[data-hero]"
    };
    constructor() {
      this.art = document.querySelector(this.selectors.art);
      if (!this.art) return;
      this.image = this.art.querySelector("img");
      this.buttons = document.querySelectorAll(this.selectors.button);
      this.bindEvents();
    }
    selectSlide(index, activeButton) {
      const { image, alt } = slides[index];
      this.art.dataset.slide = index === 0 ? "original" : "alternate";
      this.image.src = `media/web/${image}.webp`;
      this.image.alt = alt;
      this.buttons.forEach((button) => {
        button.setAttribute("aria-pressed", String(button === activeButton));
      });
    }
    bindEvents() {
      this.buttons.forEach((button) => {
        button.addEventListener("click", () => this.selectSlide(Number(button.dataset.hero), button));
      });
    }
  };
  var Hero_default = Hero;

  // js/EventFilter.js
  var EventFilter = class {
    selectors = {
      root: "[data-js-events]",
      list: "[data-js-events-list]",
      empty: "[data-js-events-empty]",
      status: "[data-js-events-status]",
      button: "[data-filter]",
      card: "[data-category]",
      reset: "[data-filter-reset]",
      link: "[data-filter-link]"
    };
    constructor() {
      this.root = document.querySelector(this.selectors.root);
      if (!this.root) return;
      this.list = this.root.querySelector(this.selectors.list);
      this.empty = this.root.querySelector(this.selectors.empty);
      this.status = this.root.querySelector(this.selectors.status);
      this.buttons = [...this.root.querySelectorAll(this.selectors.button)];
      this.cards = [...this.list.querySelectorAll(this.selectors.card)];
      this.bindEvents();
    }
    selectCategory(category) {
      this.buttons.forEach((button) => {
        button.setAttribute("aria-pressed", String(button.dataset.filter === category));
      });
      this.list.classList.toggle("is-filtered", category !== "all");
      this.cards.forEach((card) => {
        card.hidden = category !== "all" && card.dataset.category !== category;
      });
      const count = this.cards.filter((card) => !card.hidden).length;
      this.empty.hidden = count !== 0;
      this.status.textContent = count ? `\u041D\u0430\u0439\u0434\u0435\u043D\u043E: ${count}.` : "";
    }
    onReset = () => {
      this.selectCategory("all");
      this.list.focus({ preventScroll: true });
    };
    onCategoryLink = (event) => {
      const category = event.currentTarget.dataset.filterLink;
      this.selectCategory(category);
      this.buttons.find((button) => button.dataset.filter === category)?.focus({ preventScroll: true });
    };
    bindEvents() {
      this.buttons.forEach((button) => {
        button.addEventListener("click", () => this.selectCategory(button.dataset.filter));
      });
      this.root.querySelector(this.selectors.reset).addEventListener("click", this.onReset);
      document.querySelectorAll(this.selectors.link).forEach((link) => {
        link.addEventListener("click", this.onCategoryLink);
      });
    }
  };
  var EventFilter_default = EventFilter;

  // js/SpaceGallery.js
  var rooms = [
    {
      image: "gallery-wide",
      alt: "\u0412\u044B\u0441\u0442\u0430\u0432\u043E\u0447\u043D\u044B\u0439 \u0437\u0430\u043B \u0441 \u0431\u043E\u0440\u0434\u043E\u0432\u044B\u043C\u0438 \u0437\u0430\u043D\u0430\u0432\u0435\u0441\u044F\u043C\u0438 \u0438 \u0436\u0438\u0432\u043E\u043F\u0438\u0441\u044C\u044E",
      description: "\u041F\u0440\u043E\u0441\u0442\u0440\u0430\u043D\u0441\u0442\u0432\u043E \u0434\u043B\u044F \u0432\u044B\u0441\u0442\u0430\u0432\u043E\u043A, \u0445\u0443\u0434\u043E\u0436\u0435\u0441\u0442\u0432\u0435\u043D\u043D\u044B\u0445 \u0438\u043D\u0441\u0442\u0430\u043B\u043B\u044F\u0446\u0438\u0439 \u0438 \u043C\u0435\u0436\u0434\u0438\u0441\u0446\u0438\u043F\u043B\u0438\u043D\u0430\u0440\u043D\u044B\u0445 \u043F\u0440\u043E\u0435\u043A\u0442\u043E\u0432."
    },
    {
      image: "lecture-room",
      alt: "\u041B\u0435\u043A\u0442\u043E\u0440\u0438\u0439 \u0441 \u0431\u043E\u0440\u0434\u043E\u0432\u044B\u043C\u0438 \u043A\u0440\u0435\u0441\u043B\u0430\u043C\u0438 \u0438 \u044D\u043A\u0440\u0430\u043D\u043E\u043C",
      description: "\u0412\u0441\u0442\u0440\u0435\u0447\u0438 \u0441 \u0445\u0443\u0434\u043E\u0436\u043D\u0438\u043A\u0430\u043C\u0438, \u0438\u0441\u0441\u043B\u0435\u0434\u043E\u0432\u0430\u0442\u0435\u043B\u044F\u043C\u0438 \u0438 \u044D\u043A\u0441\u043F\u0435\u0440\u0442\u0430\u043C\u0438 \u0432 \u043E\u0431\u043B\u0430\u0441\u0442\u0438 \u043A\u0443\u043B\u044C\u0442\u0443\u0440\u044B."
    },
    {
      image: "workshop",
      alt: "\u041C\u0430\u0441\u0442\u0435\u0440\u0441\u043A\u0430\u044F \u0441\u043E \u0441\u0442\u043E\u043B\u0430\u043C\u0438, \u0433\u043E\u043D\u0447\u0430\u0440\u043D\u044B\u043C \u043A\u0440\u0443\u0433\u043E\u043C \u0438 \u043F\u043E\u043B\u043A\u0430\u043C\u0438 \u0441 \u043A\u0435\u0440\u0430\u043C\u0438\u043A\u043E\u0439",
      description: "\u041F\u0440\u043E\u0441\u0442\u0440\u0430\u043D\u0441\u0442\u0432\u043E \u0434\u043B\u044F \u043F\u0440\u0430\u043A\u0442\u0438\u0447\u0435\u0441\u043A\u0438\u0445 \u0437\u0430\u043D\u044F\u0442\u0438\u0439 \u0438 \u0445\u0443\u0434\u043E\u0436\u0435\u0441\u0442\u0432\u0435\u043D\u043D\u044B\u0445 \u044D\u043A\u0441\u043F\u0435\u0440\u0438\u043C\u0435\u043D\u0442\u043E\u0432."
    },
    {
      image: "installation",
      alt: "\u0418\u043D\u0441\u0442\u0430\u043B\u043B\u044F\u0446\u0438\u044F \u0438\u0437 \u0441\u0438\u043D\u0438\u0445 \u043F\u043E\u043B\u043E\u0442\u0435\u043D",
      description: "\u041C\u0435\u0441\u0442\u043E \u0434\u043B\u044F \u0432\u0441\u0442\u0440\u0435\u0447, \u043E\u0431\u0449\u0435\u043D\u0438\u044F \u0438 \u0437\u043D\u0430\u043A\u043E\u043C\u0441\u0442\u0432\u0430 \u0441 \u0441\u043E\u0432\u0440\u0435\u043C\u0435\u043D\u043D\u044B\u043C \u0438\u0441\u043A\u0443\u0441\u0441\u0442\u0432\u043E\u043C."
    }
  ];
  var SpaceGallery = class {
    selectors = {
      root: "[data-js-space]",
      nav: "[data-js-space-nav]",
      image: "[data-js-space-image]",
      count: "[data-js-space-count]",
      panel: "[data-js-space-panel]",
      name: "[data-js-space-name]",
      description: "[data-js-space-description]",
      stats: "[data-js-space-stats]",
      tab: "[data-space]",
      step: "[data-space-step]"
    };
    activeIndex = 0;
    constructor() {
      this.root = document.querySelector(this.selectors.root);
      if (!this.root) return;
      this.nav = this.root.querySelector(this.selectors.nav);
      this.image = this.root.querySelector(this.selectors.image);
      this.count = this.root.querySelector(this.selectors.count);
      this.panel = this.root.querySelector(this.selectors.panel);
      this.name = this.root.querySelector(this.selectors.name);
      this.description = this.root.querySelector(this.selectors.description);
      this.stats = this.root.querySelector(this.selectors.stats);
      this.tabs = this.root.querySelectorAll(this.selectors.tab);
      this.bindEvents();
    }
    selectRoom(index, focusTab = false) {
      this.activeIndex = (index + rooms.length) % rooms.length;
      const { image, alt, description } = rooms[this.activeIndex];
      const activeTab = this.tabs[this.activeIndex];
      const showStats = this.activeIndex === 0;
      this.tabs.forEach((tab) => {
        tab.setAttribute("aria-selected", String(tab === activeTab));
        tab.tabIndex = tab === activeTab ? 0 : -1;
      });
      this.image.src = `media/web/${image}.webp`;
      this.image.alt = alt;
      this.image.dataset.room = image === "installation" ? "public" : "";
      this.count.textContent = String(this.activeIndex + 1).padStart(2, "0");
      this.name.textContent = activeTab.textContent;
      this.description.textContent = description;
      this.panel.setAttribute("aria-labelledby", activeTab.id);
      this.stats.hidden = !showStats;
      this.nav.classList.toggle("is-alternate", !showStats);
      this.panel.classList.toggle("is-simple", !showStats);
      if (focusTab) activeTab.focus();
    }
    onTabKeyDown = (event) => {
      const index = Number(event.currentTarget.dataset.space);
      const indices = {
        ArrowLeft: index - 1,
        ArrowRight: index + 1,
        Home: 0,
        End: rooms.length - 1
      };
      if (!Object.hasOwn(indices, event.key)) return;
      event.preventDefault();
      this.selectRoom(indices[event.key], true);
    };
    bindEvents() {
      this.tabs.forEach((tab) => {
        tab.addEventListener("click", () => this.selectRoom(Number(tab.dataset.space)));
        tab.addEventListener("keydown", this.onTabKeyDown);
      });
      this.root.querySelectorAll(this.selectors.step).forEach((button) => {
        button.addEventListener("click", () => this.selectRoom(this.activeIndex + Number(button.dataset.spaceStep)));
      });
    }
  };
  var SpaceGallery_default = SpaceGallery;

  // js/InfoDialog.js
  var eventDetails = {
    exhibition: ["\u0420\u0443\u0441\u0441\u043A\u0438\u0439 \u043E\u0440\u043D\u0430\u043C\u0435\u043D\u0442", "\u0412\u044B\u0441\u0442\u0430\u0432\u043A\u0430, 12.04\u201330.06. \u041E\u0440\u043D\u0430\u043C\u0435\u043D\u0442 \u0432 \u043A\u0435\u0440\u0430\u043C\u0438\u043A\u0435, \u0442\u0435\u043A\u0441\u0442\u0438\u043B\u0435 \u0438 \u0434\u0440\u0443\u0433\u0438\u0445 \u043F\u0440\u0435\u0434\u043C\u0435\u0442\u0430\u0445 \u043A\u0443\u043B\u044C\u0442\u0443\u0440\u044B."],
    lecture: ["\u0418\u0441\u043A\u0443\u0441\u0441\u0442\u0432\u043E \u0438 \u0433\u043E\u0440\u043E\u0434", "\u041B\u0435\u043A\u0446\u0438\u044F, 21.05 \u0432 19:00. \u0420\u0430\u0437\u0433\u043E\u0432\u043E\u0440 \u043E \u0442\u043E\u043C, \u043A\u0430\u043A \u0438\u0441\u043A\u0443\u0441\u0441\u0442\u0432\u043E \u043C\u0435\u043D\u044F\u0435\u0442 \u0432\u043E\u0441\u043F\u0440\u0438\u044F\u0442\u0438\u0435 \u0433\u043E\u0440\u043E\u0434\u0441\u043A\u043E\u0433\u043E \u043F\u0440\u043E\u0441\u0442\u0440\u0430\u043D\u0441\u0442\u0432\u0430."],
    workshop: ["\u041A\u0435\u0440\u0430\u043C\u0438\u043A\u0430: \u043E\u0442 \u0444\u043E\u0440\u043C\u044B \u043A \u0441\u043C\u044B\u0441\u043B\u0443", "\u041C\u0430\u0441\u0442\u0435\u0440-\u043A\u043B\u0430\u0441\u0441, 27.05 \u0432 14:00. \u041F\u0440\u0430\u043A\u0442\u0438\u0447\u0435\u0441\u043A\u043E\u0435 \u0437\u0430\u043D\u044F\u0442\u0438\u0435 \u043F\u043E \u0440\u0430\u0431\u043E\u0442\u0435 \u0441 \u0433\u043B\u0438\u043D\u043E\u0439."]
  };
  var info = {
    projects: ["\u0422\u0432\u043E\u0440\u0447\u0435\u0441\u043A\u0438\u0435 \u043F\u0440\u043E\u0435\u043A\u0442\u044B", "\u041F\u043E \u0432\u043E\u043F\u0440\u043E\u0441\u0430\u043C \u043A\u043E\u043B\u043B\u0430\u0431\u043E\u0440\u0430\u0446\u0438\u0439, \u0440\u0435\u0437\u0438\u0434\u0435\u043D\u0446\u0438\u0439 \u0438 \u043C\u0435\u0436\u0434\u0438\u0441\u0446\u0438\u043F\u043B\u0438\u043D\u0430\u0440\u043D\u044B\u0445 \u043F\u0440\u043E\u0435\u043A\u0442\u043E\u0432 \u043D\u0430\u043F\u0438\u0448\u0438\u0442\u0435 \u043A\u043E\u043C\u0430\u043D\u0434\u0435 \u0446\u0435\u043D\u0442\u0440\u0430."],
    research: ["\u0418\u0441\u0441\u043B\u0435\u0434\u043E\u0432\u0430\u043D\u0438\u044F", "\u0426\u0435\u043D\u0442\u0440 \u0440\u0430\u0431\u043E\u0442\u0430\u0435\u0442 \u0441 \u043A\u0443\u043B\u044C\u0442\u0443\u0440\u043D\u044B\u043C \u043D\u0430\u0441\u043B\u0435\u0434\u0438\u0435\u043C \u0438 \u0441\u043E\u0432\u0440\u0435\u043C\u0435\u043D\u043D\u044B\u043C\u0438 \u0445\u0443\u0434\u043E\u0436\u0435\u0441\u0442\u0432\u0435\u043D\u043D\u044B\u043C\u0438 \u043F\u0440\u0430\u043A\u0442\u0438\u043A\u0430\u043C\u0438. \u041F\u0440\u0435\u0434\u043B\u043E\u0436\u0435\u043D\u0438\u044F \u043E\u0431 \u0438\u0441\u0441\u043B\u0435\u0434\u043E\u0432\u0430\u0442\u0435\u043B\u044C\u0441\u043A\u043E\u043C \u0441\u043E\u0442\u0440\u0443\u0434\u043D\u0438\u0447\u0435\u0441\u0442\u0432\u0435 \u043C\u043E\u0436\u043D\u043E \u043D\u0430\u043F\u0440\u0430\u0432\u0438\u0442\u044C \u043F\u043E \u044D\u043B\u0435\u043A\u0442\u0440\u043E\u043D\u043D\u043E\u0439 \u043F\u043E\u0447\u0442\u0435."],
    collection: ["\u041A\u043E\u043B\u043B\u0435\u043A\u0446\u0438\u044F \xAB\u041A\u0443\u043B\u044C\u0442\u0443\u0440\u043D\u044B\u0439 \u043A\u043E\u0434\xBB", "\u0412 \u043A\u043E\u043B\u043B\u0435\u043A\u0446\u0438\u0438 \u2014 \u0448\u043E\u043F\u0435\u0440, \u043F\u043B\u0430\u0442\u043E\u043A, \u0431\u043B\u043E\u043A\u043D\u043E\u0442 \u0438 \u0437\u043D\u0430\u0447\u043A\u0438. \u041E\u043D\u043B\u0430\u0439\u043D-\u043C\u0430\u0433\u0430\u0437\u0438\u043D \u043F\u043E\u043A\u0430 \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u0435\u043D. \u041D\u0430\u043B\u0438\u0447\u0438\u0435 \u043C\u043E\u0436\u043D\u043E \u0443\u0442\u043E\u0447\u043D\u0438\u0442\u044C \u043F\u043E \u044D\u043B\u0435\u043A\u0442\u0440\u043E\u043D\u043D\u043E\u0439 \u043F\u043E\u0447\u0442\u0435."],
    telegram: ["Telegram", "\u0421\u0441\u044B\u043B\u043A\u0430 \u043D\u0430 \u043A\u0430\u043D\u0430\u043B \u0446\u0435\u043D\u0442\u0440\u0430 \u043F\u043E\u043A\u0430 \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u043D\u0430."],
    vk: ["VK", "\u0421\u0441\u044B\u043B\u043A\u0430 \u043D\u0430 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0443 \u0446\u0435\u043D\u0442\u0440\u0430 \u043F\u043E\u043A\u0430 \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u043D\u0430."],
    identity: ["\u0412\u0438\u0437\u0443\u0430\u043B\u044C\u043D\u0430\u044F \u0438\u0434\u0435\u043D\u0442\u0438\u0447\u043D\u043E\u0441\u0442\u044C", "\u0413\u0435\u043E\u043C\u0435\u0442\u0440\u0438\u0447\u0435\u0441\u043A\u0438\u0439 \u0437\u043D\u0430\u043A, \u0431\u043E\u0440\u0434\u043E\u0432\u044B\u0439 \u0438 \u0441\u0438\u043D\u0438\u0439 \u0446\u0432\u0435\u0442\u0430 \u0438 \u043C\u043E\u0442\u0438\u0432\u044B \u043E\u0440\u043D\u0430\u043C\u0435\u043D\u0442\u0430 \u043E\u0431\u044A\u0435\u0434\u0438\u043D\u044F\u044E\u0442 \u043E\u0444\u043E\u0440\u043C\u043B\u0435\u043D\u0438\u0435 \u0441\u0430\u0439\u0442\u0430 \u0438 \u043A\u043E\u043B\u043B\u0435\u043A\u0446\u0438\u044E \xAB\u041A\u0443\u043B\u044C\u0442\u0443\u0440\u043D\u044B\u0439 \u043A\u043E\u0434\xBB."],
    team: ["\u041A\u043E\u043C\u0430\u043D\u0434\u0430 \u043F\u0440\u043E\u0435\u043A\u0442\u0430", "\u0421\u0432\u044F\u0437\u0430\u0442\u044C\u0441\u044F \u0441 \u043A\u043E\u043C\u0430\u043D\u0434\u043E\u0439 \u0446\u0435\u043D\u0442\u0440\u0430 \u043C\u043E\u0436\u043D\u043E \u043F\u043E \u044D\u043B\u0435\u043A\u0442\u0440\u043E\u043D\u043D\u043E\u0439 \u043F\u043E\u0447\u0442\u0435."],
    ticket: ["\u041A\u0443\u043F\u0438\u0442\u044C \u0431\u0438\u043B\u0435\u0442", "\u041E\u043D\u043B\u0430\u0439\u043D-\u043F\u0440\u043E\u0434\u0430\u0436\u0430 \u043F\u043E\u043A\u0430 \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u043D\u0430. \u0421\u0442\u043E\u0438\u043C\u043E\u0441\u0442\u044C \u0438 \u043D\u0430\u043B\u0438\u0447\u0438\u0435 \u0431\u0438\u043B\u0435\u0442\u043E\u0432 \u043C\u043E\u0436\u043D\u043E \u0443\u0442\u043E\u0447\u043D\u0438\u0442\u044C \u0443 \u043A\u043E\u043C\u0430\u043D\u0434\u044B \u0446\u0435\u043D\u0442\u0440\u0430."]
  };
  var InfoDialog = class {
    selectors = {
      root: "[data-js-info-dialog]",
      title: "[data-js-dialog-title]",
      copy: "[data-js-dialog-copy]",
      contact: "[data-js-dialog-contact]",
      close: "[data-js-dialog-close]",
      event: "[data-event]",
      info: "[data-info], [data-ticket]"
    };
    constructor() {
      this.root = document.querySelector(this.selectors.root);
      if (!this.root) return;
      this.title = this.root.querySelector(this.selectors.title);
      this.copy = this.root.querySelector(this.selectors.copy);
      this.contact = this.root.querySelector(this.selectors.contact);
      this.bindEvents();
    }
    show([title, copy], showContact = true) {
      this.title.textContent = title;
      this.copy.textContent = copy;
      this.contact.hidden = !showContact;
      this.root.showModal();
    }
    onEvent = (event) => {
      this.show(eventDetails[event.currentTarget.dataset.event]);
    };
    onInfo = (event) => {
      event.preventDefault();
      const key = event.currentTarget.dataset.info || "ticket";
      this.show(info[key], key !== "identity");
    };
    bindEvents() {
      document.querySelectorAll(this.selectors.event).forEach((button) => {
        button.addEventListener("click", this.onEvent);
      });
      document.querySelectorAll(this.selectors.info).forEach((control) => {
        control.addEventListener("click", this.onInfo);
      });
      this.root.querySelector(this.selectors.close).addEventListener("click", () => this.root.close());
    }
  };
  var InfoDialog_default = InfoDialog;

  // js/DotNavigation.js
  var DotNavigation = class {
    constructor() {
      this.sections = this._collectSections();
      if (this.sections.length === 0) return;
      this.nav = null;
      this.dots = /* @__PURE__ */ new Map();
      this.activeId = null;
      this.footer = document.querySelector("footer.footer");
      this._build();
      this._observe();
      this._watchScrollEnd();
    }
    /* ── Collect tracked blocks ────────────────── */
    _collectSections() {
      const sections = [];
      const hero = document.querySelector("main > section:first-of-type");
      if (hero) {
        if (!hero.id) hero.id = "hero";
        sections.push(hero);
      }
      document.querySelectorAll("main > section[id]").forEach((s) => {
        if (!sections.includes(s)) sections.push(s);
      });
      const footer = document.querySelector("footer.footer");
      if (footer) {
        if (!footer.id) footer.id = "site-footer";
        sections.push(footer);
      }
      return sections;
    }
    /* ── Build the DOM ─────────────────────────── */
    _build() {
      const ul = document.createElement("ul");
      ul.className = "dot-nav";
      ul.setAttribute("aria-label", "\u041D\u0430\u0432\u0438\u0433\u0430\u0446\u0438\u044F \u043F\u043E \u0441\u0435\u043A\u0446\u0438\u044F\u043C");
      this.sections.forEach((section) => {
        const li = document.createElement("li");
        li.className = "dot-nav__item";
        const btn = document.createElement("button");
        btn.className = "dot-nav__link";
        btn.type = "button";
        btn.dataset.target = section.id;
        const heading = section.querySelector("h1, h2");
        const ariaLabel = section.getAttribute("aria-label");
        const label = heading ? heading.textContent.trim().split("\n")[0] : ariaLabel || section.id;
        btn.setAttribute("aria-label", label);
        btn.addEventListener("click", () => this._scrollTo(section));
        li.appendChild(btn);
        ul.appendChild(li);
        this.dots.set(section.id, btn);
      });
      document.body.appendChild(ul);
      this.nav = ul;
    }
    /* ── IntersectionObserver ──────────────────── */
    _observe() {
      const visible = /* @__PURE__ */ new Map();
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              visible.set(entry.target.id, entry);
            } else {
              visible.delete(entry.target.id);
            }
          });
          this._pickActive(visible);
        },
        {
          rootMargin: "-20% 0px -20% 0px",
          threshold: 0
        }
      );
      this.sections.forEach((s) => observer.observe(s));
    }
    /**
     * Among all currently visible sections choose the one whose centre
     * is nearest to the viewport centre.
     */
    _pickActive(visible) {
      if (visible.size === 0) return;
      const viewportMid = window.innerHeight / 2;
      let best = null;
      let bestDist = Infinity;
      visible.forEach((entry) => {
        const rect = entry.target.getBoundingClientRect();
        const sectionMid = rect.top + rect.height / 2;
        const dist = Math.abs(sectionMid - viewportMid);
        if (dist < bestDist) {
          bestDist = dist;
          best = entry.target.id;
        }
      });
      if (best && best !== this.activeId) {
        this._setActive(best);
      }
    }
    /* ── Scroll-end guard for footer ───────────── */
    _watchScrollEnd() {
      if (!this.footer) return;
      const footerId = this.footer.id;
      const check = () => {
        const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 20;
        if (atBottom && this.activeId !== footerId) {
          this._setActive(footerId);
        }
      };
      window.addEventListener("scroll", check, { passive: true });
      check();
    }
    _setActive(id) {
      if (this.activeId && this.dots.has(this.activeId)) {
        this.dots.get(this.activeId).classList.remove("is-active");
      }
      this.activeId = id;
      const dot = this.dots.get(id);
      if (dot) dot.classList.add("is-active");
    }
    /* ── Smooth scroll ─────────────────────────── */
    _scrollTo(section) {
      section.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  // js/main.js
  new Hero_default();
  new EventFilter_default();
  new SpaceGallery_default();
  new InfoDialog_default();
  new DotNavigation();
})();
