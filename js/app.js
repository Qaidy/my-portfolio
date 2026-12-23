const CATEGORY_LABELS = {
  web: "Web",
  mobile: "Mobile",
  laravel: "Laravel",
  other: "Other",
};

const menuToggle = document.getElementById("menu-toggle");
const mobileNav = document.getElementById("mobile-nav");

function setMenu(open) {
  menuToggle.setAttribute("aria-expanded", String(open));
  mobileNav.hidden = !open;
}

if (menuToggle && mobileNav) {
  menuToggle.addEventListener("click", () => {
    setMenu(menuToggle.getAttribute("aria-expanded") !== "true");
  });

  mobileNav.addEventListener("click", (event) => {
    if (event.target.closest("a")) setMenu(false);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menuToggle.getAttribute("aria-expanded") === "true") {
      setMenu(false);
      menuToggle.focus();
    }
  });

  window.matchMedia("(min-width: 900px)").addEventListener("change", (event) => {
    if (event.matches) setMenu(false);
  });
}

function initGalleries() {
  document.querySelectorAll("[data-gallery]").forEach((gallery) => {
    const main = gallery.querySelector(".gallery-main");
    const caption = gallery.querySelector(".gallery-caption");
    const thumbs = Array.from(gallery.querySelectorAll(".gallery-thumb"));
    const school = gallery.dataset.school;
    if (!main || !caption || !thumbs.length) return;

    thumbs.forEach((thumb, index) => {
      thumb.addEventListener("click", () => {
        if (thumb.getAttribute("aria-pressed") === "true") return;

        thumbs.forEach((item) => {
          item.setAttribute("aria-pressed", String(item === thumb));
        });

        main.srcset = thumb.dataset.srcset;
        main.src = thumb.dataset.src;
        main.width = Number(thumb.dataset.width);
        main.height = Number(thumb.dataset.height);
        main.alt = thumb.dataset.alt;

        if (thumb.dataset.portrait === "true") {
          main.dataset.portrait = "true";
        } else {
          delete main.dataset.portrait;
        }

        caption.textContent = `${school}, photo ${index + 1} of ${thumbs.length}`;

        if (main.animate && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
          main.animate([{ opacity: 0.35 }, { opacity: 1 }], {
            duration: 180,
            easing: "ease-out",
          });
        }
      });
    });
  });
}

function initReveals() {
  const targets = document.querySelectorAll(
    ".section-head h2, .school-wide-head, .toolkit-grid > div:first-child"
  );
  if (!targets.length) return;

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduceMotion || !("IntersectionObserver" in window)) return;

  targets.forEach((target) => target.classList.add("reveal"));
  document.documentElement.classList.add("reveal-ready");

  const observer = new IntersectionObserver(
    (entries, currentObserver) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        currentObserver.unobserve(entry.target);
      });
    },
    { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
  );

  targets.forEach((target) => observer.observe(target));
}

