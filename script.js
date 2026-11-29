const bouton = document.querySelector("#bouton-theme");

bouton.addEventListener("click", function () {
  document.body.classList.toggle("sombre");
});
const bouton = document.querySelector("#bouton-theme");

// Au chargement : relire le choix enregistré
if (localStorage.getItem("theme") === "sombre") {
  document.body.classList.add("sombre");
}

// Au clic : changer de thème et enregistrer le choix
bouton.addEventListener("click", function () {
  document.body.classList.toggle("sombre");

  if (document.body.classList.contains("sombre")) {
    localStorage.setItem("theme", "sombre");
  } else {
    localStorage.setItem("theme", "clair");
  }
});
const bouton = document.querySelector("#bouton-theme");

// Met le bon texte sur le bouton
function majTexte() {
  if (document.body.classList.contains("sombre")) {
    bouton.textContent = "Mode clair";
  } else {
    bouton.textContent = "Mode sombre";
  }
}

// Au chargement : relire le choix enregistré
if (localStorage.getItem("theme") === "sombre") {
  document.body.classList.add("sombre");
}
majTexte();

// Au clic : changer de thème, enregistrer et mettre à jour le texte
bouton.addEventListener("click", function () {
  document.body.classList.toggle("sombre");

  if (document.body.classList.contains("sombre")) {
    localStorage.setItem("theme", "sombre");
  } else {
    localStorage.setItem("theme", "clair");
  }

  majTexte();
});