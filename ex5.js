
const ajouterDepense = (d, desc, m, c) =>
  [...d, { description: desc, montant: m, categorie: c }];


function totalParCategorie(dep) {
  return dep.reduce((acc, d) => {
    acc[d.categorie] = (acc[d.categorie] || 0) + d.montant;
    return acc;
  }, {});
}

const depensesSupA = (d, s) => d.filter(x => x.montant > s);


const appliquerSurDepenses = (d, f) =>
  d.map(x => ({ ...x, montant: f(x.montant) }));

function rapportMensuel(dep, budget) {
  let total = dep.reduce((a, b) => a + b.montant, 0);
  console.log("Total:", total);
  console.log("Reste:", budget - total);
}