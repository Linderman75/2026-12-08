function loadThumbmail() {
  const appelReseau = fetch("/pages/thumbmail.html").then(function (resp) {
    return resp.text()
  })

  appelReseau.then(function (html) {
    document.querySelector('article').innerHTML = html
  })
}
