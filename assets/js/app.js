
document.addEventListener("DOMContentLoaded", () => {
  BookGuide.setupTheme();
  BookGuide.setupNavToggle();
  BookGuide.renderSidebar();
  BookGuide.renderPageToc();
  BookGuide.setupSearch();
  BookGuide.setupChecklist();
  BookGuide.setupMemoryTextareas();
  BookGuide.renderProgressSummaries();
  BookGuide.setupFilters();
  BookGuide.setupMemoryExportImport();
  BookVisualizations.renderKnowledgeGraph();
  BookGuide.updateReadingProgress();
  window.addEventListener("scroll", BookGuide.updateReadingProgress, { passive: true });
});
