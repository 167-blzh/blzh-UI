import { App } from "vue";
import blzhInput from "./input.vue";

blzhInput.install = (app: App): void => {
  app.component(blzhInput.name || "blzh-input", blzhInput);
};

export default blzhInput;
