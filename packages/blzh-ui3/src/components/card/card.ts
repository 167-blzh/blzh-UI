import { App } from "vue";

import blzhCard from "./card.vue";

blzhCard.install = (app: App): void => {
  app.component(blzhCard.name || "blzh-card", blzhCard);
};
export default blzhCard;
