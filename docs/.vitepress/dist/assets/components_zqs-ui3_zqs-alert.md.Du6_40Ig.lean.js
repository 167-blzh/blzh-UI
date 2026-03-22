import {
  ak as k,
  B as t,
  c as d,
  o as r,
  j as i,
  G as n,
  aj as E,
  a,
  w as o,
} from "./chunks/framework.CA01M1Fe.js";
const m = JSON.parse(
    '{"title":"blzh-alert","description":"","frontmatter":{"outline":"deep"},"headers":[],"relativePath":"components/blzh-ui3/blzh-alert.md","filePath":"components/blzh-ui3/blzh-alert.md"}',
  ),
  c = { name: "components/blzh-ui3/blzh-alert.md" },
  F = Object.assign(c, {
    setup(g) {
      const { proxy: e } = k();
      function l() {
        e.$alert({
          size: "small",
          message: "这是一个警告消息！",
          type: "warning",
          duration: 3e3,
        });
      }
      return (y, s) => {
        const h = t("blzh-button"),
          p = t("GiscusComment");
        return (
          r(),
          d("div", null, [
            s[1] ||
              (s[1] = i(
                "h1",
                { id: "blzh-alert", tabindex: "-1" },
                [
                  a("blzh-alert "),
                  i(
                    "a",
                    {
                      class: "header-anchor",
                      href: "#blzh-alert",
                      "aria-label": 'Permalink to "blzh-alert"',
                    },
                    "​",
                  ),
                ],
                -1,
              )),
            s[2] || (s[2] = i("p", null, "用于主动操作后的反馈提示", -1)),
            s[3] ||
              (s[3] = i(
                "h2",
                { id: "基础用法", tabindex: "-1" },
                [
                  a("基础用法 "),
                  i(
                    "a",
                    {
                      class: "header-anchor",
                      href: "#基础用法",
                      "aria-label": 'Permalink to "基础用法"',
                    },
                    "​",
                  ),
                ],
                -1,
              )),
            n(
              h,
              { onClick: l, type: "primary" },
              { default: o(() => s[0] || (s[0] = [a("显示 Alert")])), _: 1 },
            ),
            s[4] || (s[4] = E("", 7)),
            n(p),
          ])
        );
      };
    },
  });
export { m as __pageData, F as default };
