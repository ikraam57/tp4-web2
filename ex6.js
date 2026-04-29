const readline = require("readline-sync");

let id = 1;

/**
 * contact factory
 */
function creerContact(nom, prenom, tel, email, ville) {
  return { id: id++, nom, prenom , tel , email, ville };
}

/**
 * recherche
 */
const rechercherContacts = (c, m) =>
  c.filter(x =>
    Object.values(x).some(v =>
      v.toString().toLowerCase().includes(m.toLowerCase())
    )
  );

/**
 * tri
 */
const trierContacts = (c, cle) =>
  [...c].sort((a, b) => a[cle].localeCompare(b[cle]));

const formaterContact = c =>
  `[${String(c.id).padStart(3, "0")}] ${c.nom} ${c.prenom} — ${c.ville} | ${c.tel} | ${c.email}`;