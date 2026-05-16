
(function () {
  const STORAGE_KEY = "computational-ad-guide-memory-v1";
  const SYNC_CONFIG_KEY = "computational-ad-guide-sync-config-v1";
  const SYNC_FILE_NAME = "computational-ad-guide-memory.json";

  function data() {
    return window.BOOK_DATA;
  }

  function chapterUrl(ch, fromChapter) {
    return (fromChapter ? "" : "chapters/") + ch.slug + ".html";
  }

  function readMemory() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
    } catch (error) {
      return {};
    }
  }

  function writeMemory(memory) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(memory));
  }

  function readSyncConfig() {
    try {
      return JSON.parse(localStorage.getItem(SYNC_CONFIG_KEY) || "{}");
    } catch (error) {
      return {};
    }
  }

  function writeSyncConfig(config) {
    localStorage.setItem(SYNC_CONFIG_KEY, JSON.stringify(config));
  }

  function buildMemorySnapshot() {
    return {
      schema: "book-guide-memory.v1",
      siteId: "computational-advertising-guide",
      storageKey: STORAGE_KEY,
      bookTitle: data()?.metadata?.title || "计算广告",
      exportedAt: new Date().toISOString(),
      memory: readMemory(),
    };
  }

  function normalizeMemoryPayload(payload) {
    if (payload && typeof payload === "object" && payload.schema === "book-guide-memory.v1" && payload.memory) {
      return payload.memory;
    }
    if (payload && typeof payload === "object") return payload;
    throw new Error("invalid memory payload");
  }

  function setNested(key, value) {
    const memory = readMemory();
    memory[key] = value;
    writeMemory(memory);
  }

  function renderSidebar() {
    const root = document.getElementById("sidebar");
    if (!root || !data()) return;
    const isChapter = document.documentElement.dataset.page === "chapter";
    const current = document.documentElement.dataset.chapterId;
    const prefix = isChapter ? "../" : "";
    const utility = [
      ["首页", prefix + "index.html"],
      ["公式卡片", prefix + "formulas.html"],
      ["术语索引", prefix + "glossary.html"],
      ["学习路径", prefix + "learning-paths.html"],
      ["现代延伸", prefix + "modern-extensions.html"],
      ["学习记忆", prefix + "memory.html"],
    ];
    let html = `<div class="sidebar-section"><p class="sidebar-title">站点</p>${utility.map(([label, href]) => `<a class="utility-link" href="${href}">${label}</a>`).join("")}</div>`;
    data().parts.forEach((part) => {
      if (!part.chapterIds.length) return;
      html += `<div class="sidebar-section"><p class="sidebar-title">${part.originalTitle}</p>`;
      part.chapterIds.forEach((cid) => {
        const ch = data().chapters.find((item) => item.id === cid);
        const href = prefix + "chapters/" + ch.slug + ".html";
        html += `<a class="${ch.id === current ? "active" : ""}" href="${href}">第${ch.number}章 ${ch.title}</a>`;
      });
      html += "</div>";
    });
    root.innerHTML = html;
  }

  function renderPageToc() {
    const toc = document.getElementById("page-toc");
    if (!toc) return;
    const headings = Array.from(document.querySelectorAll("main h2[id], main section[id] > .section-heading h2, main section[id] > h2"));
    const links = [];
    document.querySelectorAll("main section[id]").forEach((section) => {
      const heading = section.querySelector("h2") || section.querySelector("h1");
      if (heading) links.push(`<a href="#${section.id}">${heading.textContent}</a>`);
    });
    toc.innerHTML = links.length ? `<p class="sidebar-title">本页目录</p>${links.join("")}` : "";
  }

  function setupSearch() {
    const input = document.getElementById("global-search");
    const results = document.getElementById("search-results");
    if (!input || !results || !data()) return;
    const isChapter = document.documentElement.dataset.page === "chapter";
    const prefix = isChapter ? "../" : "";
    const items = [];
    data().chapters.forEach((ch) => {
      items.push({
        type: "章节",
        title: `第${ch.number}章 ${ch.title}`,
        text: [ch.summary, ch.coreProblem, ch.sections.map((s) => s.title).join(" "), ch.concepts.map((c) => c.title).join(" ")].join(" "),
        href: prefix + "chapters/" + ch.slug + ".html",
      });
    });
    data().formulas.forEach((formula) => {
      items.push({
        type: "公式",
        title: formula.name,
        text: [formula.intuition, formula.useCase, formula.relatedConcepts.join(" ")].join(" "),
        href: prefix + "formulas.html#" + formula.id,
      });
    });
    data().terms.forEach((term) => {
      items.push({
        type: "术语",
        title: `${term.zh} ${term.abbr || ""}`,
        text: [term.en, term.shortDefinition, term.section].join(" "),
        href: prefix + "glossary.html#" + term.id,
      });
    });

    input.addEventListener("input", () => {
      const q = input.value.trim().toLowerCase();
      if (!q) {
        results.hidden = true;
        return;
      }
      const found = items.filter((item) => (item.title + " " + item.text).toLowerCase().includes(q)).slice(0, 10);
      results.innerHTML = found.length
        ? found.map((item) => `<a href="${item.href}"><strong>${item.title}</strong><small>${item.type} · ${item.text.slice(0, 90)}</small></a>`).join("")
        : `<a><strong>没有找到</strong><small>试试 eCPM、DSP、CTR、受众定向</small></a>`;
      results.hidden = false;
    });
    document.addEventListener("click", (event) => {
      if (!results.contains(event.target) && event.target !== input) results.hidden = true;
    });
  }

  function setupTheme() {
    const saved = localStorage.getItem("computational-ad-guide-theme");
    if (saved) document.documentElement.dataset.theme = saved;
    document.querySelector("[data-theme-toggle]")?.addEventListener("click", () => {
      const next = document.documentElement.dataset.theme === "dark" ? "" : "dark";
      if (next) {
        document.documentElement.dataset.theme = next;
        localStorage.setItem("computational-ad-guide-theme", next);
      } else {
        delete document.documentElement.dataset.theme;
        localStorage.removeItem("computational-ad-guide-theme");
      }
    });
  }

  function setupNavToggle() {
    document.querySelector("[data-nav-toggle]")?.addEventListener("click", () => {
      document.body.classList.toggle("nav-open");
    });
  }

  function updateReadingProgress() {
    const bar = document.getElementById("reading-progress");
    if (!bar) return;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const percent = max > 0 ? (window.scrollY / max) * 100 : 0;
    bar.style.width = `${Math.min(100, Math.max(0, percent))}%`;
  }

  function setupChecklist() {
    const memory = readMemory();
    document.querySelectorAll("[data-checklist]").forEach((input) => {
      const key = "check:" + input.dataset.key;
      input.checked = Boolean(memory[key]);
      input.closest(".check-item")?.classList.toggle("done", input.checked);
      input.addEventListener("change", () => {
        setNested(key, input.checked);
        input.closest(".check-item")?.classList.toggle("done", input.checked);
        renderProgressSummaries();
      });
    });
  }

  function setupMemoryTextareas() {
    const memory = readMemory();
    document.querySelectorAll("[data-memory-key]").forEach((textarea) => {
      const key = "note:" + textarea.dataset.memoryKey;
      textarea.value = memory[key] || "";
      textarea.addEventListener("input", () => setNested(key, textarea.value));
    });
  }

  function getChecklistStats() {
    const memory = readMemory();
    const total = data().chapters.reduce((sum, ch) => sum + ch.checklist.length, 0);
    let done = 0;
    data().chapters.forEach((ch) => {
      ch.checklist.forEach((_, index) => {
        if (memory[`check:${ch.id}:${index}`]) done += 1;
      });
    });
    return { total, done, percent: total ? Math.round((done / total) * 100) : 0 };
  }

  function progressHtml(stats) {
    return `<div class="progress-bar"><span style="width:${stats.percent}%"></span></div><p>${stats.done}/${stats.total} 项完成 · ${stats.percent}%</p>`;
  }

  function renderProgressSummaries() {
    if (!data()) return;
    const stats = getChecklistStats();
    const home = document.getElementById("home-progress");
    if (home) home.innerHTML = progressHtml(stats);
    const memoryProgress = document.getElementById("memory-progress");
    if (memoryProgress) memoryProgress.innerHTML = progressHtml(stats);
    const list = document.getElementById("memory-chapter-list");
    if (list) {
      list.innerHTML = data().chapters.map((ch) => {
        let done = 0;
        ch.checklist.forEach((_, index) => {
          if (readMemory()[`check:${ch.id}:${index}`]) done += 1;
        });
        return `<a class="chapter-row" href="chapters/${ch.slug}.html"><span>第${ch.number}章</span><strong>${ch.title}</strong><em>${done}/${ch.checklist.length}</em></a>`;
      }).join("");
    }
  }

  function setupFilters() {
    const list = document.getElementById("filterable-list");
    if (list) {
      const filters = Array.from(document.querySelectorAll("[data-filter]"));
      const apply = () => {
        const values = Object.fromEntries(filters.map((f) => [f.dataset.filter, f.value]));
        list.querySelectorAll(".formula-card").forEach((card) => {
          const visible = Object.entries(values).every(([key, value]) => !value || card.dataset[key] === value);
          card.style.display = visible ? "" : "none";
        });
      };
      filters.forEach((filter) => filter.addEventListener("change", apply));
    }
    const glossaryFilter = document.getElementById("glossary-filter");
    const glossaryList = document.getElementById("glossary-list");
    if (glossaryFilter && glossaryList) {
      glossaryFilter.addEventListener("input", () => {
        const q = glossaryFilter.value.trim().toLowerCase();
        glossaryList.querySelectorAll(".term-card").forEach((card) => {
          card.style.display = card.dataset.term.toLowerCase().includes(q) ? "" : "none";
        });
      });
    }
  }

  function setupMemoryExportImport() {
    const dump = document.getElementById("memory-dump");
    document.querySelector("[data-export-memory]")?.addEventListener("click", () => {
      const snapshot = JSON.stringify(buildMemorySnapshot(), null, 2);
      if (dump) dump.value = snapshot;
      const blob = new Blob([snapshot], { type: "application/json" });
      const link = document.createElement("a");
      link.href = URL.createObjectURL(blob);
      link.download = "computational-ad-guide-memory.json";
      link.click();
      URL.revokeObjectURL(link.href);
    });
    document.querySelector("[data-import-memory]")?.addEventListener("change", (event) => {
      const file = event.target.files && event.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const payload = JSON.parse(reader.result);
          writeMemory(normalizeMemoryPayload(payload));
          location.reload();
        } catch (error) {
          if (dump) dump.value = "导入失败：JSON 格式不正确，或不是本站学习记忆文件。";
        }
      };
      reader.readAsText(file);
    });
    document.querySelector("[data-clear-memory]")?.addEventListener("click", () => {
      if (confirm("确认清空当前浏览器中的学习记忆？")) {
        localStorage.removeItem(STORAGE_KEY);
        location.reload();
      }
    });
    setupGithubSync();
  }

  function setSyncStatus(message, kind = "") {
    const status = document.querySelector("[data-sync-status]");
    if (!status) return;
    status.textContent = message;
    status.dataset.kind = kind;
  }

  function fillSyncForm() {
    const config = readSyncConfig();
    const tokenInput = document.querySelector("[data-sync-token]");
    const gistInput = document.querySelector("[data-sync-gist]");
    if (tokenInput && config.token) tokenInput.value = config.token;
    if (gistInput && config.gistId) gistInput.value = config.gistId;
    if (config.gistId) setSyncStatus(`已配置 Gist：${config.gistId}`, "ok");
  }

  async function githubRequest(path, options = {}) {
    const config = readSyncConfig();
    if (!config.token) throw new Error("请先填写 GitHub token。");
    const response = await fetch(`https://api.github.com${path}`, {
      ...options,
      headers: {
        "Accept": "application/vnd.github+json",
        "Content-Type": "application/json",
        "Authorization": `Bearer ${config.token}`,
        ...(options.headers || {}),
      },
    });
    if (!response.ok) {
      const text = await response.text();
      throw new Error(`GitHub API ${response.status}: ${text.slice(0, 160)}`);
    }
    return response.json();
  }

  function saveSyncForm() {
    const token = document.querySelector("[data-sync-token]")?.value.trim();
    const gistId = document.querySelector("[data-sync-gist]")?.value.trim();
    writeSyncConfig({ token, gistId });
    setSyncStatus(gistId ? `已保存 Gist：${gistId}` : "已保存 token。可以先创建私有 Gist。", "ok");
  }

  async function createGist() {
    saveSyncForm();
    setSyncStatus("正在创建私有 Gist...", "pending");
    const gist = await githubRequest("/gists", {
      method: "POST",
      body: JSON.stringify({
        description: "计算广告学习站学习记录",
        public: false,
        files: {
          [SYNC_FILE_NAME]: {
            content: JSON.stringify(buildMemorySnapshot(), null, 2),
          },
        },
      }),
    });
    const config = readSyncConfig();
    config.gistId = gist.id;
    writeSyncConfig(config);
    const gistInput = document.querySelector("[data-sync-gist]");
    if (gistInput) gistInput.value = gist.id;
    setSyncStatus(`已创建并保存到私有 Gist：${gist.id}`, "ok");
  }

  async function pushGist() {
    saveSyncForm();
    const config = readSyncConfig();
    if (!config.gistId) throw new Error("请先填写或创建 Gist ID。");
    setSyncStatus("正在保存到 GitHub Gist...", "pending");
    await githubRequest(`/gists/${config.gistId}`, {
      method: "PATCH",
      body: JSON.stringify({
        files: {
          [SYNC_FILE_NAME]: {
            content: JSON.stringify(buildMemorySnapshot(), null, 2),
          },
        },
      }),
    });
    setSyncStatus(`已保存到 GitHub Gist：${new Date().toLocaleString()}`, "ok");
  }

  async function pullGist() {
    saveSyncForm();
    const config = readSyncConfig();
    if (!config.gistId) throw new Error("请先填写或创建 Gist ID。");
    setSyncStatus("正在从 GitHub Gist 恢复...", "pending");
    const gist = await githubRequest(`/gists/${config.gistId}`);
    const file = gist.files && gist.files[SYNC_FILE_NAME];
    if (!file || !file.content) throw new Error(`Gist 中没有 ${SYNC_FILE_NAME}`);
    const payload = JSON.parse(file.content);
    writeMemory(normalizeMemoryPayload(payload));
    setSyncStatus("已从 GitHub Gist 恢复，正在刷新页面...", "ok");
    location.reload();
  }

  function setupGithubSync() {
    if (!document.querySelector("[data-sync-token]")) return;
    fillSyncForm();
    document.querySelector("[data-save-sync-config]")?.addEventListener("click", saveSyncForm);
    document.querySelector("[data-create-gist]")?.addEventListener("click", () => {
      createGist().catch((error) => setSyncStatus(error.message, "error"));
    });
    document.querySelector("[data-push-gist]")?.addEventListener("click", () => {
      pushGist().catch((error) => setSyncStatus(error.message, "error"));
    });
    document.querySelector("[data-pull-gist]")?.addEventListener("click", () => {
      if (!confirm("确认用 GitHub Gist 中的记录覆盖当前浏览器记录？")) return;
      pullGist().catch((error) => setSyncStatus(error.message, "error"));
    });
  }

  window.BookGuide = {
    STORAGE_KEY,
    SYNC_CONFIG_KEY,
    readMemory,
    writeMemory,
    renderSidebar,
    renderPageToc,
    setupSearch,
    setupTheme,
    setupNavToggle,
    updateReadingProgress,
    setupChecklist,
    setupMemoryTextareas,
    renderProgressSummaries,
    setupFilters,
    setupMemoryExportImport,
  };
})();
