// alert("Code ok");
// confirm("confirmer");

// console.log("log");
// console.warn("attention");
// console.error("erreur");
// console.trace("log avec stack");




function domLoaded() {
  var balise = document.getElementById("js-work"); //on cible la div js-work
  balise.innerHTML = "AHAH !!!!!!!!!!"; //on lui injecte la chaine de caractere AHAHA!!!! pour remplacer le texte qui a été mis dans le html
}

/*
    Lance la fonction domLoaded quand le contenu du DOM est chargé
*/
document.addEventListener("DOMContentLoaded", domLoaded);
