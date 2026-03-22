import { App } from "vue";
import blzhSelect from "./select.vue";

blzhSelect.install = (app: App): void => {
  app.component(blzhSelect.name || "blzh-select", blzhSelect);
};

export default blzhSelect;
