(function () {
  "use strict";

  const catalog = window.MathFoundationProfiles;
  const profileId = new URLSearchParams(location.search).get("profile") || catalog.defaultProfileId;
  const data = catalog.getProfile(profileId);
  const weekParam = new URLSearchParams(location.search).get("week");
  const printWeek = weekParam === null ? null : Number(weekParam);
  const unitParam = new URLSearchParams(location.search).get("unit");
  const printUnit = unitParam === null ? null : Number(unitParam);
  if (weekParam !== null && (!/^(?:[1-9]|1[0-2])$/.test(weekParam) || !Number.isInteger(printWeek))) {
    throw new Error(`Invalid print week: ${weekParam}`);
  }
  if (unitParam !== null && (!/^[1-8]$/.test(unitParam) || !Number.isInteger(printUnit) || printWeek)) throw new Error(`Invalid print unit: ${unitParam}`);
  const compactPacket = Boolean(printWeek || printUnit);
  const parent = document.body.dataset.edition === "parent";
  const root = document.querySelector("#print-root");
  let pageNumber = 0;
  document.body.classList.add("weekly-packet");

  if (parent && location.protocol !== "file:" && !window.MathParentAccess.isUnlocked(sessionStorage)) {
    location.replace(`index.html?unlock=parent-pdf&profile=${encodeURIComponent(profileId)}`);
    return;
  }

  function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, character => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    })[character]);
  }

  function answerText(question) {
    if (question.answerType === "letter-set") return question.answer.join(", ");
    if (question.manual) return "Parent-reviewed paper work and saved response notes";
    if (question.answerType === "text") return Array.isArray(question.answer) ? question.answer.join(" or ") : String(question.answer);
    if (question.answerType === "unit") return `${question.answer.value} ${question.answer.unit}`;
    if (question.answerType === "multipart") return question.answer.join(", ");
    return String(question.answer);
  }

  function chunks(items, size) {
    const result = [];
    for (let index = 0; index < items.length; index += size) result.push(items.slice(index, index + size));
    return result;
  }

  function sessionPages(session) {
    const items = [...session.core, ...session.additional, ...session.fastFacts].map((question, index) => ({ question, number: index + 1 }));
      const pages = [];
      let pending = [], cost = 0;
      const flush = () => {
        if (pending.length) pages.push(pending);
        pending = [];
        cost = 0;
      };
      items.forEach(item => {
        const { question } = item;
        if (question.manual || question.visual?.type === "cubeGrid") {
          flush();
          pages.push([item]);
          return;
        }
        const nextCost = question.factPractice ? 1 : question.visual?.kind === "coordinateGrid" ? 3
          : question.visual && question.choices ? 3 : question.choices ? 1.5 : question.visual ? 2 : 1;
        const capacity = !parent && question.factPractice ? 8 : 4;
        if (pending.length && (cost + nextCost > capacity
          || Boolean(pending[0].question.factPractice) !== Boolean(question.factPractice))) {
          flush();
        }
        pending.push(item);
        cost += nextCost;
      });
      flush();
      return pages;
  }

  function visualHTML(question) {
    const visual = question.visual;
    if (!visual) return "";
    if (visual.type === "clock") {
      const minuteAngle = visual.minute * 6;
      const hourAngle = (visual.hour % 12) * 30 + visual.minute / 2;
      return `<figure class="math-visual" aria-label="Analog clock showing ${visual.hour}:${String(visual.minute).padStart(2, "0")}"><svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="52"/><path d="M60 8v8M112 60h-8M60 112v-8M8 60h8"/><line x1="60" y1="60" x2="60" y2="28" transform="rotate(${minuteAngle} 60 60)"/><line class="hour-hand" x1="60" y1="60" x2="60" y2="38" transform="rotate(${hourAngle} 60 60)"/><circle cx="60" cy="60" r="3"/></svg></figure>`;
    }
    if (visual.type === "bar") {
      const max = Math.max(...visual.values.map(([, value]) => value));
      return `<figure class="math-visual bar-visual">${visual.values.map(([label, value]) => `<div><span>${escapeHTML(label)}</span><i style="--bar:${value / max * 100}%"></i><strong>${value}</strong></div>`).join("")}</figure>`;
    }
    const label = escapeHTML(visual.alt || "Math diagram");
    if (visual.type === "modelSvg") return `<figure class="math-visual wide-visual" aria-label="${label}">${visual.svg}</figure>`;
    if (visual.type === "linePlot") {
      const marks = visual.values.map(([, count], index) =>
        Array.from({ length: count }, (_, row) => `<text x="${35 + index * 50}" y="${64 - row * 13}" text-anchor="middle">X</text>`).join("")).join("");
      const labels = visual.values.map(([length], index) =>
        `<path d="M${35 + index * 50} 72v6"/><text x="${35 + index * 50}" y="95" text-anchor="middle">${length}</text>`).join("");
      return `<figure class="math-visual wide-visual" aria-label="${label}"><svg viewBox="0 0 220 104"><path d="M15 72H205"/>${marks}${labels}<text x="202" y="100">${escapeHTML(visual.unit || "cm")}</text></svg></figure>`;
    }
    if (visual.type === "shape") {
      const shape = visual.shape === "triangle" ? `<polygon points="60,12 108,102 12,102"/>` : `<rect x="18" y="28" width="84" height="64"/>`;
      return `<figure class="math-visual"><svg viewBox="0 0 120 120">${shape}</svg></figure>`;
    }
    if (visual.type === "angle") return `<figure class="math-visual"><svg viewBox="0 0 140 110"><path d="M20 90H120M20 90V10M20 90L95 28"/><text x="55" y="70">${visual.part}°</text><text x="30" y="34">?</text></svg></figure>`;
    if (visual.type === "cubeGrid") return `<figure class="math-visual wide-visual" aria-label="${label}">${visual.svg}</figure>`;
    if (visual.type === "ruler") {
      const ticks = Array.from({ length: visual.end - visual.start + 1 }, (_, index) => {
        const value = visual.start + index, x = 12 + index * 20;
        return `<path d="M${x} 24v18"/><text x="${x}" y="60" text-anchor="middle">${value}</text>`;
      }).join("");
      const objectX = 12 + (visual.objectStart - visual.start) * 20;
      return `<figure class="math-visual wide-visual" aria-label="${label}"><svg viewBox="0 0 ${24 + (visual.end - visual.start) * 20} 72"><path d="M12 42H${12 + (visual.end - visual.start) * 20}"/>${ticks}<path class="visual-accent" d="M${objectX} 15h${(visual.objectEnd - visual.objectStart) * 20}"/></svg></figure>`;
    }
    if (visual.type === "array") {
      const dots = Array.from({ length: visual.rows }, (_, row) => Array.from({ length: visual.columns }, (_, column) => `<circle cx="${24 + column * 24}" cy="${24 + row * 24}" r="6"/>`).join("")).join("");
      return `<figure class="math-visual" aria-label="${label}"><svg viewBox="0 0 ${48 + (visual.columns - 1) * 24} ${48 + (visual.rows - 1) * 24}">${dots}</svg></figure>`;
    }
    if (visual.type === "fractionBar") {
      const totalWidth = 180;
      const widths = visual.unequal ? Array.from({ length: visual.parts }, (_, index) => index === 0 ? totalWidth * .42 : totalWidth * .58 / (visual.parts - 1)) : Array(visual.parts).fill(totalWidth / visual.parts);
      let x = 10;
      const parts = widths.map((width, index) => {
        const rect = `<rect class="${index < visual.shaded ? "visual-fill" : ""}" x="${x}" y="18" width="${width}" height="54"/>`;
        x += width;
        return rect;
      }).join("");
      return `<figure class="math-visual wide-visual" aria-label="${label}"><svg viewBox="0 0 200 90">${parts}</svg></figure>`;
    }
    if (visual.type === "numberLine") {
      const span = visual.max - visual.min || 1, tickCount = Math.min(20, Math.max(1, visual.divisions));
      const ticks = Array.from({ length: tickCount + 1 }, (_, index) => `<path d="M${18 + index * 184 / tickCount} 42v12"/>`).join("");
      const points = (visual.points || []).map(point => {
        const x = 18 + (point.value - visual.min) / span * 184;
        return `<circle class="visual-fill" cx="${x}" cy="42" r="5"/><text x="${x}" y="28" text-anchor="middle">${escapeHTML(point.label)}</text>`;
      }).join("");
      const endpointLabels = visual.endpointLabels || [visual.min, visual.max];
      return `<figure class="math-visual wide-visual" aria-label="${label}"><svg viewBox="0 0 220 74"><path d="M18 42H202"/>${ticks}${points}<text x="18" y="70" text-anchor="middle">${escapeHTML(endpointLabels[0])}</text><text x="202" y="70" text-anchor="middle">${escapeHTML(endpointLabels[1])}</text></svg></figure>`;
    }
    if (visual.type === "rectangles") {
      return `<figure class="math-visual wide-visual" aria-label="${label}"><svg viewBox="0 0 240 115">${visual.shapes.map((shape, index) => {
        const width = 18 * shape.length, height = 12 * shape.width, x = index ? 130 : 10;
        return `<rect x="${x}" y="${85 - height}" width="${width}" height="${height}"/><text x="${x}" y="105">${shape.label}: ${shape.length} × ${shape.width}</text>`;
      }).join("")}</svg></figure>`;
    }
    if (visual.type === "coordinate") {
      const scale = 160 / visual.max;
      const grid = Array.from({ length: visual.max + 1 }, (_, index) => {
        const offset = 20 + index * scale;
        return `<path class="visual-grid" d="M${offset} 20V180M20 ${180 - index * scale}H180"/>`;
      }).join("");
      return `<figure class="math-visual" aria-label="${label}"><svg viewBox="0 0 200 200">${grid}<path d="M20 180H188M20 180V12"/><circle class="visual-fill" cx="${20 + visual.x * scale}" cy="${180 - visual.y * scale}" r="6"/><text x="${28 + visual.x * scale}" y="${172 - visual.y * scale}">A</text></svg></figure>`;
    }
    if (visual.type === "prism") return `<figure class="math-visual" aria-label="${label}"><svg viewBox="0 0 200 140"><path d="M25 45h105v65H25zM130 45l35-25v65l-35 25M25 45L60 20h105M60 20v25"/><text x="60" y="130">${visual.length}</text><text x="145" y="118">${visual.width}</text><text x="8" y="80">${visual.height ?? "?"}</text></svg></figure>`;
    return "";
  }

  function addPage(content, className) {
    pageNumber += 1;
    const section = document.createElement("section");
    section.className = `print-page ${className || ""}`;
    section.innerHTML = `${content}<span class="page-foot">${pageNumber}</span>`;
    root.appendChild(section);
  }

  function questionHTML(question) {
    return `<article class="question ${question.manual ? "manual" : question.factPractice ? "fact" : question.structure === "reasoning" ? "reasoning" : "standard-task"}">
      <header><span class="question-id">${question.id} | ${escapeHTML(question.gradeLabel)} | ${escapeHTML(question.focusArea)}</span><span class="standard">${question.standard} | ${escapeHTML(question.structure)}</span></header>
      <p class="prompt">${escapeHTML(question.prompt)}</p>
      ${visualHTML(question)}
      ${MathQuestionControls.print(question)}
      ${printWeek && /-R\d{2}$/.test(question.id) ? `<p class="repair-direction">${escapeHTML(data.skillGuidance[question.skill].followUp)}</p>` : ""}
      ${parent ? `<div class="key-block">
        <p><strong>Answer:</strong> ${escapeHTML(answerText(question))}</p>
        <p><strong>Acceptable answers:</strong> ${escapeHTML(question.acceptableAlternatives)}</p>
        <p><strong>Worked solution:</strong> ${escapeHTML(question.solution)}</p>
        <p><strong>Common error:</strong> ${escapeHTML(question.likelyMisconception)}</p>
        <p><strong>Next practice:</strong> ${escapeHTML(question.followUp)}</p>
        ${question.rubric ? `<ul class="rubric">${question.rubric.map(item => `<li>${escapeHTML(item)}</li>`).join("")}</ul>` : ""}
      </div>` : `<p class="space-label">Writing space</p><div class="workspace-lines" aria-hidden="true"></div>`}
    </article>`;
  }

  if (!compactPacket) addPage(`<div class="cover">
    <h2>${parent ? "Parent answer key" : "Student practice"}</h2>
    <h1>${data.title}</h1>
    <p>24 mixed sessions of 30 questions each. Unit practice has two 15-question sessions per unit.</p>
    <p>Two mixed sessions per week for 12 weeks. Unit practice has separate packets.</p>
    <p>32 extra practice questions follow the sessions.</p>
    <p>Curriculum ${escapeHTML(data.version)} · Seed ${data.generation.fixedSeed}</p>
    <p>${parent ? "Review answers, common errors, and next practice." : "Write your answers on paper when needed."}</p>
  </div>`, "cover");

  if (!compactPacket) addPage(`
    <header class="page-head"><h1>12-week overview</h1></header>
    <div class="print-weeks">${data.weeks.map(week => `<div><strong>Week ${week.week}</strong><span>Sessions ${week.sessions[0]}\u2013${week.sessions.at(-1)}</span></div>`).join("")}</div>
  `, "overview-page");

  (printUnit ? data.unitSessions.filter(session => session.unit === printUnit) : data.sessions.filter(session => !printWeek || session.week === printWeek)).forEach(session => {
    sessionPages(session).forEach(group => addPage(`
      <header class="page-head">
        <div><p>${printUnit ? `Grade ${session.grades[0]} | ${escapeHTML(session.unitTitle)}` : `Week ${session.week} of 12 | Session ${session.number}${session.checkpoint ? " | Checkpoint" : ""}`}</p><h1>${printUnit ? `Unit ${session.unit} · Practice ${session.unitPart}` : `Session ${session.number}`}</h1></div>
        <p>${group.length === 1 ? `Question ${group[0].number}` : `Questions ${group[0].number}\u2013${group.at(-1).number}`}</p>
      </header>${group.map(item => questionHTML(item.question)).join("")}`));
  });

  if (printWeek) {
    const repairs = data.repairs.filter((question, index) => index % 12 === printWeek - 1);
    chunks(repairs, 2).forEach((group, index) => addPage(`
      <header class="page-head"><div><p>Week ${printWeek} of 12 | Extra practice</p><h1>Extra practice</h1></div><p>Page ${index + 1}</p></header>
      ${group.map(questionHTML).join("")}`, "repair-page"));
  } else if (!printUnit) {
    Object.entries(data.skillNames).forEach(([skill, name]) => {
      const skillRepairs = data.repairs.filter(question => question.skill === skill);
      if (!skillRepairs.length) return;
      chunks(skillRepairs, skillRepairs.some(question => question.visual?.type === "cubeGrid") ? 1 : 2).forEach((group, index) => addPage(`
        <header class="page-head"><div><p>Extra practice | ${escapeHTML(name)}</p><h1>${escapeHTML(name)}</h1></div><p>${index + 1}</p></header>
        <p class="repair-direction">${escapeHTML(data.skillGuidance[skill].followUp)}</p>
        ${group.map(questionHTML).join("")}`, "repair-page"));
    });
  }

  const standardItems = Object.values(data.standards);
  if (!compactPacket) chunks(standardItems, 9).forEach((group, index) => addPage(`
    <header class="page-head"><div><p>Official source list</p><h1>Standards references</h1></div><p>${index + 1}</p></header>
    <div class="standards-page"><p>Source: ${data.standardsSource}</p><ul>${group.map(item =>
      `<li><strong>${item.code}</strong> ${escapeHTML(item.summary)}<br>${escapeHTML(item.url)}</li>`).join("")}</ul></div>`, "standards-page"));

  document.documentElement.dataset.ready = "true";
})();
