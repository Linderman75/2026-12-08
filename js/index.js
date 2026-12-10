import { ManageRoot } from "./router.js";
let aNavsLink = document.querySelectorAll("nav a");

aNavsLink.forEach(function (element) {
  element.addEventListener("click", function (evt) {
    evt.preventDefault();
    history.pushState(undefined, undefined, element.getAttribute("href"));
    ManageRoot();
  });
});

document.addEventListener("DOMContentLoaded", ManageRoot);
 