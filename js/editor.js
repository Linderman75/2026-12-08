function loadEditor() {
  const appelReseau = fetch("/pages/editor.html").then(function (resp) {
    return resp.text();
  });
  appelReseau.then(function (html) {
    const article = document.querySelector("article");
    article.innerHTML = html;
  });
}

document.addEventListener("DOMContentLoaded", loadEditor);
