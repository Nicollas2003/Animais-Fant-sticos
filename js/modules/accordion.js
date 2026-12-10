// FAQ
export default function initAccordion() {
  // Selecionando os titulos da lista existente no faq
  const accordionList = document.querySelectorAll(
    '[data-anime="accordion"] dt',
  );
  // Deixando a classe ativo no primeiro item para mostrar que é possivel clicar nas perguntas
  accordionList[0].classList.add("ativo");
  // NextElementSibling adiciona no item seguinte
  accordionList[0].nextElementSibling.classList.add("ativo");

  function activeAccordion() {
    // Adicionando/removendo a classe ativo aos subtitulos
    this.classList.toggle("ativo");
    // Adicionando/removendo a classe ativo ao proximo item (dd)
    // This está referenciando o item que estou clicando no momento
    this.nextElementSibling.classList.toggle("ativo");
  }

  accordionList.forEach((subtitulo) => {
    subtitulo.addEventListener("click", activeAccordion);
  });
}
