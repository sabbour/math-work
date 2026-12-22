(function () {
  "use strict";

  // A short list of scores for each profile and app. It keeps up to 1000 checks, so the graph
  // still has old checks after the detailed results list drops them.
  const KEEP = 1000;
  const SHOWN = 30;

  function add(list, entries) {
    const found = new Map();
    for (const entry of [].concat(Array.isArray(list) ? list : [], entries || [])) {
      if (entry && entry.id && Number(entry.total) > 0 && !found.has(entry.id)) found.set(entry.id, entry);
    }
    return [...found.values()].sort((a, b) => a.at - b.at).slice(-KEEP);
  }

  const escape = value => String(value).replace(/[&<>"']/g, ch => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch]));
  const percent = entry => Math.round((100 * entry.right) / entry.total);
  const day = at => new Date(at).toLocaleDateString(undefined, { month: "short", day: "numeric" });

  function render(container, entries, appName) {
    container.hidden = !entries.length;
    if (!entries.length) return container.replaceChildren();
    const points = entries.slice(-SHOWN);
    const width = 600;
    const height = 220;
    const left = 44;
    const right = 16;
    const top = 14;
    const bottom = 34;
    const x = i => points.length === 1 ? (left + width - right) / 2 : left + (i * (width - left - right)) / (points.length - 1);
    const y = value => top + ((100 - value) * (height - top - bottom)) / 100;
    const grid = [0, 50, 100].map(value => `<line x1="${left}" x2="${width - right}" y1="${y(value)}" y2="${y(value)}" class="sc-grid"/><text x="${left - 8}" y="${y(value) + 4}" text-anchor="end">${value}%</text>`).join("");
    const line = points.map((entry, i) => `${i ? "L" : "M"}${x(i).toFixed(1)},${y(percent(entry)).toFixed(1)}`).join("");
    const dots = points.map((entry, i) => `<circle cx="${x(i).toFixed(1)}" cy="${y(percent(entry)).toFixed(1)}" r="5"><title>${escape(`${day(entry.at)} · ${entry.label} · ${entry.right} of ${entry.total} right (${percent(entry)}%)`)}</title></circle>`).join("");
    const labels = [0, points.length - 1].filter((i, n, all) => all.indexOf(i) === n)
      .map(i => `<text x="${x(i).toFixed(1)}" y="${height - 10}" text-anchor="${points.length === 1 ? "middle" : i ? "end" : "start"}">${escape(day(points[i].at))}</text>`).join("");
    const last = entries[entries.length - 1];
    const summary = `${appName} scores for ${entries.length} ${entries.length === 1 ? "check" : "checks"}. The newest check is ${percent(last)}% right.`;
    const rows = entries.slice().reverse().map(entry => `<tr><td>${escape(new Date(entry.at).toLocaleDateString())}</td><td>${escape(entry.label)}</td><td>${entry.right} of ${entry.total} (${percent(entry)}%)</td></tr>`).join("");
    container.innerHTML = `<h2>Score history</h2>
      <p class="note">${escape(summary)}${entries.length > SHOWN ? ` The graph shows the ${SHOWN} newest checks.` : ""} Checks can be at different levels, so compare them with care.</p>
      <svg class="sc-graph" viewBox="0 0 ${width} ${height}" role="img" aria-label="${escape(summary)}">${grid}<path d="${line}" class="sc-line"/>${dots}${labels}</svg>
      <details><summary>Show the scores as a table</summary>
        <table class="domains"><thead><tr><th scope="col">Date</th><th scope="col">Check</th><th scope="col">Right</th></tr></thead><tbody>${rows}</tbody></table>
      </details>`;
  }

  window.MathScores = { KEEP, add, render };
})();
