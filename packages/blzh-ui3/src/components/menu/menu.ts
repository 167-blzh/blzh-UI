import { App } from "vue";
import blzhMenu from "./menu.vue";

blzhMenu.install = (app: App): void => {
  app.component(blzhMenu.name || "blzh-menu", blzhMenu);
};

export default blzhMenu;