function createElement(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function createExternalLink(href, label, projectName, suffix) {
  const link = createElement("a", "", label);
  link.href = href;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  link.append(createElement("span", "sr-only", ` ${suffix}`));
  link.setAttribute("aria-label", `${label} for ${projectName}${suffix.includes("GitHub") ? " on GitHub" : ""} (opens in new tab)`);
  return link;
}

function initProjectDirectory() {
  const list = document.getElementById("project-list");
  const status = document.getElementById("project-status");
  const searchInput = document.getElementById("project-search");
  const filterButtons = Array.from(document.querySelectorAll(".filter-btn"));
  const countNodes = Array.from(document.querySelectorAll(".filter-count"));
  if (!list || !status || !searchInput || !filterButtons.length) return;

  let allProjects = [];
  let loadState = "loading";
  let activeFilter = "all";
  let query = "";
  let requestId = 0;

  function updateCounts() {
    const counts = { all: allProjects.length, web: 0, mobile: 0, laravel: 0, other: 0 };
    allProjects.forEach((project) => {
      if (Object.prototype.hasOwnProperty.call(counts, project.category)) {
        counts[project.category] += 1;
      }
    });
    countNodes.forEach((node) => {
      const key = node.dataset.count;
      node.textContent = Number.isFinite(counts[key]) ? String(counts[key]) : "";
    });
  }

  function clearCounts() {
    countNodes.forEach((node) => {
      node.textContent = "";
    });
  }

  function buildSkeleton() {
    const row = createElement("div", "skeleton-row");
    row.setAttribute("aria-hidden", "true");

    const index = createElement("span", "skeleton-index");
    const lines = createElement("div", "skeleton-lines");
    lines.append(
      createElement("span", "skeleton-bar skeleton-bar-title"),
      createElement("span", "skeleton-bar skeleton-bar-wide"),
      createElement("span", "skeleton-bar skeleton-bar-mid")
    );
    row.append(index, lines);
    return row;
  }

  function buildStatePanel(title, message, buttonLabel, onAction) {
    const panel = createElement("div", "state-panel");
    const copy = createElement("div");
    copy.append(createElement("h3", "", title), createElement("p", "", message));

    const button = createElement("button", "btn btn-secondary", buttonLabel);
    button.type = "button";
    button.addEventListener("click", onAction);

    panel.append(copy, button);
    return panel;
  }

  function filteredProjects() {
    const normalizedQuery = query.trim().toLowerCase();
    return allProjects.filter((project) => {
      const matchesFilter = activeFilter === "all" || project.category === activeFilter;
      if (!matchesFilter) return false;
      if (!normalizedQuery) return true;

      const haystack = [
        project.name,
        project.description,
        project.language,
        CATEGORY_LABELS[project.category] || project.category,
        ...(Array.isArray(project.tags) ? project.tags : []),
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(normalizedQuery);
    });
  }

  function buildProjectRow(project, index) {
    const row = createElement("article", "project-row");

    const indexNode = createElement("span", "project-index", String(index + 1).padStart(2, "0"));
    indexNode.setAttribute("aria-hidden", "true");

    const main = createElement("div", "project-main");
    main.append(
      createElement("h3", "project-name", project.name),
      createElement("p", "project-desc", project.description)
    );

    const meta = createElement("p", "project-meta");
    meta.append(
      createElement("span", "project-kind", CATEGORY_LABELS[project.category] || project.category),
      document.createTextNode(` · ${(project.tags || []).join(" · ")}`)
    );
    main.append(meta);

    const links = createElement("div", "project-links");
    links.append(createExternalLink(project.repo, "Source", project.name, "Open source on GitHub"));
    if (project.demo) {
      links.append(createExternalLink(project.demo, "Live demo", project.name, "Open live demo"));
    }

    row.append(indexNode, main, links);
    return row;
  }

  function resetFilters() {
    activeFilter = "all";
    query = "";
    searchInput.value = "";
    filterButtons.forEach((button) => {
      button.setAttribute("aria-pressed", String(button.dataset.filter === "all"));
    });
    render();
    searchInput.focus();
  }

  function render() {
    if (loadState === "loading") {
      list.setAttribute("aria-busy", "true");
      status.textContent = "Loading repositories...";
      list.replaceChildren(buildSkeleton(), buildSkeleton(), buildSkeleton(), buildSkeleton());
      return;
    }

    list.setAttribute("aria-busy", "false");

    if (loadState === "error") {
      status.textContent = "The project index could not load.";
      list.replaceChildren(
        buildStatePanel(
          "The project index did not load.",
          "The page could not read projects.json. Check your connection, then try again.",
          "Try again",
          loadProjects
        )
      );
      return;
    }

    if (!allProjects.length) {
      status.textContent = "No projects are listed yet.";
      list.replaceChildren(
        buildStatePanel(
          "No projects are listed yet.",
          "Add entries to projects.json, then reload this section.",
          "Reload projects",
          loadProjects
        )
      );
      return;
    }

    const matches = filteredProjects();

    if (!matches.length) {
      const conditions = [];
      if (query.trim()) conditions.push(`the search “${query.trim()}”`);
      if (activeFilter !== "all") conditions.push(`the ${CATEGORY_LABELS[activeFilter]} filter`);
      status.textContent = "No projects match the current search and filters.";
      list.replaceChildren(
        buildStatePanel(
          "No projects match those filters.",
          `Nothing matches ${conditions.join(" with ")}. Try a different search, or clear the filters to see all ${allProjects.length} projects.`,
          "Clear search and filters",
          resetFilters
        )
      );
      return;
    }

    status.textContent = `Showing ${matches.length} of ${allProjects.length} projects.`;
    list.replaceChildren(...matches.map((project) => buildProjectRow(project, allProjects.indexOf(project))));
  }

  async function loadProjects() {
    const currentRequest = ++requestId;
    loadState = "loading";
    clearCounts();
    render();

    try {
      const response = await fetch("data/projects.json", { cache: "no-store" });
      if (!response.ok) throw new Error(`Request failed with status ${response.status}`);
      const data = await response.json();
      if (currentRequest !== requestId) return;
      if (!Array.isArray(data)) throw new Error("Project data is not a list");

      allProjects = data;
      loadState = "ready";
      updateCounts();
      render();
    } catch (error) {
      if (currentRequest !== requestId) return;
      loadState = "error";
      render();
    }
  }

  searchInput.addEventListener("input", () => {
    query = searchInput.value;
    render();
  });

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      activeFilter = button.dataset.filter || "all";
      filterButtons.forEach((item) => {
        item.setAttribute("aria-pressed", String(item === button));
      });
      render();
    });
  });

  loadProjects();
}

initGalleries();
initReveals();
initProjectDirectory();
