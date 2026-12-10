const bouton = document.querySelector("#bouton-competences");
const liste = document.querySelector("#liste-competences");

let visible = false;

function afficherCompetences() {
  liste.classList.toggle("masque");

  if (visible === false) {
    bouton.textContent = "Masquer les détails";
    visible = true;
  } else {
    bouton.textContent = "En savoir plus sur mes compétences";
    visible = false;
  }
}

bouton.addEventListener("click", afficherCompetences);
