export default function fetchBitcoin(url, target) {
  async function fetchBitcoin() {
    try {
      const site = await fetch("https://blockchain.info/ticker");
      const siteJson = await site.json();

      const btcPreco = document.querySelector(".btc-preco");
      btcPreco.innerText = (1000 / siteJson.BRL.sell).toFixed(4);
    } catch (erro) {
      console.log("Erro ao buscar o Bitcoin!", erro);
    }
  }

  fetchBitcoin();
}
