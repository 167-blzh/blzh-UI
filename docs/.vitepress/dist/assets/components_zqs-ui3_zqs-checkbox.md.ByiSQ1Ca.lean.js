import {
  p as k,
  B as p,
  c as r,
  o,
  j as i,
  G as n,
  aj as c,
  a,
  w as E,
} from "./chunks/framework.CA01M1Fe.js";
const F = JSON.parse(
    '{"title":"blzh-checkbox","description":"","frontmatter":{"outline":"deep"},"headers":[],"relativePath":"components/blzh-ui3/blzh-checkbox.md","filePath":"components/blzh-ui3/blzh-checkbox.md"}',
  ),
  g = { name: "components/blzh-ui3/blzh-checkbox.md" },
  b = Object.assign(g, {
    setup(y) {
      const l = k(!1),
        e = k(!1);
      return (u, s) => {
        const h = p("blzh-checkbox", !0),
          d = p("GiscusComment");
        return (
          o(),
          r("div", null, [
            s[4] ||
              (s[4] = i(
                "h1",
                { id: "blzh-checkbox", tabindex: "-1" },
                [
                  a("blzh-checkbox "),
                  i(
                    "a",
                    {
                      class: "header-anchor",
                      href: "#blzh-checkbox",
                      "aria-label": 'Permalink to "blzh-checkbox"',
                    },
                    "​",
                  ),
                ],
                -1,
              )),
            s[5] || (s[5] = i("p", null, "在一组备选项中多选", -1)),
            s[6] ||
              (s[6] = i(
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
              {
                modelValue: l.value,
                "onUpdate:modelValue": s[0] || (s[0] = (t) => (l.value = t)),
              },
              { default: E(() => s[2] || (s[2] = [a(" option1 ")])), _: 1 },
              8,
              ["modelValue"],
            ),
            n(
              h,
              {
                modelValue: e.value,
                "onUpdate:modelValue": s[1] || (s[1] = (t) => (e.value = t)),
              },
              { default: E(() => s[3] || (s[3] = [a(" option2 ")])), _: 1 },
              8,
              ["modelValue"],
            ),
            s[7] || (s[7] = c("", 7)),
            n(d),
          ])
        );
      };
    },
  });
export { F as __pageData, b as default };
