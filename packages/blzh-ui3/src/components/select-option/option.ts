import { App } from "vue";
import blzhSelectOption from "./option.vue";

blzhSelectOption.install = (app: App): void => {
  app.component(blzhSelectOption.name || "blzh-option", blzhSelectOption);
};

export default blzhSelectOption;
