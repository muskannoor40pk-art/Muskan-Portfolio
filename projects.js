const { useState, useEffect, useRef } = React;
const h = React.createElement;

function Item({ p, i }) {
  const ref = useRef(null);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { ref.current.classList.add("in"); io.disconnect(); }
    }, { threshold: 0.15 });
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);
  return h("article", { className: "t-item", ref },
    h("span", { className: "t-dot" }, String(i + 1).padStart(2, "0")),
    h("div", { className: "t-card" },
      h("div", { className: "t-icon" }, p.icon),
      h("div", { className: "t-body" },
        h("p", { className: "t-tag" }, p.tag),
        h("h3", null, p.title),
        h("p", { className: "t-desc" }, p.desc),
        h("a", { className: "t-link", href: p.url, target: "_blank", rel: "noopener" }, "Live demo \u2197"))));
}

function Projects() {
  const all = window.PROJECTS || [];
  const [filter, setFilter] = useState("All");
  if (!all.length) return h("p", { className: "t-desc" }, "Run build_projects.py to create projects-data.js");
  const tags = ["All", ...new Set(all.map((p) => p.tag))];
  const list = filter === "All" ? all : all.filter((p) => p.tag === filter);
  return h("div", null,
    h("div", { className: "filters" }, tags.map((t) =>
      h("button", { key: t, className: t === filter ? "on" : "", onClick: () => setFilter(t) }, t))),
    h("div", { className: "timeline" }, list.map((p, i) => h(Item, { key: p.title, p, i }))));
}

ReactDOM.createRoot(document.getElementById("projects-root")).render(h(Projects));