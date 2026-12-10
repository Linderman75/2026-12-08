import { getAllPromises } from "./ressources.js";

export function loadThumbnail() {
  const loadHtml = fetch("/pages/thumbnail.html").then(function (response) {
    return response.text();
  });
  loadHtml.then(function (html) {
    document.querySelector("article").innerHTML = html;
    const allPromise = getAllPromises();
    allPromise.then((datas) => {
      initThumbnailContent(datas.memes, datas.images);
    });
  });
}

function initThumbnailContent(memes, images) {
  const aMeme = document.querySelector("#meme-demo");
  memes.forEach((meme) => {
    const img = images.find((image) => image.id === meme.imageId);
    console.log(img);
    const aMeme2 = aMeme.cloneNode(true);

    aMeme2.id = `meme-${meme.id}`;
    aMeme2.setAttribute("href", `/editor/${meme.id}`);
    aMeme2.querySelector("h3").innerHTML = meme.titre;

    const svg = aMeme2.querySelector("svg");
    const text = aMeme2.querySelector("text");
    let imageTag = svg.querySelector("image");

    if (imageTag) {
      imageTag.remove();
    }
    if (img) {
      imageTag = document.createElementNS(
        "http://www.w3.org/2000/svg",
        "image",
      );
      imageTag.setAttribute("href", img.url);
      svg.insertBefore(imageTag, text);
      svg.setAttribute(
        "viewBox",
        `${-meme.frameSizeX} ${-meme.frameSizeY} ${img.w + 2 * meme.frameSizeX} ${img.h + 2 * meme.frameSizeY}`,
      );
    } else {
      svg.setAttribute("viewBox", `0 0 1000 1000`);
      console.log("selctiond e aucune image");
    }

    text.innerHTML = meme.text;

    text.style.fontWeight = meme.fontWeight;
    text.style.fontSize = meme.fontSize;
    text.setAttribute("x", meme.x);
    text.setAttribute("y", meme.y);
    text.setAttribute("fill", meme.color);

    text.setAttribute("font-style", meme.italic ? "italic" : "normal"); // ceci est une ternaire
    text.setAttribute("text-decoration", meme.underline ? "underline" : "none"); // ceci est une ternaire
    aMeme.parentElement.appendChild(aMeme2);
  });
}
