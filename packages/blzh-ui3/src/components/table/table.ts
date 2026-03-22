import { App } from "vue";
import blzhTable from "./table.vue";

blzhTable.install = (app: App): void => {
  app.component(blzhTable.name || "blzh-table", blzhTable);
};

export default blzhTable;
