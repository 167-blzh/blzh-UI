import { App } from "vue";
import blzhBackTop from "./backtop.vue";

blzhBackTop.install = (app: App): void => {
  app.component(blzhBackTop.name || "blzh-backTop", blzhBackTop);
};

export default blzhBackTop;
