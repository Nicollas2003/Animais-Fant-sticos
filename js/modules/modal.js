export default function abModal() {
  const modalContainer = document.querySelector(".modal-container");
  const abrirModal = document.querySelector("[data-modal=abrir]");
  const btnFechar = document.querySelector(".fechar");

  abrirModal.addEventListener("click", () => {
    modalContainer.classList.add("ativo");
  });

  btnFechar.addEventListener("click", () => {
    modalContainer.classList.remove("ativo");
  });

  modalContainer.addEventListener("click", (e) => {
    if (e.target === modalContainer) {
      modalContainer.classList.remove("ativo");
    }
  });
}
