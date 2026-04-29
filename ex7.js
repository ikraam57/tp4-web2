
function creerCaisse(catalogue) {
  let panier = [];
  let promo = 0;

  const scanner = (code, q) => {
    let item = catalogue.find(p => p.code === code);
    if (!item) return console.log("Introuvable");
    panier.push({ ...item, q });
  };

  const appliquerPromotion = (type, val) => {
    promo = type === "pourcentage"
      ? val / 100
      : val;
  };

  const calculerTotal = () =>
    panier.reduce((a, p) => a + p.prix * p.q, 0);

  const encaisser = m => {
    let total = calculerTotal() * (1 - promo);
    return m - total;
  };

  const afficherTicket = () => {
    console.log("===== TICKET =====");
    panier.forEach(p =>
      console.log(`${p.nom} x${p.q} ${p.prix * p.q}`)
    );
    console.log("Total:", calculerTotal());
  };

  return { scanner, appliquerPromotion, calculerTotal, encaisser, afficherTicket };
}