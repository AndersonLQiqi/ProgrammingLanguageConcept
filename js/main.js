document.addEventListener("DOMContentLoaded", () => {
  // Highlight active navigation link based on current page
  const currentPage = window.location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll("nav a").forEach((link) => {
    const href = link.getAttribute("href");
    if (href === currentPage) {
      link.classList.add("active");
    }
  });

  // Switch popularity source notes on background.html
  const tabs = document.querySelectorAll(".tab-btn[data-source]");
  const panels = document.querySelectorAll(".source-panel[data-panel]");

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const target = tab.getAttribute("data-source");

      tabs.forEach((t) => t.classList.remove("active"));
      tab.classList.add("active");

      panels.forEach((panel) => {
        panel.style.display = panel.getAttribute("data-panel") === target ? "block" : "none";
      });
    });
  });
});