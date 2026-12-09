// 1. Nombre d'articles
    let Baguette_tradition = Number(prompt("Combien de baguette?"))
    let Lait_demi_écrémé = Number(prompt("Combien de milk boutle?"))
    let Oeufs = Number(prompt("Combien d'eggs?"))
    let Pommes_Golden = Number(prompt("Combien de apples?"))
    let Spaghetti = Number(prompt("Combien de spagetti?"))
    let Poulet_fermier = Number(prompt("Combien de fried chiken"))
    let Fromage_râpé = Number(prompt("Combien de fromage rapé?"))
    let Yaourt_nature = Number(prompt("Combien de yogurt?"))
    let Jus_orange = Number(prompt("Combien d'orange jus?"))
    //creation de liste  
// Cette ligne crée le tableau inventaire. Chaque objet { } représente un produit.
    let liste = [
 // nom : texte affiché ; quantite : nombre saisi dans le prompt.
    { nom: "Baguette", quantite: Baguette_tradition },
    { nom: "Lait", quantite: Lait_demi_écrémé },
    { nom: "eggs", quantite: Oeufs },
    { nom: "apples", quantite: Pommes_Golden},
    { nom: "Spaghetti", quantite: Spaghetti },
    { nom: "fried chiken", quantite: Poulet_fermier },
    { nom: "cheese", quantite: Fromage_râpé},
    { nom: "Yogurt",quantite: Yaourt_nature },
    { nom: "orange jus", quantite: Jus_orange},
];
// Affiche le tableau dans la console du navigateur.
console.table(liste)
    

//2. Prix de l'article
let prix_Baguette_tradition = 1.10;
let prix_Lait_demi_écrémé = 1.05;
let prix_Oeufs = 0.2875;
let prix_Pommes_Golden = 0.37;
let prix_Spaghetti = 1.29;
let prix_Poulet_fermier = 8.90;
let prix_Fromage_râpé = 2.35;
let prix_Yaourt_nature= 0.28;
let prix_Jus_orange = 1.89;     
//console.log (prix_Baguette_tradition, prix_Lait_demi_écrémé, prix_Oeufs, prix_Pommes_Golden, prix_Spaghetti,prix_Poulet_fermier,prix_Fromage_râpé,prix_Yaourt_nature,prix_Jus_orange);

//3. Prix total de chaque article
let prix_final1 = Baguette_tradition * prix_Baguette_tradition;
let prix_final2 = Lait_demi_écrémé * prix_Lait_demi_écrémé;
let prix_final3 = Oeufs * prix_Oeufs;
let prix_final4 = Pommes_Golden * prix_Pommes_Golden
let prix_final5 = Spaghetti * prix_Spaghetti
let prix_final6 = Poulet_fermier * prix_Poulet_fermier
let prix_final7 = Fromage_râpé * prix_Fromage_râpé
let prix_final8 = Yaourt_nature * prix_Yaourt_nature
let prix_final9 = Jus_orange * prix_Jus_orange
//console.log (prix_final1, prix_final2, prix_final3, prix_final4, prix_final5, prix_final6, prix_final7, prix_final8, prix_final9);

//4. Prix total tout court 

let prix_total = prix_final1 + prix_final2 + prix_final3 + prix_final4 + prix_final5 + prix_final6 + prix_final7 + prix_final8 + prix_final9;
alert (`Total à payer : ${prix_total.toFixed(2)} €`);

//5 Remise si prix > 15
if (prix_total > 15) {
    alert("congrats u have a discount^^!!!")
    prix_total = prix_total * 0.90;
}
alert(`Total à payer : ${prix_total.toFixed(2)} €`);
// tests done by amin