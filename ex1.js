const readline = require("readline-sync");


function calculerTTC(prixHT, tauxTVA) {
  return prixHT * (1 + tauxTVA / 100);
}

function appliquerRemise(prix, pourcentage) {
  return prix - (prix * pourcentage / 100);
}


function calculerTotal(articles) {
  return articles.reduce((sum, a) => sum + a.prixHT * a.quantite, 0);
}


function genererFacture(articles, tauxTVA, remise) {
  console.log("===== FACTURE =====");

  let totalHT = calculerTotal(articles);

  articles.forEach(a => {
    const total = a.prixHT * a.quantite;
    console.log(`${a.nom.padEnd(15)} x${a.quantite} ${total.toFixed(2)} DH`);
  });

  console.log("-------------------");

  let apresRemise = appliquerRemise(totalHT, remise);
  let ttc = calculerTTC(apresRemise, tauxTVA);

  console.log(`Total HT  : ${totalHT.toFixed(2)} DH`);
  console.log(`Remise ${remise}%: -${(totalHT - apresRemise).toFixed(2)} DH`);
  console.log(`TVA ${tauxTVA}%   : ${(ttc - apresRemise).toFixed(2)} DH`);
  console.log(`Total TTC : ${ttc.toFixed(2)} DH`);
}

let articles = [];
for (let i = 0; i < 3; i++) {
  let nom = readline.question("Nom article: ");
  let prixHT = Number(readline.question("Prix HT: "));
  let quantite = Number(readline.question("Quantité: "));
  articles.push({ nom, prixHT, quantite });
}

genererFacture(articles, 20, 10);