(() => {
  "use strict";

  const DATA = window.HISTORICAL_DATA;
  const $ = (s) => document.querySelector(s);
  const $$ = (s) => [...document.querySelectorAll(s)];

  const state = {
    theme: localStorage.getItem("ditadura-theme") || "dark",
    country: "Todos",
    period: "Todos",
    query: "",
    glossaryQuery: "",
    selectedTopic: null,
    selectedCase: null,
    selectedTimeline: null,
    zoom: 1,
    panX: 0,
    panY: 0,
    dragging: false,
    dragStartX: 0,
    dragStartY: 0,
    startPanX: 0,
    startPanY: 0
  };

  const topicPositions = [
    ["contexto", 105, 75],
    ["poder", 350, 5],
    ["controle", 700, 75],
    ["economia", 815, 265],
    ["sociedade", 700, 465],
    ["direitos", 360, 515],
    ["redemocratizacao", 105, 425],
    ["casos", 5, 265]
  ];

  const icons = {
    contexto:"◌", poder:"▦", controle:"◉", economia:"▧",
    sociedade:"♧", direitos:"⚖", redemocratizacao:"↻", casos:"◎"
  };

  function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, c => ({
      "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;"
    }[c]));
  }

  function sourceObjects(ids) {
    return ids.map(id => DATA.sources[id]).filter(Boolean);
  }

  function sourcesHTML(ids, panel = false) {
    return sourceObjects(ids).map(s => `
      <a class="${panel ? "source-link-panel" : "source-link"}" href="${s.url}" target="_blank" rel="noopener noreferrer">
        <strong>${escapeHTML(s.title)}</strong>
        <small>${escapeHTML(s.institution)} ↗</small>
      </a>
    `).join("");
  }

  function applyTheme() {
    document.documentElement.dataset.theme = state.theme;
    localStorage.setItem("ditadura-theme", state.theme);
    $("#themeBtn").textContent = state.theme === "dark" ? "☼" : "☾";
    $("#themeBtn").setAttribute("aria-label", state.theme === "dark" ? "Ativar modo claro" : "Ativar modo escuro");
  }

  function filteredTopics() {
    const q = state.query.toLowerCase().trim();
    if (!q) return DATA.topics;
    return DATA.topics.filter(t =>
      `${t.title} ${t.summary} ${t.concepts.join(" ")} ${t.examples.join(" ")}`.toLowerCase().includes(q)
    );
  }

  function renderMindMap() {
    const topics = filteredTopics();
    $("#visibleCount").textContent = `${topics.length} ramificações visíveis`;

    const nodeBox = $("#topicNodes");
    nodeBox.innerHTML = DATA.topics.map(topic => {
      const pos = topicPositions.find(p => p[0] === topic.id);
      const visible = topics.some(t => t.id === topic.id);
      return `
        <button class="topic-node ${visible ? "" : "node-hidden"}"
          data-topic="${topic.id}" style="left:${pos[1]}px;top:${pos[2]}px"
          aria-label="Abrir tema ${escapeHTML(topic.title)}">
          <span class="node-icon" aria-hidden="true">${icons[topic.id] || "•"}</span>
          <small>RAMO</small>
          <strong>${escapeHTML(topic.title)}</strong>
        </button>
      `;
    }).join("");

    $$(".topic-node").forEach(btn => btn.addEventListener("click", () => openTopic(btn.dataset.topic)));
    drawConnections(topics);
  }

  function drawConnections(visibleTopics) {
    const svg = $("#connections");
    svg.innerHTML = "";
    const visible = new Set(visibleTopics.map(t => t.id));
    const center = {x:550, y:310};

    topicPositions.forEach(([id,x,y]) => {
      if (!visible.has(id)) return;
      const target = {x:Number(x)+95, y:Number(y)+38};
      const dx = target.x - center.x;
      const dy = target.y - center.y;
      const curve = `M ${center.x} ${center.y} C ${center.x+dx*.38} ${center.y+dy*.08}, ${target.x-dx*.38} ${target.y-dy*.08}, ${target.x} ${target.y}`;
      const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
      path.setAttribute("d", curve);
      path.setAttribute("class", "connection");
      svg.appendChild(path);
    });
  }

  function renderCases() {
    const cases = DATA.cases.filter(c =>
      (state.country === "Todos" || c.country === state.country) &&
      (state.period === "Todos" || c.period === state.period)
    );
    $("#caseGrid").innerHTML = cases.map(c => `
      <button class="case-card" data-case="${c.id}">
        <span class="eyebrow">Estudo de caso</span>
        <h3>${escapeHTML(c.title)}</h3>
        <span class="period">${escapeHTML(c.period)}</span>
        <p>${escapeHTML(c.summary)}</p>
      </button>
    `).join("") || `<div class="detail-box"><p>Nenhum estudo de caso corresponde aos filtros.</p></div>`;
    $$(".case-card").forEach(btn => btn.addEventListener("click", () => openCase(btn.dataset.case)));
  }

  function renderTimeline() {
    const events = DATA.timeline
      .filter(e => state.country === "Todos" || e.country === state.country)
      .sort((a,b) => a.year - b.year);

    if (!state.selectedTimeline || !events.some(e => e.id === state.selectedTimeline)) {
      state.selectedTimeline = events[0]?.id || null;
    }
    $("#timelineFilterLabel").textContent = `filtro atual: ${state.country}`;
    $("#timelineList").innerHTML = events.map(e => `
      <button class="timeline-item ${e.id === state.selectedTimeline ? "active" : ""}" data-event="${e.id}">
        <span class="year">${escapeHTML(e.date)}</span>
        <strong>${escapeHTML(e.title)}</strong>
        <small>${escapeHTML(e.country)}</small>
      </button>
    `).join("") || `<p class="muted">Nenhum marco encontrado.</p>`;

    $$(".timeline-item").forEach(btn => btn.addEventListener("click", () => {
      state.selectedTimeline = btn.dataset.event;
      renderTimeline();
    }));

    const selected = events.find(e => e.id === state.selectedTimeline);
    $("#timelineDetail").innerHTML = selected ? `
      <div class="detail-box">
        <small class="panel-eyebrow">${escapeHTML(selected.date)} · ${escapeHTML(selected.country)}</small>
        <h3>${escapeHTML(selected.title)}</h3>
        <p>${escapeHTML(selected.description)}</p>
      </div>
      <div class="detail-box">
        <h3>Fonte</h3>
        ${sourcesHTML(selected.sources)}
      </div>
    ` : "";
  }

  function renderComparisons() {
    const a = $("#compareA").value || "brasil";
    const b = $("#compareB").value || "chile";
    const left = DATA.cases.find(c => c.id === a);
    const right = DATA.cases.find(c => c.id === b);
    $("#comparisonGrid").innerHTML = [left,right].filter(Boolean).map(c => `
      <article class="compare-card">
        <h3>${escapeHTML(c.title)}</h3>
        <span class="period">${escapeHTML(c.period)}</span>
        <p>${escapeHTML(c.summary)}</p>
        <ul>${c.events.map(e => `<li>${escapeHTML(e)}</li>`).join("")}</ul>
        ${sourcesHTML(c.sources)}
      </article>
    `).join("");
  }

  function setupComparison() {
    const options = DATA.cases.map(c => `<option value="${c.id}">${escapeHTML(c.title)} — ${escapeHTML(c.period)}</option>`).join("");
    $("#compareA").innerHTML = options;
    $("#compareB").innerHTML = options;
    $("#compareA").value = "brasil";
    $("#compareB").value = "chile";
    $("#compareA").addEventListener("change", renderComparisons);
    $("#compareB").addEventListener("change", renderComparisons);
    renderComparisons();
  }

  function renderGlossary() {
    const q = state.glossaryQuery.toLowerCase().trim();
    const terms = DATA.glossary.filter(([term, desc]) => `${term} ${desc}`.toLowerCase().includes(q));
    $("#glossaryGrid").innerHTML = terms.map(([term, desc]) => `
      <article class="term-card">
        <h3>${escapeHTML(term)}</h3>
        <p>${escapeHTML(desc)}</p>
      </article>
    `).join("") || `<p class="muted">Nenhum termo encontrado.</p>`;
  }

  function renderSources() {
    const unique = [...new Map(Object.values(DATA.sources).map(s => [s.url,s])).values()];
    $("#sourcesGrid").innerHTML = unique.map(s => `
      <a class="source-link" href="${s.url}" target="_blank" rel="noopener noreferrer">
        <strong>${escapeHTML(s.title)}</strong>
        <small>${escapeHTML(s.institution)} ↗</small>
      </a>
    `).join("");
  }

  function openTopic(id) {
    const topic = DATA.topics.find(t => t.id === id);
    if (!topic) return;
    state.selectedTopic = id;
    $("#panelContent").innerHTML = `
      <span class="panel-eyebrow">Tema</span>
      <h2 class="panel-title">${escapeHTML(topic.title)}</h2>
      <p class="panel-summary">${escapeHTML(topic.summary)}</p>

      <section class="panel-section">
        <h3>Conceitos-chave</h3>
        <div class="pills">${topic.concepts.map(x => `<span class="pill">${escapeHTML(x)}</span>`).join("")}</div>
      </section>

      <section class="panel-section">
        <h3>Exemplos e recortes</h3>
        <ul class="example-list">${topic.examples.map(x => `<li>${escapeHTML(x)}</li>`).join("")}</ul>
      </section>

      <section class="panel-section">
        <h3>Revisão</h3>
        ${topic.questions.map(([q,a]) => `<details><summary>${escapeHTML(q)}</summary><p>${escapeHTML(a)}</p></details>`).join("")}
      </section>

      <section class="panel-section">
        <h3>Fontes</h3>
        ${sourcesHTML(topic.sources, true)}
      </section>
    `;
    openPanel();
  }

  function openCase(id) {
    const c = DATA.cases.find(x => x.id === id);
    if (!c) return;
    state.selectedCase = id;
    $("#panelContent").innerHTML = `
      <span class="panel-eyebrow">Estudo de caso</span>
      <h2 class="panel-title">${escapeHTML(c.title)}</h2>
      <p style="color:var(--beige);font-size:13px">${escapeHTML(c.period)}</p>
      <p class="panel-summary">${escapeHTML(c.summary)}</p>
      <section class="panel-section">
        <h3>Marcos selecionados</h3>
        ${c.events.map(x => `<div class="detail-box" style="margin:8px 0">${escapeHTML(x)}</div>`).join("")}
      </section>
      <section class="panel-section">
        <h3>Fontes</h3>
        ${sourcesHTML(c.sources, true)}
      </section>
    `;
    openPanel();
  }

  function openPanel() {
    $("#sidePanel").classList.add("open");
    $("#overlay").classList.add("open");
    $("#sidePanel").setAttribute("aria-hidden", "false");
    $("#closePanel").focus();
  }

  function closePanel() {
    $("#sidePanel").classList.remove("open");
    $("#overlay").classList.remove("open");
    $("#sidePanel").setAttribute("aria-hidden", "true");
  }

  function updateCanvasTransform() {
    $("#mapCanvas").style.transform =
      `translate(calc(-50% + ${state.panX}px), calc(-50% + ${state.panY}px)) scale(${state.zoom})`;
    $("#resetZoom").textContent = `${Math.round(state.zoom * 100)}%`;
  }

  function setupMapInteraction() {
    const viewport = $("#mapViewport");

    viewport.addEventListener("pointerdown", e => {
      if (e.target.closest("button")) return;
      state.dragging = true;
      state.dragStartX = e.clientX;
      state.dragStartY = e.clientY;
      state.startPanX = state.panX;
      state.startPanY = state.panY;
      viewport.classList.add("dragging");
      viewport.setPointerCapture(e.pointerId);
    });

    viewport.addEventListener("pointermove", e => {
      if (!state.dragging) return;
      state.panX = state.startPanX + e.clientX - state.dragStartX;
      state.panY = state.startPanY + e.clientY - state.dragStartY;
      updateCanvasTransform();
    });

    const stop = () => {
      state.dragging = false;
      viewport.classList.remove("dragging");
    };
    viewport.addEventListener("pointerup", stop);
    viewport.addEventListener("pointercancel", stop);

    viewport.addEventListener("wheel", e => {
      e.preventDefault();
      state.zoom = Math.max(.45, Math.min(1.65, state.zoom + (e.deltaY < 0 ? .08 : -.08)));
      updateCanvasTransform();
    }, {passive:false});

    $("#zoomIn").addEventListener("click", () => {
      state.zoom = Math.min(1.65, state.zoom + .12);
      updateCanvasTransform();
    });
    $("#zoomOut").addEventListener("click", () => {
      state.zoom = Math.max(.45, state.zoom - .12);
      updateCanvasTransform();
    });
    $("#resetZoom").addEventListener("click", () => {
      state.zoom = 1; state.panX = 0; state.panY = 0; updateCanvasTransform();
    });
  }

  function setupFilters() {
    $("#searchInput").addEventListener("input", e => {
      state.query = e.target.value;
      renderMindMap();
    });
    $("#countryFilter").addEventListener("change", e => {
      state.country = e.target.value;
      renderCases(); renderTimeline();
    });
    $("#periodFilter").addEventListener("change", e => {
      state.period = e.target.value;
      renderCases();
    });
    $("#clearFilters").addEventListener("click", () => {
      state.query = ""; state.country = "Todos"; state.period = "Todos";
      $("#searchInput").value = ""; $("#countryFilter").value = "Todos"; $("#periodFilter").value = "Todos";
      renderMindMap(); renderCases(); renderTimeline();
    });
    $("#glossaryInput").addEventListener("input", e => {
      state.glossaryQuery = e.target.value;
      renderGlossary();
    });
  }

  function setupUI() {
    $("#themeBtn").addEventListener("click", () => {
      state.theme = state.theme === "dark" ? "light" : "dark";
      applyTheme();
    });
    $("#closePanel").addEventListener("click", closePanel);
    $("#overlay").addEventListener("click", closePanel);
    document.addEventListener("keydown", e => {
      if (e.key === "Escape") closePanel();
    });

    $("#mobileMenuBtn").addEventListener("click", () => {
      $("#filters").classList.toggle("mobile-open");
      const open = $("#filters").classList.contains("mobile-open");
      $("#mobileMenuBtn").textContent = open ? "×" : "☰";
    });

    applyTheme();
  }

  function init() {
    try {
      setupUI();
      setupFilters();
      setupMapInteraction();
      setupComparison();
      renderMindMap();
      renderCases();
      renderTimeline();
      renderGlossary();
      renderSources();

      window.setTimeout(() => {
        $("#loading").style.display = "none";
      }, 300);
    } catch (error) {
      console.error(error);
      $("#loading").innerHTML = `
        <div class="detail-box">
          <strong>Não foi possível carregar o projeto.</strong>
          <p class="muted">Verifique se os arquivos HTML, CSS e JS estão na estrutura correta.</p>
        </div>
      `;
    }
  }

  init();
})();