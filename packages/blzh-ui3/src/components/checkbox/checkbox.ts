import { App } from "vue";
import blzhCheckbox from "./checkbox.vue";

blzhCheckbox.install = (app: App): void => {
  app.component(blzhCheckbox.name || "blzh-checkbox", blzhCheckbox);
};

export default blzhCheckbox;
