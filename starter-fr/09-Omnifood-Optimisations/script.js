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
