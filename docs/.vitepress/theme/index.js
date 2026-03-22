import Theme from "vitepress/theme";
import "./style/var.css";
import "./style/custom.css";
import BlzhUI3 from "../../../packages/blzh-ui3/dist/blzh-ui3.es.js";
import "../../../packages/blzh-ui3/dist/blzh-ui3.css";
import GiscusComment from "./GiscusComment.vue";

export default {
  ...Theme,
  enhanceApp({ app }) {
    app.use(BlzhUI3); // 注册 blzh-ui3
    app.component("GiscusComment", GiscusComment);
  },
};
