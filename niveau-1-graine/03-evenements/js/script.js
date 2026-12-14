// =========================================================
// Fiche pratique : réussir son paillage — exercice 03
// Chaque TODO correspond à une étape du README.
// Rappel : un événement = un type (« click ») + une fonction à exécuter.
//   element.addEventListener("click", function (evenement) { ... });
// =========================================================

// ===== SÉLECTION DES ÉLÉMENTS (fournie, comme à l'exercice 02) =====
const fiche = document.querySelector("#fiche");
const boutonEtapes = document.querySelector("#bouton-etapes");
const listeEtapes = document.querySelector("#etapes");
const boutonDiminuer = document.querySelector("#bouton-diminuer");
const boutonAgrandir = document.querySelector("#bouton-agrandir");
const boutonLecture = document.querySelector("#bouton-lecture");
const champSurface = document.querySelector("#surface");
const resultatPaillage = document.querySelector("#resultat-paillage");
const boutonsMateriaux = document.querySelectorAll(".materiau");
const descriptionMateriau = document.querySelector("#description-materiau");
const formulaireQuestion = document.querySelector("#formulaire-question");
const champPrenom = document.querySelector("#prenom");
const confirmation = document.querySelector("#confirmation");
const boutonAstuce = document.querySelector("#bouton-astuce");
const texteAstuce = document.querySelector("#texte-astuce");


// ===== ÉTAPE 1 : AFFICHER / MASQUER LES ÉTAPES =====
// TODO 1 : au clic sur boutonEtapes, basculez la classe « cache » de
// listeEtapes, mettez à jour aria-expanded et le texte du bouton.
 boutonEtapes.addEventListener("click", function() {
    const estMasquer = listeEtapes.classList.toggle("cache");
    boutonEtapes.setAttribute("aria-expanded", String(!estMasquer));
    boutonEtapes.textContent = estMasquer ? "Afficher les étapes" : "Masquer les étapes";
});

// ===== ÉTAPE 2 : L'OBJET ÉVÉNEMENT =====
// TODO 2 : écoutez le clic sur toute la fiche et affichez dans la console
// evenement.target et evenement.currentTarget. Que remarquez-vous ?
fiche.addEventListener("click", function(evenement) {
    console.log(evenement.target);
    console.log(evenement.currentTarget);
});

// ===== ÉTAPE 3 : TAILLE DU TEXTE =====
// TODO 3 : boutons A− et A+ : faites évoluer une variable niveauTaille
// (de -1 à 2) et écrivez-la dans data-taille du <body>.
let niveauTaille = 0;

function mettreAJourTaille() {
    document.body.dataset.taille = String(niveauTaille);
}

boutonAgrandir.addEventListener("click", function() {
    niveauTaille = Math.min(2, niveauTaille + 1);
    mettreAJourTaille();
});

boutonDiminuer.addEventListener("click", function() {
    niveauTaille = Math.max(-1, niveauTaille - 1);
    mettreAJourTaille();
});

// ===== ÉTAPE 4 : MODE LECTURE =====
// TODO 4 : au clic sur boutonLecture, basculez la classe « mode-lecture »
// sur le <body> et mettez à jour aria-pressed.

function basculerModeLecture(){
    const lecture = document.body.classList.toggle("mode-lecture");
    boutonLecture.setAttribute("aria-pressed", String(lecture));
}

boutonLecture.addEventListener("click", basculerModeLecture);
// ===== ÉTAPE 5 : CALCULATEUR (ÉVÉNEMENT input) =====
// TODO 5 : à chaque frappe dans champSurface, calculez les litres de
// paillage (50 L par m²) et le nombre de brouettes (80 L), et écrivez-les
// dans resultatPaillage.
champSurface.addEventListener("input",function(){
    const surface = Number(champSurface.value);

    if(champSurface.value === "" || Number.isNaN(surface) || surface <= 0 ){
        resultatPaillage.textContent = "Entrez une surface en m² supérieure a 0.";
        return;
    }

    const litres = surface * 50;
    const brouettes = Math.ceil(litres / 80);

    resultatPaillage.textContent = "il vous environ " + litres + "litres de paillage , soit" + brouettes + "brouette(s)" 
});

// ===== ÉTAPE 6 : SURVOL ET FOCUS =====
// TODO 6 : pour chaque bouton de matériau, affichez sa description
// (data-description) dans descriptionMateriau au survol et au focus.
function afficherDescription(evenement){
    descriptionMateriau.textContent = evenement.currentTarget.dataset.description;
}
    boutonsMateriaux.forEach((bouton) => {
        bouton.addEventListener("mouseover" , afficherDescription);
        bouton.addEventListener("focus" , afficherDescription);
        
    });


// ===== ÉTAPE 7 : LE CLAVIER =====
// TODO 7 : sur document, touche Échap = masquer les étapes ; touche « l » =
// mode lecture (sauf quand on écrit dans un champ).
document.addEventListener("keydown" , function(evenement){
    if(evenement.key === "Escape"){
    const lis = listeEtapes.classList.add("cache");
    listeEtapes.setAttribute("aria-expanded","false");
    boutonEtapes.textContent = "Afficher les étapes";
    }
    else if(evenement.key === "l"){
        basculerModeLecture ();
    }
    console.log(evenement.key);
})

// ===== ÉTAPE 8 : ENVOI D'UN FORMULAIRE =====
// TODO 8 : à l'envoi du formulaire, empêchez le rechargement de la page et
// affichez un message de remerciement dans confirmation.
formulaireQuestion.addEventListener("submit" , function (evenement) {
evenement.preventDefault();
let prenom = champPrenom.value.trim();;
confirmation.textContent = `Merci ${prenom}! Un Animateur vous repondra Bientot `    
formulaireQuestion.reset();
})

// ===== ÉTAPE 9 : UN ÉCOUTEUR QUI SE RETIRE =====
// TODO 9 : le bouton d'astuce ne doit fonctionner qu'une fois : écrivez une
// fonction nommée revelerAstuce et retirez-la avec removeEventListener.
function revelerAstuce(){
    texteAstuce.textContent = "Arroser Avant  de pailler ";
    boutonAstuce.disabled = true;
    boutonAstuce.removeEventListener("click",revelerAstuce)
}
boutonAstuce.addEventListener("click",revelerAstuce);