// LINKS INTERNOS
export default function initScrollSuave() {
  const linksInternos = document.querySelectorAll('.menu a[href^="#"]');

  function scrollToSection(e) {
    e.preventDefault();
    // Pegando o atributo href
    const href = e.currentTarget.getAttribute("href");

    const section = document.querySelector(href);

    // Faz o movimento acontecer
    section.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }

  linksInternos.forEach((link) => {
    link.addEventListener("click", scrollToSection);
  });
}
