// LINKS INTERNOS
export default class ScrollSuave {
  constructor(links, options) {
    this.linksInternos = document.querySelectorAll(links);
    if (options === undefined) {
      this.options = { behavior: "smooth", block: "start" };
    } else {
      this.options = options;
    }
    this.scrollToSection = this.scrollToSection.bind(this)
  }

  scrollToSection(e) {
    e.preventDefault();
    // Pegando o atributo href
    const href = e.currentTarget.getAttribute("href");
    const section = document.querySelector(href);
    // Faz o movimento acontecer
    section.scrollIntoView(this.options);
  }

  addLinkEvent() {
    this.linksInternos.forEach((link) => {
      link.addEventListener("click", (e) => {
        this.scrollToSection(e);
      });
    });
  }

  init() {
    this.addLinkEvent();
    return this
  }
}
