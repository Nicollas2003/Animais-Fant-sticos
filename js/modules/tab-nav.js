// ANIMAIS FANTÁSTICOS
export default function initTabNav() {
  // Estou buscando dentro das classe os li e section delas
  const tabMenu = document.querySelectorAll('[data-tab="menu"] li');
  const tabContent = document.querySelectorAll('[data-tab="content"] section');

  // Adiciona a class ativo no primeiro item
  // para que a página não comece sem conteúdo
  tabContent[0].classList.add("ativo");

  function activeTab(index) {
    tabContent.forEach((section) => {
      section.classList.remove("ativo");
    });
    const direcao = tabContent[index].dataset.anime;
    tabContent[index].classList.add("ativo", direcao);
  }

  tabMenu.forEach((fotos, index) => {
    fotos.addEventListener("click", () => {
      activeTab(index);
    });
  });
}
