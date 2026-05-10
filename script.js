const listeCitations = [
    { texte: "Le seul moyen de faire du bon travail est d'aimer ce que vous faites.", auteur: "Steve Jobs" },
    { texte: "Le code est comme l'humour. Quand on doit l'expliquer, c'est qu'il est mauvais.", auteur: "Cory House" },
    { texte: "D'abord, résolvez le problème. Ensuite, écrivez le code.", auteur: "John Johnson" },
    { texte: "La simplicité est la sophistication suprême.", auteur: "Léonard de Vinci" },
    { texte: "Un bon développeur regarde des deux côtés avant de traverser une rue à sens unique.", auteur: "Doug Linder" }
];

const baliseTexte = document.getElementById('texte-citation');
const baliseAuteur = document.getElementById('auteur-citation');
const bouton = document.getElementById('bouton-declencheur');

function changerContenu() {
    const hasard = Math.floor(Math.random() * listeCitations.length);
    
    baliseTexte.innerText = `"${listeCitations[hasard].texte}"`;
    baliseAuteur.innerText = `- ${listeCitations[hasard].auteur}`;
    
    const couleurs = ['#e63946', '#2a9d8f', '#457b9d', '#f4a261'];
    const couleurAleatoire = couleurs[Math.floor(Math.random() * couleurs.length)];
    baliseAuteur.style.color = couleurAleatoire;
}

bouton.addEventListener('click', changerContenu);