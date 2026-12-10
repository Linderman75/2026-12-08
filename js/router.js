import { loadThumbnail } from "./thumbnail.js";
import { loadEditor } from "./editor.js";
export function ManageRoot() {
  const path = location.pathname;
  if (path.startsWith("/editor")) {
    console.log("chargement/editor");
    loadEditor();
  } else if (path === "/thumbnail") {
    console.log("chargement/thumbnail");
    loadThumbnail();
  } else {
    console.log("chargement /");
  }
}
