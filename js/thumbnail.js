export function loadThumbnail() {
  const loadHtml = fetch("/pages/thumbnail.html").then(function (response) {
    return response.text();
  });
  loadHtml.then(function (html) {
    document.querySelector("article").innerHTML = html;
  });
}
