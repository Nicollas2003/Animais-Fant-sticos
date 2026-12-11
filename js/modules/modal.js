export default class Modal {
  constructor(btnAbrir, btnFechar, containerModal) {
    this.btnAbrir = document.querySelector(btnAbrir);
    this.btnFechar = document.querySelector(btnFechar);
    this.containerModal = document.querySelector(containerModal);

    // Bind this ao callbak para fazer referência ao objeto da classe
    this.toggleModal = this.toggleModal.bind(this);
    this.cliqueForaModal = this.cliqueForaModal.bind(this);
  }

  toggleModal(e) {
    e.preventDefault();
    this.containerModal.classList.toggle("ativo");
  }

  // Fecha o modal ao clicar do lado de fora
  cliqueForaModal(e) {
    if (e.target === this.containerModal) {
      this.toggleModal(e);
    }
  }

  // Adiciona os eventos ao modal
  addModalEvent() {
    this.btnAbrir.addEventListener("click", this.toggleModal);
    this.btnFechar.addEventListener("click", this.toggleModal);
    this.containerModal.addEventListener("click", this.cliqueForaModal);
  }

  init() {
    if (this.btnAbrir && this.btnFechar && this.containerModal) {
      this.addModalEvent();
    }
    return this;
  }
}
