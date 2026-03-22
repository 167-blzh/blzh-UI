import { App } from "vue";
import blzhButton from "./button.vue";

blzhButton.install = (app: App): void => {
  app.component(blzhButton.name || "blzh-button", blzhButton);
};
export default blzhButton;
