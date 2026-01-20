# Énoncé - Application Liste de Courses

## Version 1 (V1) - Fonctionnalités de base

### Objectif
Créer une application web simple permettant de gérer une liste de courses avec les fonctionnalités de base.

### Fonctionnalités requises

#### 1. Affichage de la liste
- Afficher la liste des produits en majuscules
- Afficher le nombre total de produits dans la liste
- La liste doit être initialisée avec quelques produits par défaut (ex: Pommes, Poires, Pêches, Abricots)

#### 2. Ajout de produits
- Bouton "Ajouter un produit" qui permet d'ajouter un nouveau produit à la liste
- Le produit doit être saisi via une boîte de dialogue (`window.prompt`)
- Le produit ajouté doit être converti en majuscules avant d'être ajouté à la liste
- La liste doit être mise à jour automatiquement après l'ajout

#### 3. Suppression de produits
- Chaque produit de la liste doit avoir un bouton de suppression (x)
- Au clic sur le bouton, le produit correspondant doit être supprimé de la liste
- La liste et le compteur doivent être mis à jour après la suppression

#### 4. Vider la liste
- Bouton "Vider ma liste de courses" qui supprime tous les produits de la liste
- Afficher une alerte de confirmation après avoir vidé la liste

#### 5. Structure technique
- Utiliser un tableau JavaScript pour stocker les produits
- Utiliser des fonctions pour organiser le code
- Gérer les événements avec `addEventListener`
- Afficher les messages dans la console pour le débogage

---

## Version 2 (V2) - Ajout du slide

### Objectif
Ajouter une fonctionnalité de slide permettant de visualiser les produits de la liste de manière interactive.

### Fonctionnalités supplémentaires à ajouter

#### 1. Section slide
- Créer une nouvelle section en bas de la page avec un affichage slide
- Le slide doit afficher un produit à la fois de la liste
- Le slide doit être synchronisé avec la liste principale (ajout/suppression)

#### 2. Navigation manuelle
- **Chevrons gauche/droite** : Permettre de naviguer manuellement entre les produits
  - Chevron gauche (◀) : Afficher le produit précédent
  - Chevron droite (▶) : Afficher le produit suivant
  - La navigation doit être circulaire (après le dernier, revenir au premier)

#### 3. Navigation au clavier
- Utiliser les **flèches du clavier** pour naviguer :
  - Flèche gauche (←) : Produit précédent
  - Flèche droite (→) : Produit suivant

#### 4. Défilement automatique
- **Bouton Play** : Démarrer le défilement automatique séquentiel
  - Les produits défilent automatiquement toutes les 2 secondes
  - Passage automatique au produit suivant
- **Bouton Stop** : Arrêter le défilement automatique
  - Le bouton Stop doit être désactivé quand le slide est arrêté
  - Le bouton Play doit être désactivé quand le slide est en cours

#### 5. Mode aléatoire
- **Bouton Aléatoire** : Permet d'afficher un produit au hasard
  - En mode pause : Affiche un produit aléatoire immédiatement
  - En mode lecture : Active le défilement automatique en mode aléatoire (produits affichés au hasard toutes les 2 secondes)

#### 6. Structure technique
- Créer un **nouveau fichier JavaScript** (`js/slide.js`) dans le dossier `js` pour gérer toute la logique du slide
- Organiser les fichiers JavaScript dans le dossier `js/` et les fichiers CSS dans le dossier `css/`
- Le slide doit pouvoir accéder à la liste de produits depuis le fichier principal
- Synchroniser automatiquement le slide avec les modifications de la liste
- Gérer les différents modes (séquentiel, aléatoire, manuel)

#### 7. Interface utilisateur
- Design cohérent avec le reste de l'application
- Boutons avec états visuels (désactivé, hover, active)
- Affichage clair du produit actuel dans le slide
- Message informatif quand la liste est vide

---

## Structure des fichiers

### Version 1
```
MaListeDescourses/
├── maList.html
├── css/
│   └── maListe.css
└── js/
    └── maListe.js
```

### Version 2
```
MaListeDescourses/
├── maList.html
├── css/
│   └── maListe.css
└── js/
    ├── maListe.js
    └── slide.js (nouveau fichier)
```

---

## Contraintes techniques

- Utiliser JavaScript vanilla (pas de framework)
- Mode strict activé (`'use strict'`)
- Code commenté et organisé
- Gestion des événements avec `addEventListener`
- Synchronisation entre la liste principale et le slide
- Gestion des cas limites (liste vide, navigation circulaire)

---

A vous de jouer !
