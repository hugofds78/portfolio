// Vérification du chargement du script
console.log("script chargé");

// Mode sombre (toutes les pages)
const body = document.querySelector("body");
const boutonSombre = document.querySelector(".btn-sombre");
let sombre = false;
console.log(body);
console.log(boutonSombre);

function basculer() {
  body.classList.toggle("sombre");
  if (sombre === false) {
    boutonSombre.textContent = "Mode clair";
    sombre = true;
  } else {
    boutonSombre.textContent = "Mode sombre";
    sombre = false;
  }
}

boutonSombre.addEventListener("click", basculer);

// Nombre de projets (page Projets)
const projets = [
  "Financial Intelligence Hub",
  "Slime Ranch Bot",
  "Slime Ranch Tycoon",
];
const titreProjets = document.querySelector("#titre-projets");
console.log(titreProjets);

if (titreProjets === null) {
  console.log("Pas de titre de projets sur cette page");
} else {
  titreProjets.textContent = `Mes projets (${projets.length})`;
}

// Détails des compétences (page d'accueil)
const boutonCompetences = document.querySelector("#bouton-competences");
const liste = document.querySelector("#liste-competences");
let visible = false;
console.log(boutonCompetences);
console.log(liste);

function afficherCompetences() {
  liste.classList.toggle("masque");
  if (visible === false) {
    boutonCompetences.textContent = "Masquer les détails";
    visible = true;
  } else {
    boutonCompetences.textContent = "Voir les détails";
    visible = false;
  }
}

if (boutonCompetences === null) {
  console.log("Pas de compétences sur cette page");
} else {
  boutonCompetences.addEventListener("click", afficherCompetences);
}
