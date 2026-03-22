import blzhButton from "./button/button.js";
import blzhTable from "./table/table.js";
import blzhInput from "./input/input.js";
import blzhAlertConstructor from "./alert/alert.js";
import blzhCheckbox from "./checkbox/checkbox.js";
import blzhSelect from "./select/select.js";
import blzhSelectOption from "./select-option/option.js";
import blzhBackTop from "./backtop/backtop.js";
import blzhHeader from "./header/header.js";
import blzhCard from "./card/card.js";
import blzhMenu from "./menu/menu.js";

// 组件列表
const elmPlusComponents = [
  blzhButton,
  blzhTable,
  blzhInput,
  blzhCheckbox,
  blzhSelect,
  blzhSelectOption,
  blzhBackTop,
  blzhHeader,
  blzhCard,
  blzhMenu,
];

// 安装方法：全局注册静态组件
const install = (app: any) => {
  elmPlusComponents.forEach((comp) => app.use(comp));
  app.config.globalProperties.$alert = blzhAlertConstructor; // 挂载动态调用方法
  app.provide("blzhAlert", blzhAlertConstructor);
};

// 默认导出：包含 install 方法和动态调用方法
export default {
  install,
};

// 单独导出组件
export {
  blzhButton,
  blzhTable,
  blzhInput,
  blzhCheckbox,
  blzhSelect,
  blzhSelectOption,
  blzhBackTop,
  blzhHeader,
  blzhCard,
  blzhMenu,
  blzhAlertConstructor as blzhAlert, // 导出动态调用方法
};
