const etudiants = [
  { nom: 'Amina', notes: [14, 16, 12, 18] },
  { nom: 'Youssef', notes: [8, 9, 7, 10] }  ,
  { nom: 'Sara', notes: [17, 19, 15, 20] },
  { nom: 'Karim', notes: [11, 10, 13, 12] },
  { nom: 'Nadia', notes: [6, 5, 8, 7] },
];


const calculerMoyenne = notes =>
  notes.reduce((a, b) => a + b, 0) / notes.length ;

function obtenirMention(m) {
  if (m < 10) return "Insuffisant";
  if (m < 13) return "Passable";
  if (m < 16) return "Bien";
  if (m < 18) return "Très Bien";
  return "Excellent";
}


const filtrerEtudiants = (etudiants, pred) =>
  etudiants.filter(pred);

const classerParMoyenne = etudiants =>
  [...etudiants].sort((a, b) =>
    calculerMoyenne(b.notes) - calculerMoyenne(a.notes)
  );


function afficherBulletin(e) {
  let m = calculerMoyenne(e.notes);
  console.log(`${e.nom} : ${m.toFixed(2)} — ${obtenirMention(m)}`);
}

console.log("===== Résultats de la classe =====");

classerParMoyenne(etudiants).forEach(afficherBulletin);