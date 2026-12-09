import { emptyMeme, getImagesPromise } from "./ressources.js";
let currentMeme = { ...emptyMeme };

export function loadEditor() {
  //appel reseau + transformation du resultat en text
  const appelReseau = fetch("/pages/editor.html").then(function (resp) {
    return resp.text();
  });
  //depuis le resultat transformé , une fois fiini effecture le changement de contenu
  appelReseau.then(function (html) {
    const article = document.querySelector("article");
    article.innerHTML = html;
    fillSelect();
  });
}

function fillSelect() {
  const select = document.forms["meme-form"]["image"];
  select.innerHTML = '<option value="-1">no image</option>';
  const ImagesPromise = getImagesPromise();
  ImagesPromise.then(function (images) {
    images.forEach(function (image) {
      const opt = document.createElement("option");
      opt.value = image.id;
      opt.innerHTML = image.name;
      select.appendChild(opt);
    });
    fillInputs(currentMeme);
  });
}

function fillInputs(meme) {
  const form = document.forms["meme-form"];

  form["titre"].value = meme.titre;
  form["image"].value = meme.imageID;
  form["fontSize"].value = meme.fontSize;
  form["fontWeight"].value = meme.fontWeight;
  form["x"].value = meme.x;
  form["y"].value = meme.y;
  form["text"].value = meme.text;
  form["frameSizeX"].value = meme.frameSizeX;
  form["frameSizeY"].value = meme.frameSizeY;
  form["underline"].checked = meme.underline;
  form["italic"].checked = meme.italic;
}

function renderSvg(meme) {
  const svg = document.querySelector("article #viewer  svg");



  const text = svg.querySelector("text");
  text.innerHTML = meme.text;

  text.style.fontWeight = meme.fontWeight;
  text.style.fontSize = meme.fontSize;
  text.setAttribute("x", meme.x);
  text.setAttribute("y", meme.y);
  text.setAttribute("fill", meme.color);

  text.setAttribute("font-style", meme.italic ? "italic" : "normal"); // ceci est une ternaire
  text.setAttribute("text-decoration" ? "underline" : "none"); // ceci est une ternaire
}
