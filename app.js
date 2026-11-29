(() => {
  const screens = Array.isArray(window.AUDITBOOKS_SCREENS) ? window.AUDITBOOKS_SCREENS : [];

  const CATEGORY_ORDER = [
    "Billing & Invoicing",
    "Compliance & GST",
    "Payments & Banking",
    "Inventory & Procurement",
    "AI & Automation",
    "Analytics & Reporting",
    "Personnel & Security",
    "Navigation & Search",
    "Onboarding & Tutorials",
  ];

  // Build Category -> Subcategory -> Screens tree
  const tree = [];
  const catMap = new Map();
  for (const s of screens) {
    if (!catMap.has(s.category)) {
      const catNode = { name: s.category, subcategories: [], subMap: new Map(), count: 0 };
      catMap.set(s.category, catNode);
      tree.push(catNode);
    }
    const catNode = catMap.get(s.category);
    catNode.count += 1;
    if (!catNode.subMap.has(s.subcategory)) {
      const subNode = { name: s.subcategory, screens: [] };
      catNode.subMap.set(s.subcategory, subNode);
      catNode.subcategories.push(subNode);
    }
    catNode.subMap.get(s.subcategory).screens.push(s);
  }
  tree.sort((a, b) => {
    const ia = CATEGORY_ORDER.indexOf(a.name);
    const ib = CATEGORY_ORDER.indexOf(b.name);
    return (ia === -1 ? 999 : ia) - (ib === -1 ? 999 : ib);
  });

  // State
  const state = {
    category: null,
    subcategory: null,
    activeScreen: null,
    expandedCategory: tree[0] ? tree[0].name : null,
    expandedSubcategory: null,
    search: "",
    viewMode: "grid", // "grid" | "preview"
    viewport: "desktop", // "desktop" | "mobile"
  };

  // DOM
  const els = {
    sidebar: document.getElementById("sidebar"),
    backdrop: document.getElementById("drawer-backdrop"),
    menuBtn: document.getElementById("mobile-menu-btn"),
    brandBtn: document.getElementById("brand-btn"),
    totalCount: document.getElementById("total-count"),
    sidebarFooter: document.getElementById("sidebar-footer"),
    searchInput: document.getElementById("sidebar-search"),
    searchClear: document.getElementById("search-clear"),
    navContainer: document.getElementById("sidebar-nav"),
    breadcrumbs: document.getElementById("breadcrumbs"),
    sessionPill: document.getElementById("session-pill"),
    startFlowBtn: document.getElementById("btn-start-flow"),
    viewGridBtn: document.getElementById("btn-view-grid"),
    viewPreviewBtn: document.getElementById("btn-view-preview"),
    viewportTrack: document.getElementById("viewport-track"),
    vpDesktopBtn: document.getElementById("btn-vp-desktop"),
    vpMobileBtn: document.getElementById("btn-vp-mobile"),
    openTabBtn: document.getElementById("btn-open-tab"),
    browseView: document.getElementById("browse-view"),
    pageTitle: document.getElementById("page-title"),
    pageSubtitle: document.getElementById("page-subtitle"),
    pageHeaderActions: document.getElementById("page-header-actions"),
    subcatTabs: document.getElementById("subcat-tabs"),
    pageMetaBadge: document.getElementById("page-meta-badge"),
    screenGrid: document.getElementById("screen-grid"),
    emptyState: document.getElementById("empty-state"),
    viewerStage: document.getElementById("viewer-stage"),
    viewerFrame: document.getElementById("viewer-frame"),
    viewerImgWrap: document.getElementById("viewer-image-fallback"),
    viewerImg: document.getElementById("viewer-fallback-img"),
    viewerImgNote: document.getElementById("viewer-image-note"),
    bottomBtns: document.querySelectorAll(".mobile-bottom-btn"),
  };

  function esc(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function chevronSvg(open) {
    return open
      ? '<svg class="nav-chevron" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M4 6l4 4 4-4"/></svg>'
      : '<svg class="nav-chevron" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M6 4l4 4-4 4"/></svg>';
  }

  function openDrawer() {
    els.sidebar.classList.add("open");
    els.backdrop.classList.add("open");
    els.menuBtn.setAttribute("aria-expanded", "true");
  }

  function closeDrawer() {
    els.sidebar.classList.remove("open");
    els.backdrop.classList.remove("open");
    els.menuBtn.setAttribute("aria-expanded", "false");
  }

  function filteredScreens() {
    const q = state.search.trim().toLowerCase();
    return screens.filter((s) => {
      if (state.category && s.category !== state.category) return false;
      if (state.subcategory && s.subcategory !== state.subcategory) return false;
      if (!q) return true;
      return (
        s.name.toLowerCase().includes(q) ||
        s.folder.toLowerCase().includes(q) ||
        s.category.toLowerCase().includes(q) ||
        s.subcategory.toLowerCase().includes(q)
      );
    });
  }

  function firstSubcategory(catName) {
    const node = catMap.get(catName);
    return node && node.subcategories[0] ? node.subcategories[0].name : null;
  }

  function selectAllScreens() {
    state.category = null;
    state.subcategory = null;
    state.activeScreen = null;
    state.viewMode = "grid";
    history.replaceState(null, "", "#");
    renderAll();
    closeDrawer();
  }

  function selectCategory(catName) {
    const firstSub = firstSubcategory(catName);
    if (state.category === catName && state.viewMode === "grid") {
      state.expandedCategory = state.expandedCategory === catName ? null : catName;
      if (!state.subcategory && firstSub) {
        state.subcategory = firstSub;
        state.expandedSubcategory = firstSub;
      }
    } else {
      state.expandedCategory = catName;
      state.category = catName;
      state.subcategory = firstSub;
      state.expandedSubcategory = firstSub;
      state.activeScreen = null;
      state.viewMode = "grid";
      history.replaceState(null, "", "#");
    }
    renderAll();
  }

  function selectSubcategory(catName, subName) {
    const sameSub = state.category === catName && state.subcategory === subName;
    state.expandedCategory = catName;
    state.expandedSubcategory = sameSub && state.expandedSubcategory === subName ? null : subName;
    state.category = catName;
    state.subcategory = subName;
    state.activeScreen = null;
    state.viewMode = "grid";
    history.replaceState(null, "", "#");
    renderAll();
  }

  function openScreen(screen, pushHash = true) {
    state.activeScreen = screen;
    state.category = screen.category;
    state.subcategory = screen.subcategory;
    state.expandedCategory = screen.category;
    state.expandedSubcategory = screen.subcategory;
    state.viewMode = "preview";
    const isMobileScreen = /mobile/i.test(screen.folder);
    state.viewport = isMobileScreen ? "mobile" : "desktop";
    if (pushHash) {
      history.pushState({ folder: screen.folder }, "", "#" + screen.folder);
    }
    renderAll();
    closeDrawer();
  }

  function renderSidebar() {
    const q = state.search.trim().toLowerCase();
    const isFiltering = q.length > 0;
    const totalSubcats = tree.reduce((sum, c) => sum + c.subcategories.length, 0);
    els.totalCount.textContent = String(screens.length);
    els.sidebarFooter.textContent = `${tree.length} categories · ${totalSubcats} sub · ${screens.length} screens`;

    let html = `
      <button type="button" class="nav-all-btn ${!state.category && !state.activeScreen ? "active" : ""}" data-action="all">
        <span>All Screens</span>
        <span class="nav-count tabular-nums">${screens.length}</span>
      </button>
    `;

    for (const cat of tree) {
      const catMatches = cat.subcategories
        .map((sub) => {
          const matchedScreens = isFiltering
            ? sub.screens.filter(
                (s) =>
                  s.name.toLowerCase().includes(q) ||
                  s.folder.toLowerCase().includes(q) ||
                  sub.name.toLowerCase().includes(q) ||
                  cat.name.toLowerCase().includes(q)
              )
            : sub.screens;
          return { ...sub, matchedScreens };
        })
        .filter((sub) => sub.matchedScreens.length > 0);

      if (isFiltering && catMatches.length === 0) continue;

      const isCatOpen = isFiltering || state.expandedCategory === cat.name;
      const isCatActiveBranch = state.category === cat.name;
      const catCount = isFiltering
        ? catMatches.reduce((n, sub) => n + sub.matchedScreens.length, 0)
        : cat.count;

      html += `
        <div class="nav-group">
          <button
            type="button"
            class="nav-parent-btn ${isCatOpen ? "expanded" : ""} ${isCatActiveBranch ? "active-branch" : ""}"
            aria-expanded="${isCatOpen}"
            data-action="cat"
            data-cat="${esc(cat.name)}"
          >
            <span class="nav-parent-left">
              ${chevronSvg(isCatOpen)}
              <span class="nav-parent-label">${esc(cat.name)}</span>
            </span>
            <span class="nav-count tabular-nums">${catCount}</span>
          </button>
      `;

      if (isCatOpen) {
        html += '<div class="nav-sub-tree">';
        for (const sub of catMatches) {
          const isSubActive = state.category === cat.name && state.subcategory === sub.name;
          const isSubOpen = isFiltering || state.expandedSubcategory === sub.name;

          html += `
            <div>
              <button
                type="button"
                class="nav-sub-btn ${isSubActive ? "active" : ""}"
                aria-expanded="${isSubOpen}"
                data-action="sub"
                data-cat="${esc(cat.name)}"
                data-sub="${esc(sub.name)}"
              >
                <span class="nav-sub-left">
                  ${chevronSvg(isSubOpen)}
                  <span class="nav-sub-label">${esc(sub.name)}</span>
                </span>
                <span class="nav-count tabular-nums">${sub.matchedScreens.length}</span>
              </button>
          `;

          if (isSubOpen) {
            html += '<div class="nav-screen-tree">';
            for (const s of sub.matchedScreens) {
              const isCurrent = state.activeScreen && state.activeScreen.folder === s.folder;
              html += `
                <button
                  type="button"
                  class="nav-screen-btn"
                  ${isCurrent ? 'aria-current="page"' : ""}
                  data-action="screen"
                  data-folder="${esc(s.folder)}"
                  title="${esc(s.name)}"
                >
                  <span class="nav-screen-label">${esc(s.name)}</span>
                </button>
              `;
            }
            html += "</div>";
          }
          html += "</div>";
        }
        html += "</div>";
      }
      html += "</div>";
    }

    els.navContainer.innerHTML = html;
  }

  function renderTopbar() {
    const parts = [
      `<button type="button" class="crumb-btn crumb-brand" data-crumb="all">Ownlyst</button>`,
    ];
    if (state.category) {
      parts.push('<span class="crumb-sep">/</span>');
      if (state.subcategory || state.activeScreen) {
        parts.push(
          `<button type="button" class="crumb-btn" data-crumb="cat" data-cat="${esc(state.category)}">${esc(state.category)}</button>`
        );
      } else {
        parts.push(`<span class="crumb-current">${esc(state.category)}</span>`);
      }
    }
    if (state.subcategory) {
      parts.push('<span class="crumb-sep">/</span>');
      if (state.activeScreen) {
        parts.push(
          `<button type="button" class="crumb-btn" data-crumb="sub" data-cat="${esc(state.category)}" data-sub="${esc(state.subcategory)}">${esc(state.subcategory)}</button>`
        );
      } else {
        parts.push(`<span class="crumb-current">${esc(state.subcategory)}</span>`);
      }
    }
    if (state.activeScreen) {
      parts.push('<span class="crumb-sep">/</span>');
      parts.push(`<span class="crumb-current">${esc(state.activeScreen.name)}</span>`);
    } else if (!state.category) {
      parts.push('<span class="crumb-sep">/</span>');
      parts.push('<span class="crumb-current">All Screens</span>');
    }
    els.breadcrumbs.innerHTML = parts.join("");

    // View mode track
    const inPreview = state.viewMode === "preview" && state.activeScreen;
    els.viewGridBtn.setAttribute("aria-pressed", String(!inPreview));
    els.viewPreviewBtn.setAttribute("aria-pressed", String(Boolean(inPreview)));
    els.viewPreviewBtn.disabled = !state.activeScreen;

    // Viewport mode track
    els.viewportTrack.style.display = inPreview ? "inline-flex" : "none";
    els.vpDesktopBtn.setAttribute("aria-pressed", String(state.viewport === "desktop"));
    els.vpMobileBtn.setAttribute("aria-pressed", String(state.viewport === "mobile"));

    // Primary CTA
    if (inPreview && state.activeScreen) {
      const targetUrl = state.activeScreen.code || state.activeScreen.image;
      els.openTabBtn.href = targetUrl;
      els.openTabBtn.style.display = "inline-flex";
    } else {
      els.openTabBtn.style.display = "none";
    }

    // Session badge
    const flowState = window.AkountantFlow ? window.AkountantFlow.getFlowState() : null;
    if (flowState && flowState.user) {
      els.sessionPill.textContent = `${flowState.role}: ${flowState.user}`;
      els.sessionPill.style.display = "inline-flex";
    } else {
      els.sessionPill.style.display = "none";
    }
  }

  function renderWorkspace() {
    const inPreview = state.viewMode === "preview" && state.activeScreen;
    if (inPreview) {
      els.browseView.style.display = "none";
      els.viewerStage.classList.add("active");
      els.viewerStage.classList.toggle("mode-mobile", state.viewport === "mobile");

      const s = state.activeScreen;
      if (s.code) {
        els.viewerImgWrap.classList.remove("visible");
        els.viewerFrame.style.display = "block";
        if (els.viewerFrame.getAttribute("data-loaded") !== s.code) {
          els.viewerFrame.src = s.code;
          els.viewerFrame.setAttribute("data-loaded", s.code);
        }
      } else {
        els.viewerFrame.style.display = "none";
        els.viewerFrame.removeAttribute("src");
        els.viewerFrame.removeAttribute("data-loaded");
        els.viewerImg.src = s.image;
        els.viewerImg.alt = s.name;
        els.viewerImgNote.textContent = `PNG preview only — ${s.folder} has no HTML code file.`;
        els.viewerImgWrap.classList.add("visible");
      }
      return;
    }

    els.viewerStage.classList.remove("active");
    els.browseView.style.display = "block";

    const list = filteredScreens();
    const title = state.subcategory || state.category || "All Screens";
    const subtitle = state.subcategory
      ? `${state.category} — screens grouped under ${state.subcategory}`
      : state.category
      ? `Browse all subcategories and screens in ${state.category}`
      : "Unified screen gallery organized by category and subcategory";

    els.pageTitle.textContent = title;
    els.pageSubtitle.textContent = subtitle;
    els.pageMetaBadge.textContent = `${list.length} ${list.length === 1 ? "screen" : "screens"}`;

    if (state.category && catMap.has(state.category)) {
      const subs = catMap.get(state.category).subcategories;
      els.subcatTabs.innerHTML = subs
        .map((sub) => {
          const active = state.subcategory === sub.name;
          return `<button type="button" class="tab-btn" aria-pressed="${active}" data-subtab="${esc(sub.name)}">${esc(sub.name)} <span class="tabular-nums">(${sub.screens.length})</span></button>`;
        })
        .join("");
      els.subcatTabs.style.display = "";
    } else {
      els.subcatTabs.innerHTML = "";
      els.subcatTabs.style.display = "none";
    }

    if (list.length === 0) {
      els.screenGrid.innerHTML = "";
      els.emptyState.classList.add("visible");
      return;
    }

    els.emptyState.classList.remove("visible");
    els.screenGrid.innerHTML = list
      .map(
        (s) => `
        <button type="button" class="screen-card" data-open-folder="${esc(s.folder)}">
          <div class="card-thumb">
            <img src="${esc(s.image)}" alt="${esc(s.name)}" loading="lazy">
            <span class="card-tag ${s.code ? "" : "tag-png"}">${s.code ? "HTML" : "PNG Only"}</span>
          </div>
          <div class="card-body">
            <div class="card-title">${esc(s.name)}</div>
            <div class="card-meta">${esc(s.category)} · ${esc(s.subcategory)}</div>
          </div>
        </button>
      `
      )
      .join("");
  }

  function renderBottomBar() {
    els.bottomBtns.forEach((btn) => {
      const cat = btn.getAttribute("data-quick-cat");
      const active =
        (cat === "ALL" && !state.category) ||
        (cat && cat !== "ALL" && cat !== "MENU" && state.category === cat);
      btn.classList.toggle("active", Boolean(active));
    });
  }

  function renderAll() {
    renderSidebar();
    renderTopbar();
    renderWorkspace();
    renderBottomBar();
  }

  // Event Delegation
  els.navContainer.addEventListener("click", (e) => {
    const btn = e.target.closest("button[data-action]");
    if (!btn) return;
    const action = btn.getAttribute("data-action");
    if (action === "all") {
      selectAllScreens();
    } else if (action === "cat") {
      selectCategory(btn.getAttribute("data-cat"));
    } else if (action === "sub") {
      selectSubcategory(btn.getAttribute("data-cat"), btn.getAttribute("data-sub"));
    } else if (action === "screen") {
      const folder = btn.getAttribute("data-folder");
      const match = screens.find((s) => s.folder === folder);
      if (match) openScreen(match);
    }
  });

  els.breadcrumbs.addEventListener("click", (e) => {
    const btn = e.target.closest("button[data-crumb]");
    if (!btn) return;
    const type = btn.getAttribute("data-crumb");
    if (type === "all") {
      selectAllScreens();
    } else if (type === "cat") {
      const catName = btn.getAttribute("data-cat");
      const firstSub = firstSubcategory(catName);
      state.category = catName;
      state.subcategory = firstSub;
      state.expandedCategory = catName;
      state.expandedSubcategory = firstSub;
      state.activeScreen = null;
      state.viewMode = "grid";
      history.replaceState(null, "", "#");
      renderAll();
    } else if (type === "sub") {
      state.category = btn.getAttribute("data-cat");
      state.subcategory = btn.getAttribute("data-sub");
      state.activeScreen = null;
      state.viewMode = "grid";
      history.replaceState(null, "", "#");
      renderAll();
    }
  });

  els.screenGrid.addEventListener("click", (e) => {
    const card = e.target.closest("button[data-open-folder]");
    if (!card) return;
    const folder = card.getAttribute("data-open-folder");
    const match = screens.find((s) => s.folder === folder);
    if (match) openScreen(match);
  });

  els.subcatTabs.addEventListener("click", (e) => {
    const btn = e.target.closest("button[data-subtab]");
    if (!btn || !state.category) return;
    const subName = btn.getAttribute("data-subtab");
    state.subcategory = subName;
    state.expandedCategory = state.category;
    state.expandedSubcategory = subName;
    state.activeScreen = null;
    state.viewMode = "grid";
    history.replaceState(null, "", "#");
    renderAll();
  });

  els.searchInput.addEventListener("input", (e) => {
    state.search = e.target.value;
    els.searchClear.classList.toggle("visible", state.search.length > 0);
    if (state.viewMode === "preview") {
      state.viewMode = "grid";
    }
    renderAll();
  });

  els.searchClear.addEventListener("click", () => {
    state.search = "";
    els.searchInput.value = "";
    els.searchClear.classList.remove("visible");
    renderAll();
    els.searchInput.focus();
  });

  els.brandBtn.addEventListener("click", selectAllScreens);
  els.menuBtn.addEventListener("click", openDrawer);
  els.backdrop.addEventListener("click", closeDrawer);

  if (els.startFlowBtn) {
    els.startFlowBtn.addEventListener("click", () => {
      if (window.AkountantFlow) {
        window.AkountantFlow.resetFlowState();
      }
      const loginScreen = screens.find((s) => s.folder === "role_based_login");
      if (loginScreen) openScreen(loginScreen);
    });
  }

  window.addEventListener("message", (event) => {
    const data = event && event.data;
    if (!data || data.type !== "NAVIGATE" || !data.folder) return;
    if (data.state && window.AkountantFlow) {
      window.AkountantFlow.setFlowState(data.state);
    }
    const target = screens.find((s) => s.folder === data.folder);
    if (target) {
      openScreen(target);
    }
  });

  els.viewGridBtn.addEventListener("click", () => {
    state.viewMode = "grid";
    renderAll();
  });

  els.viewPreviewBtn.addEventListener("click", () => {
    if (!state.activeScreen) return;
    state.viewMode = "preview";
    renderAll();
  });

  els.vpDesktopBtn.addEventListener("click", () => {
    state.viewport = "desktop";
    renderTopbar();
    renderWorkspace();
  });

  els.vpMobileBtn.addEventListener("click", () => {
    state.viewport = "mobile";
    renderTopbar();
    renderWorkspace();
  });

  els.bottomBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const cat = btn.getAttribute("data-quick-cat");
      if (cat === "MENU") {
        openDrawer();
      } else if (cat === "ALL") {
        selectAllScreens();
      } else {
        selectCategory(cat);
      }
    });
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && els.sidebar.classList.contains("open")) {
      closeDrawer();
    }
  });

  function syncFromHash() {
    const hash = window.location.hash.replace(/^#/, "");
    if (!hash) {
      state.activeScreen = null;
      state.viewMode = "grid";
      renderAll();
      return;
    }
    const match = screens.find((s) => s.folder === hash);
    if (match) {
      openScreen(match, false);
    } else {
      renderAll();
    }
  }

  window.addEventListener("hashchange", syncFromHash);
  window.addEventListener("popstate", syncFromHash);

  syncFromHash();
})();
