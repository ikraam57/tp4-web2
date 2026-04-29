/**
 * Additionne deux nombres
 * @param {number} a
 * @param {number} b
 * @returns {number}
 * @example
 * add(2, 3) // 5
 */
function add(a, b) {
  return a + b;
}

/**
 * Calcule le prix TTC
 * @param {number} prixHT
 * @param {number} tva
 * @returns {number}
 * @example
 * calculerTTC(100, 20) // 120
 */
function calculerTTC(prixHT, tva) {
  return prixHT * (1 + tva / 100);
}

/**
 * Applique une remise
 * @param {number} prix
 * @param {number} pourcentage
 * @returns {number}
 * @example
 * appliquerRemise(100, 10) // 90
 */
function appliquerRemise(prix, pourcentage) {
  return prix * (1 - pourcentage / 100);
}

console.log(add(2, 3));
console.log(calculerTTC(100, 20));
console.log(appliquerRemise(100, 10));