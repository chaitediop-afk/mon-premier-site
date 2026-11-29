const bouton = document.querySelector("#bouton-theme");

bouton.addEventListener("click", function () {
  document.body.classList.toggle("sombre");
});