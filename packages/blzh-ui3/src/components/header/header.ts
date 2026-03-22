import { App } from "vue";
import blzhHeader from "./header.vue";

blzhHeader.install = (app: App): void => {
  app.component(blzhHeader.name || "blzh-header", blzhHeader);
};

export default blzhHeader;
