const readline = require("readline-sync");

function calculerNuits(a, d) {
  return (new Date(d) - new Date(a)) / (1000 * 60 * 60 * 24);
}


function calculerPrixSejour(prix, nuits, type) {
  let r = type === "vip" ? 0.2 : type === "fidele" ? 0.1 : 0;
  return prix * nuits * (1 - r);
}

function creerReservation(nom, chambre, a, d, type, prix) {
  let nuits = calculerNuits(a, d);
  return {
    nom, chambre, a, d,
    nuits,
    total: calculerPrixSejour(prix, nuits, type),
    type,
    prix
  };
}

function afficherReservation(r) {
  console.log("===== Réservation =====");
  console.log(`${r.nom} - Chambre ${r.chambre}`);
  console.log(`${r.nuits} nuits`);
  console.log(`Total: ${r.total.toFixed(2)} DH`);
}