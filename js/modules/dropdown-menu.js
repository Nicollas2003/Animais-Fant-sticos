export default class DropdownMenu {
  constructor(dropdown) {
    this.dropdownMenus = document.querySelectorAll(dropdown)
    this.handleClick = this.handleClick.bind(this)
  }

  handleClick(e){
    e.preventDefault()
    this.classList.add("active")
  }

  addDropdownMenuEvent(){
    this.dropdownMenus.forEach(menu => {
      ["touchstart", "click"].forEach(userEvent => {
        menu.addEventListener(userEvent, this.handleClick)
      })
    })
  }

  init(){
    this.addDropdownMenuEvent()
    return this
  }
}
