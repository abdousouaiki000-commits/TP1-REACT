# 📘 TP React – Composants et Props

## 📌 Description

Ce projet est un TP React dont l’objectif est de comprendre et maîtriser :

* La création de composants
* L’utilisation des props
* La validation avec PropTypes
* L’affichage dynamique avec des listes (`map`)

---

## 🛠️ Technologies utilisées

* React.js
* JavaScript (ES6)
* Node.js / npm
* PropTypes

---

## 📁 Structure du projet

```
src/
│── App.js
│── Greeting.js
│── HelloWorld.js
│── Profil.js
│── Voiture.js
│── ListeCourses.js
│── index.js

```
![img_1.png](img_1.png)
---

## ⚙️ Installation et exécution

### 1. Cloner le projet

```bash
git clone <lien-du-repo>
cd tp1-react
```

### 2. Installer les dépendances

```bash
npm install
```

### 3. Lancer le projet

```bash
npm start
```

➡️ L’application sera disponible sur :
http://localhost:3000

---

## 📚 Composants réalisés

### 🔹 HelloWorld

Affiche un simple message :

```jsx
<h1>Hello World</h1>
```

---

### 🔹 Greeting

Affiche un message personnalisé avec une prop :


```jsx
<Greeting prenom="Alice" />
```

✔️ Résultat :

```
![img_3.png](img_3.png)
```

---

### 🔹 Profil

Affiche un profil utilisateur avec image et nom.

#### Props :

* `utilisateur` (objet)

    * `nom`
    * `photo`
* `taille` (nombre, optionnel)

#### Exemple :

```jsx
<Profil 
  utilisateur={{ nom: "Ali", photo: "image.jpg" }} 
  taille={120} 
/>
```
![img_5.png](img_5.png)
---

### 🔹 Voiture

Affiche les informations d’une voiture.

#### Props :

* `marque`
* `modele`
* `couleur`

#### Exemple :

```jsx
<Voiture marque="BMW" modele="X5" couleur="Noir" />
```

✔️ Résultat :

![Screenshot 2026-03-18 152303.png](../OneDrive/Pictures/Screenshots/Screenshot%202026-03-18%20152303.png)
```
Voiture : BMW X5, Couleur : Noir
```


### 🔹 ListeCourses

Affiche une liste dynamique avec `.map()`

#### Props :

* `elements` (tableau de chaînes)

#### Exemple :

```jsx
<ListeCourses elements={['Pain', 'Lait', 'Oeufs']} />
```

✔️ Résultat :

* Pain
* Lait
* Oeufs

---
![img_6.png](img_6.png)
## ✅ Validation avec PropTypes

Chaque composant utilise `PropTypes` pour :

* Vérifier les types
* Éviter les erreurs
* Rendre le code plus robuste

Exemple :

```javascript
Voiture.propTypes = {
  marque: PropTypes.string.isRequired,
};
```

---

## 🎯 Objectifs pédagogiques

* Comprendre les composants React
* Utiliser les props
* Structurer un projet React
* Afficher des données dynamiques
* Valider les données avec PropTypes

---

## 🧪 Tests

Les composants ont été testés en les intégrant dans `App.js` avec différentes valeurs de props.

---

## 🚀 Améliorations possibles

* Ajouter du CSS pour améliorer le design
* Ajouter des événements (onclick)
* Transformer les composants en composants avec état (useState)
* Ajouter une API externe

---

## 👨‍💻 Auteur

* Nom : Abderrahmane Souaiki

---

## 📌 Remarque

Ce TP est destiné à l’apprentissage des bases de React. Il peut être amélioré et étendu selon les besoins.

---
