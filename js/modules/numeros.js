export default function initAnimaNumeros() {}

const numeros = document.querySelectorAll("[data-numero]");

numeros.forEach((numero) => {
  const valor = +numero.innerText;
  const incremento = Math.floor(valor / 100);

  let comeco = 0;
  const timer = setInterval(() => {
    comeco += incremento;
    numero.innerText = comeco;
    if (comeco > valor) {
      numero.innerText = valor;
      clearInterval(timer);
    }
  }, 25 * Math.random());
});
