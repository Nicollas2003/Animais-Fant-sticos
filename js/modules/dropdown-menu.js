export default function initDropDownMenu() {}

const dropdownMenus = document.querySelectorAll("[data-dropdown]");

dropdownMenus.forEach((menu) => {
  ["touchstart", "click"].forEach((userEvent) => {
    menu.addEventListener(userEvent, handleClick);
  });
});

function handleClick(e) {
  e.preventDefault();
  this.classList.add("ativo");
  outsideClick(this, () => {
    this.classList.remove("ativo");
  });
}

function outsideClick(element, callback) {
  const html = document.documentElement;
  html.addEventListener("click", handleOutsideClick);
  element.setAttribute("data-outside");

  function handleOutsideClick(event) {
    if (!element.contains(event.target)) {
      html.removeEventListener("click", handleOutsideClick);
      callback();
    }
  }
}
