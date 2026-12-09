import { loadThumbnail } from "./thumbnail.js";
import { loadEditor } from "./editor.js";
export function ManageRoot() {
  const path = location.pathname;
  switch (path) {
    case "/editor":
      console.log("/editor");
      loadEditor();

      break;

    case "/thumbnail":
      console.log("/thumbnail");
      loadThumbnail();
      break;

    default:
      console.log("chargement /");
      break;
  }
}
