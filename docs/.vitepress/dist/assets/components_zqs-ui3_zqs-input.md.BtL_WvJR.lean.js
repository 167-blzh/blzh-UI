import {
  p as h,
  B as t,
  c as k,
  o as r,
  j as i,
  G as e,
  aj as o,
  a as n,
} from "./chunks/framework.CA01M1Fe.js";
const y = JSON.parse(
    '{"title":"blzh-input","description":"","frontmatter":{"outline":"deep"},"headers":[],"relativePath":"components/blzh-ui3/blzh-input.md","filePath":"components/blzh-ui3/blzh-input.md"}',
  ),
  E = { name: "components/blzh-ui3/blzh-input.md" },
  m = Object.assign(E, {
    setup(c) {
      const a = h("");
      return (u, s) => {
        const l = t("blzh-input", !0),
          d = t("GiscusComment");
        return (
          r(),
          k("div", null, [
            s[1] ||
              (s[1] = i(
                "h1",
                { id: "blzh-input", tabindex: "-1" },
                [
                  n("blzh-input "),
                  i(
                    "a",
                    {
                      class: "header-anchor",
                      href: "#blzh-input",
                      "aria-label": 'Permalink to "blzh-input"',
                    },
                    "​",
                  ),
                ],
                -1,
              )),
            s[2] || (s[2] = i("p", null, "通过鼠标或键盘输入字符", -1)),
            s[3] ||
              (s[3] = i(
                "h2",
                { id: "基本用法", tabindex: "-1" },
                [
                  n("基本用法 "),
                  i(
                    "a",
                    {
                      class: "header-anchor",
                      href: "#基本用法",
                      "aria-label": 'Permalink to "基本用法"',
                    },
                    "​",
                  ),
                ],
                -1,
              )),
            e(
              l,
              {
                type: "text",
                placeholder: "请输入用户名",
                name: "username",
                modelValue: a.value,
                "onUpdate:modelValue": s[0] || (s[0] = (p) => (a.value = p)),
              },
              null,
              8,
              ["modelValue"],
            ),
            s[4] || (s[4] = o("", 7)),
            e(d),
          ])
        );
      };
    },
  });
export { y as __pageData, m as default };
