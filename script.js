const bouton = document.querySelector("#bouton-theme");

function majTexte() {
  if (document.body.classList.contains("sombre")) {
    bouton.textContent = "Mode clair";
  } else {
    bouton.textContent = "Mode sombre";
  }
}

if (localStorage.getItem("theme") === "sombre") {
  document.body.classList.add("sombre");
}
majTexte();

bouton.addEventListener("click", function () {
  document.body.classList.toggle("sombre");

  if (document.body.classList.contains("sombre")) {
    localStorage.setItem("theme", "sombre");
  } else {
    localStorage.setItem("theme", "clair");
  }
  majTexte();
});

// Compteur
const boutonCompteur = document.querySelector("#bouton-compteur");
const affichage = document.querySelector("#compteur");
const boutonZero = document.querySelector("#bouton-zero");
let total = 0;

boutonCompteur.addEventListener("click", function () {
  total = total + 1;
  affichage.textContent = total;

  if (total === 10) {
    alert("Bravo !");
  }
});

boutonZero.addEventListener("click", function () {
  total = 0;
  affichage.textContent = total;
});
const boutonMoins = document.querySelector("#bouton-moins");

boutonMoins.addEventListener("click", function () {
  if (total > 0) {
    total = total - 1;
    affichage.textContent = total;
  }
});
const formulaire = document.querySelector("#formulaire");
const nom = document.querySelector("#nom");
const confirmation = document.querySelector("#confirmation");

formulaire.addEventListener("submit", function (event) {
  event.preventDefault();
  confirmation.textContent = "Merci " + nom.value + " ! (message de test, non envoyé)";
  formulaire.reset();
});
// Jeu : deviner le nombre
const secret = Math.floor(Math.random() * 10) + 1;
const champ = document.querySelector("#essai");
const boutonDeviner = document.querySelector("#bouton-deviner");
const resultat = document.querySelector("#resultat");

boutonDeviner.addEventListener("click", function () {
  const choix = Number(champ.value);

  if (choix === secret) {
    resultat.textContent = "Gagné ! 🎉";
  } else if (choix < secret) {
    resultat.textContent = "Plus grand !";
  } else {
    resultat.textContent = "Plus petit !";
  }
});