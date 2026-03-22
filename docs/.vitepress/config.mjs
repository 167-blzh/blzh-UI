import { defineConfig } from "vitepress";
import path from "path"; // 引入 path 模块

export default defineConfig({
  title: "blzh-UI",
  description: "a  vue3 ui",
  head: [["link", { rel: "icon", href: "/images/logo.png" }]],
  themeConfig: {
    logo: "/images/logo.png",
    nav: [
      { text: "首页", link: "/" },
      { text: "blzh-ui3组件", link: "/components/blzh-ui3/blzh-button" },
    ],

    sidebar: {
      "/guide/blzh-ui3/": [
        {
          text: "blzh-UI3 指南",
          items: [
            { text: "安装", link: "/guide/blzh-ui3/install" },
            { text: "快速开始", link: "/guide/blzh-ui3/use" },
          ],
        },
      ],

      "/components/blzh-ui3/": [
        {
          text: "基础组件",
          items: [
            { text: "blzh-button", link: "/components/blzh-ui3/blzh-button" },
          ],
        },
        {
          text: "表单组件",
          items: [
            {
              text: "blzh-checkbox",
              link: "/components/blzh-ui3/blzh-checkbox",
            },
            { text: "blzh-input", link: "/components/blzh-ui3/blzh-input" },
            { text: "blzh-select", link: "/components/blzh-ui3/blzh-select" },
          ],
        },
        {
          text: "数据展示",
          items: [
            { text: "blzh-table", link: "/components/blzh-ui3/blzh-table" },
            { text: "blzh-card", link: "/components/blzh-ui3/blzh-card" },
          ],
        },
        {
          text: "导航组件",
          items: [
            { text: "blzh-backTop", link: "/components/blzh-ui3/blzh-backTop" },
            { text: "blzh-header", link: "/components/blzh-ui3/blzh-header" },
            { text: "blzh-menu", link: "/components/blzh-ui3/blzh-menu" },
          ],
        },
        {
          text: "反馈组件",
          items: [
            { text: "blzh-alert", link: "/components/blzh-ui3/blzh-alert" },
          ],
        },
      ],
    },

    socialLinks: [{ icon: "github", link: "https://github.com/167-blzh/blzh-UI" }],
  },
  vite: {
    resolve: {
      alias: {
        "@packages": path.resolve(__dirname, "../../packages"), // 根据实际路径调整
      },
    },
    css: {
      css: {
        minify: false,
      },
    },
  },
  base: "/blzh-UI/",
});
