
(function () {
  function renderKnowledgeGraph() {
    const root = document.getElementById("knowledge-graph");
    const data = window.BOOK_DATA;
    if (!root || !data) return;
    const width = 900;
    const height = 420;
    const nodeW = 92;
    const nodeH = 42;
    const levels = [
      ["ch01", "ch02"],
      ["ch03", "ch04", "ch05", "ch06", "ch07", "ch08"],
      ["ch09", "ch10"],
      ["ch11", "ch12", "ch13", "ch14", "ch15", "ch16"],
    ];
    const pos = {};
    levels.forEach((level, li) => {
      const x = 40 + li * 210;
      const gap = (height - 70) / Math.max(1, level.length - 1);
      level.forEach((cid, i) => {
        pos[cid] = { x, y: 26 + i * gap };
      });
    });
    const chapter = (cid) => data.chapters.find((ch) => ch.id === cid);
    const edges = data.graphEdges.map((edge) => {
      const a = pos[edge.fromChapter];
      const b = pos[edge.toChapter];
      if (!a || !b) return "";
      const x1 = a.x + nodeW;
      const y1 = a.y + nodeH / 2;
      const x2 = b.x;
      const y2 = b.y + nodeH / 2;
      const mx = (x1 + x2) / 2;
      const my = (y1 + y2) / 2;
      return `<path class="graph-edge" d="M ${x1} ${y1} C ${mx} ${y1}, ${mx} ${y2}, ${x2} ${y2}" fill="none"/><text class="graph-label" x="${mx - 34}" y="${my - 4}">${edge.relation.split(" ")[0]}</text>`;
    }).join("");
    const nodes = Object.entries(pos).map(([cid, p]) => {
      const ch = chapter(cid);
      return `<a href="chapters/${ch.slug}.html" class="graph-node"><rect x="${p.x}" y="${p.y}" width="${nodeW}" height="${nodeH}" rx="8"></rect><text x="${p.x + 10}" y="${p.y + 18}">第${ch.number}章</text><text x="${p.x + 10}" y="${p.y + 34}">${ch.title.slice(0, 5)}</text></a>`;
    }).join("");
    root.innerHTML = `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="章节依赖图">${edges}${nodes}</svg>`;
  }

  window.BookVisualizations = { renderKnowledgeGraph };
})();
