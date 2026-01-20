const ajouter = document.getElementById("ajout");

const vider = document.getElementById("vider");

const tousLesLi = document.querySelectorAll("ul li");
const ul = document.querySelector("ul");

const compteur = document.getElementById("compteur");

//COMPTEUR DES PRODUITS

function majCompteur() {
  compteur.textContent = produits.length;
}

let produits = [];

for (let li of tousLesLi) {
  const texteProduit = li.firstChild.textContent.trim();
  produits.push(texteProduit);
}
majCompteur();
console.log(produits);

//AJOUTER DES PRODUITS
ajouter.addEventListener("click", function () {
  console.log("bouton cliqué");

  const info = prompt("Votre produit").toUpperCase();
  console.log(`Produit saisi : ${info} `);

  produits.push(info);

  console.log(produits);
  window.listeProduits = produits;
  if (window.resetSlide) {
    window.resetSlide(); // Reset slide
  }

  const li = document.createElement("li");
  const btnDelete = document.createElement("button");

  li.classList.add("delete");
  li.textContent = `${info} `;

  btnDelete.classList.add("supp");
  btnDelete.textContent = ` X`;

  li.appendChild(btnDelete);
  ul.appendChild(li);
  majCompteur();
});

//SUPPRIMER UN PRODUITS
ul.addEventListener("click", function (event) {
  if (event.target.classList.contains("supp")) {
    const liSuppr = event.target.closest("li");
    const texteASuppr = liSuppr.firstChild.textContent.trim();

    console.log("AVANT:", produits);

    const nouvelleListe = [];

    for (let i = 0; i < produits.length; i++) {
      if (produits[i] !== texteASuppr) {
        nouvelleListe.push(produits[i]);
      }
    }

    produits = nouvelleListe;
    window.listeProduits = produits;
    if (window.resetSlide) {
      window.resetSlide(); // Reset slide
    }
    liSuppr.remove();
    majCompteur();
    console.log("APRÈS:", produits);
  }
});

//SUPPRIMER TOUS LES PRODUITS
vider.addEventListener("click", function () {
  ul.innerHTML = "";
  produits = [];
  majCompteur();
  console.log(`Liste vidé: ${produits}`);
  alert(`Votre listes à été vidé`);
});

window.listeProduits = produits;
if (window.resetSlide) {
  window.resetSlide(); // Reset slide
}
