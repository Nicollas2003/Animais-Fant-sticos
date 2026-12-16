import AnimaNumeros from "./numeros.js";

export default function fetchAnimais(url, target) {
  function createAnimal(animal){
    // Cria a div contendo informações com o total de animais
    const div = document.createElement("div")
    div.classList.add("numero-animal")
    div.innerHTML = `<h3>${animal.specie}</h3><span data-numero>${animal.total}</span>`
    return div
  }

  // Puxa os animais através de um arquivo json
  // e cria cada animal utilizando create animal
  async function criarAnimais() {
    try {
      // Fetch e espera a resposta
      const animaisResponse = await fetch(url)
      // Transforma a resposta em JSON
      const animaisJSON = await animaisResponse.json()
      const numerosGrid = document.querySelector(target)
      animaisJSON.forEach(animal => {
        const divAnimal = createAnimal(animal)
        numerosGrid.appendChild(divAnimal)
      })
      const animaNumeros = new AnimaNumeros("[data-numero]", ".numeros", "ativo")
      animaNumeros.init()
    } catch (erro){
      console.log(erro)
    }
  }

  return criarAnimais()
}
