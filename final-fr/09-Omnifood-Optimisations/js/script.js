console.log("Bonjour le monde !");

const monNom = "Jonas Schmedtmann";
const h1 = document.querySelector(".titre-principal");
console.log(monNom);
console.log(h1);

// h1.addEventListener("click", function () {
//   h1.textContent = monNom;
//   h1.style.backgroundColor = "red";
//   h1.style.padding = "5rem";
// });

///////////////////////////////////////////////////////////
// Afficher l'année en cours
const anneeEl = document.querySelector(".annee");
const anneeActuelle = new Date().getFullYear();
anneeEl.textContent = anneeActuelle;

///////////////////////////////////////////////////////////
// Faire fonctionner la navigation mobile

const boutonNavEl = document.querySelector(".bouton-nav-mobile");
const enteteEl = document.querySelector(".entete");

boutonNavEl.addEventListener("click", function () {
  enteteEl.classList.toggle("nav-ouverte");
});

///////////////////////////////////////////////////////////
// Animation de défilement fluide

const tousLesLiens = document.querySelectorAll("a:link");

tousLesLiens.forEach(function (lien) {
  lien.addEventListener("click", function (e) {
    e.preventDefault();
    const href = lien.getAttribute("href");

    // Remonter tout en haut
    if (href === "#")
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });

    // Défiler vers les autres liens
    if (href !== "#" && href.startsWith("#")) {
      const sectionEl = document.querySelector(href);
      sectionEl.scrollIntoView({ behavior: "smooth" });
    }

    // Fermer la navigation mobile
    if (lien.classList.contains("lien-nav-principale"))
      enteteEl.classList.toggle("nav-ouverte");
  });
});

///////////////////////////////////////////////////////////
// Navigation fixe (sticky)

const sectionHeroEl = document.querySelector(".section-hero");

const observateur = new IntersectionObserver(
  function (entrees) {
    const entree = entrees[0];
    console.log(entree);

    if (entree.isIntersecting === false) {
      document.body.classList.add("fixe");
    }

    if (entree.isIntersecting === true) {
      document.body.classList.remove("fixe");
    }
  },
  {
    // Dans la fenêtre d'affichage (viewport)
    root: null,
    threshold: 0,
    rootMargin: "-80px",
  }
);
observateur.observe(sectionHeroEl);

///////////////////////////////////////////////////////////
// Correction de la propriété gap de flexbox absente dans certaines versions de Safari
function verifierGapFlex() {
  var flex = document.createElement("div");
  flex.style.display = "flex";
  flex.style.flexDirection = "column";
  flex.style.rowGap = "1px";

  flex.appendChild(document.createElement("div"));
  flex.appendChild(document.createElement("div"));

  document.body.appendChild(flex);
  var estSupporte = flex.scrollHeight === 1;
  flex.parentNode.removeChild(flex);
  console.log(estSupporte);

  if (!estSupporte) document.body.classList.add("sans-gap-flexbox");
}
verifierGapFlex();

// https://unpkg.com/smoothscroll-polyfill@0.4.4/dist/smoothscroll.min.js

/*
.sans-gap-flexbox .liste-nav-principale li:not(:last-child) {
  margin-right: 4.8rem;
}

.sans-gap-flexbox .element-liste:not(:last-child) {
  margin-bottom: 1.6rem;
}

.sans-gap-flexbox .icone-liste:not(:last-child) {
  margin-right: 1.6rem;
}

.sans-gap-flexbox .visages-livres {
  margin-right: 1.6rem;
}

.sans-gap-flexbox .attribut-plat:not(:last-child) {
  margin-bottom: 2rem;
}

.sans-gap-flexbox .icone-plat {
  margin-right: 1.6rem;
}

.sans-gap-flexbox .ligne-pied div:not(:last-child) {
  margin-right: 6.4rem;
}

.sans-gap-flexbox .liens-sociaux li:not(:last-child) {
  margin-right: 2.4rem;
}

.sans-gap-flexbox .nav-pied li:not(:last-child) {
  margin-bottom: 2.4rem;
}

@media (max-width: 75em) {
  .sans-gap-flexbox .liste-nav-principale li:not(:last-child) {
    margin-right: 3.2rem;
  }
}

@media (max-width: 59em) {
  .sans-gap-flexbox .liste-nav-principale li:not(:last-child) {
    margin-right: 0;
    margin-bottom: 4.8rem;
  }
}
*/
