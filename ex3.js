const readline = require("readline-sync");

const madToEur = m => m * 0.093;
const madToUsd = m => m * 0.099;
const madToGbp = m => m * 0.080;

function convertir(montant, fn, nom) {
  console.log(`${nom} : ${fn(montant).toFixed(2)}`);
}


const celsiusToFahrenheit = c => c * 9 / 5 + 32;
const celsiusToKelvin = c => c + 273.15;

function tableauConversions(min, max, pas) {
  console.log("C | F | K");
  for (let c = min; c <= max; c += pas) {
    console.log(
      `${c} | ${celsiusToFahrenheit(c).toFixed(2)} | ${celsiusToKelvin(c).toFixed(2)}`
    );
  }
}

let mad = Number(readline.question("Montant MAD: "));
console.log("=== Conversions ===");

convertir(mad, madToEur, "EUR");
convertir(mad, madToUsd, "USD");
convertir(mad, madToGbp, "GBP");

tableauConversions(0, 40, 10);