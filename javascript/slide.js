let slideContainer = document.getElementById("slide-container");
document.addEventListener("DOMContentLoaded", function () {
  slideContainer = document.getElementById("slide-container");
});

let indexActuel = 0;
let navigationActive = false; // ← NOUVEAU
const liste = window.listeProduits || [];

function afficherProduit(numero) {
  if (liste[numero]) {
    slideContainer.querySelector("ul").textContent = liste[numero];
    indexActuel = numero;
    navigationActive = true; // ← AJOUTÉ
  }
}

setInterval(function () {
  if (!navigationActive) {
    afficherProduit(0);
  }
});

function changerProduit(sens) {
  let nouvelIndex = indexActuel + sens;

  if (nouvelIndex >= liste.length) {
    nouvelIndex = 0;
  } else if (nouvelIndex < 0) {
    nouvelIndex = liste.length - 1;
  }
  afficherProduit(nouvelIndex);
}

// BOUTTON PREV
document.getElementById("slide-prev").addEventListener("click", function () {
  changerProduit(-1);
});

// BOUTTON NEXT
document.getElementById("slide-next").addEventListener("click", function () {
  changerProduit(1);
});

// TOUCHE CLAVIER
document.addEventListener("keydown", function (event) {
  if (event.key === "ArrowLeft") changerProduit(-1);
  if (event.key === "ArrowRight") changerProduit(1);
});

let idJouer = null;
let delaiAuto = 2000;
let playUtilise = false;

function jouer(auto) {
  let btnPlay = document.getElementById("play");

  if (auto === true) {
    if (!playUtilise) {
      if (idRandom) {
        clearInterval(idRandom);
        idRandom = null;
      }
      idJouer = setInterval(function () {
        navigationActive = false;
        let prochain = (indexActuel + 1) % window.listeProduits.length;
        afficherProduit(prochain);
      }, delaiAuto);
      playUtilise = true;
      btnPlay.classList.add("utilise"); // ← GRIS
      console.log("Play activé (gris)");
    }
  } else if (auto === false) {
    // ← Stop Play
    clearInterval(idJouer);
    idJouer = null;
    
    // ← Stop Random
    if(idRandom) {
        clearInterval(idRandom);
        idRandom = null;
    }
    
    playUtilise = false;
    btnPlay.classList.remove('utilise');
    console.log("Stop → TOUT arrêté");
}
}

//BOUTON PLAY
document.getElementById("play").addEventListener("click", function () {
  if (!playUtilise) {
    // Bloque si gris
    jouer(true);
}

});

// Bouton STOP (réactive play)
document.getElementById("stop").addEventListener("click", function () {
  jouer(false);
});

// Bouton ALEATOIRE

let idRandom = null;

function jouerAleatoire() {
  // ← AJOUTE ÇA
  const liste = window.listeProduits || [];
  if (liste.length > 0) {
    let rand = Math.floor(Math.random() * liste.length);
    afficherProduit(rand);
  }
}

function autoAleatoire(actif) {
  if (actif === true) {
    idRandom = setInterval(jouerAleatoire, 1500);
  } else {
    clearInterval(idRandom);
    idRandom = null;
  }
}

document.getElementById("random").addEventListener("click", function () {
  autoAleatoire(true);
  console.log(`random lancé`);
  
});
