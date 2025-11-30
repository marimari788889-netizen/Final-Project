class CryptoAPI {
 constructor(inputSelector, buttonSelector, resultSelector) {
  this.input = document.querySelector(inputSelector);
  this.button = document.querySelector(buttonSelector);
    this.result = document.querySelector(resultSelector);
  this.init();
 }

init() {
if (this.button) {
this.button.addEventListener('click', () => this.fetchPrice());
}
}

async fetchPrice() {
const coinName = this.input.value.trim().toLowerCase();
if (!coinName) {
this.showResult("Enter a cryptocurrency name (e.g., bitcoin)");
return;
}

const url = `https://api.coincap.io/v2/assets`;

try {
 const res = await fetch(url);
 if (!res.ok) throw new Error("Network error");
 const data = await res.json();

 const coin = data.data.find(c => c.id.toLowerCase() === coinName || c.symbol.toLowerCase() === coinName);

 if (coin) {
 const priceUSD = parseFloat(coin.priceUsd).toFixed(2);
 this.showResult(`${coin.name} (${coin.symbol}) price: $${priceUSD}`);
 } else {
 this.showResult("Coin not found. Try: bitcoin, ethereum, dogecoin...");
 }

} catch (err) {
  console.error(err);
  this.showResult("Error fetching crypto price.");
 }
 }
 showResult(text) {
 if (this.result) this.result.textContent = text;
  }
}

document.addEventListener("DOMContentLoaded", () => {
 new CryptoAPI('#cryptoinput', '#cryptoBtn', '#cryptoResult');
});