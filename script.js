const btn = document.getElementById("btn");
const texte = document.getElementById("texte");

let change = false;

btn.addEventListener("click", () => {
  if (!change) {
    texte.textContent = "Bravo 🎉 Ton site devient interactif !";
    btn.textContent = "Remettre le texte";
  } else {
    texte.textContent = "Clique sur le bouton.";
    btn.textContent = "Changer le texte";
  }
  change = !change;
});
if (!change) {
  texte.textContent = "Bravo 🎉 Ton site devient interactif !";
  btn.textContent = "Remettre le texte";
  btn.style.background = "linear-gradient(90deg, #22c55e, #16a34a)";
  btn.style.color = "white";
} else {
  texte.textContent = "Clique sur le bouton.";
  btn.textContent = "Changer le texte";
  btn.style.background = "";
  btn.style.color = "";
}
const links = document.querySelectorAll(".nav .links a");

links.forEach((link) => {
  link.addEventListener("click", () => {
    // enlever active partout
    links.forEach((l) => l.classList.remove("active"));
    // mettre active sur celui cliqué
    link.classList.add("active");
  });
});
const reveals = document.querySelectorAll(".reveal");

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      } else {
        entry.target.classList.remove("visible");
      }
    });
  },
  { threshold: 0.15 }
);

reveals.forEach((el) => observer.observe(el));
