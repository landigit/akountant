(() => {
  const STORAGE_KEY = "akountant_flow_state_v1";

  const DEFAULT_STATE = {
    role: "Owner",
    user: "",
    industry: "Retail Shop",
    onboardingDone: false,
    pinFlow: "reset",
    pinSet: false,
    pendingRequest: null,
    bankSetup: null,
    lastNotice: null,
  };

  function getFlowState() {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return { ...DEFAULT_STATE };
      return { ...DEFAULT_STATE, ...JSON.parse(raw) };
    } catch {
      return { ...DEFAULT_STATE };
    }
  }

  function setFlowState(patch) {
    const next = { ...getFlowState(), ...(patch || {}) };
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage failures in restricted contexts
    }
    return next;
  }

  function resetFlowState() {
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage failures
    }
    return { ...DEFAULT_STATE };
  }

  function navigateTo(screenFolder, patch) {
    const state = patch ? setFlowState(patch) : getFlowState();
    if (window.parent && window.parent !== window) {
      window.parent.postMessage(
        { type: "NAVIGATE", folder: screenFolder, state },
        "*"
      );
      return;
    }
    window.location.href = `${screenFolder}.html`;
  }

  function cleanText(el) {
    const clone = el.cloneNode(true);
    clone
      .querySelectorAll(".material-symbols-outlined, .material-icons, svg")
      .forEach((n) => n.remove());
    return clone.textContent.replace(/\s+/g, " ").trim();
  }

  function findElements(selectorOrText, root = document) {
    if (/^[#.\[]|^(?:form|input|button|a|div|label)\b/i.test(selectorOrText)) {
      const matched = Array.from(root.querySelectorAll(selectorOrText));
      if (matched.length > 0) return matched;
    }
    const target = selectorOrText.toLowerCase().trim();
    const candidates = Array.from(
      root.querySelectorAll('button, a, [role="button"]')
    );
    const exact = candidates.filter(
      (el) => cleanText(el).toLowerCase() === target
    );
    if (exact.length > 0) return exact;
    const partial = candidates.filter((el) =>
      cleanText(el).toLowerCase().includes(target)
    );
    if (partial.length > 0) return partial;
    return candidates.filter((el) =>
      el.textContent.replace(/\s+/g, " ").trim().toLowerCase().includes(target)
    );
  }

  function bindAction(selectorOrText, handler, root = document) {
    const els = findElements(selectorOrText, root);
    els.forEach((el) => {
      if (el.dataset.flowBound === selectorOrText) return;
      el.dataset.flowBound = selectorOrText;
      el.style.cursor = "pointer";
      el.addEventListener("click", (ev) => {
        if (el.tagName === "A" || el.type === "submit") {
          ev.preventDefault();
        }
        handler(el, ev);
      });
    });
    return els.length;
  }

  function bindRouteMap(screenFolder, routes, root = document) {
    Object.entries(routes || {}).forEach(([selectorOrText, target]) => {
      bindAction(
        selectorOrText,
        (el, ev) => {
          if (typeof target === "function") {
            target(el, ev, screenFolder);
          } else if (typeof target === "string") {
            navigateTo(target);
          }
        },
        root
      );
    });
  }

  function readFormValues(root = document) {
    const values = {};
    const fields = root.querySelectorAll("input, select, textarea");
    fields.forEach((field, idx) => {
      if (field.type === "radio" && !field.checked) return;
      const container = field.closest(".flex.flex-col, label, div");
      const labelEl = container ? container.querySelector("label") : null;
      const key =
        field.name ||
        field.id ||
        (labelEl ? cleanText(labelEl) : "") ||
        field.placeholder ||
        `field_${idx}`;
      values[key] =
        field.type === "checkbox" ? Boolean(field.checked) : field.value.trim();
    });
    return values;
  }

  function showFlowNotice(message, tone = "info") {
    const existing = document.getElementById("akountant-flow-notice");
    if (existing) existing.remove();

    const palette =
      tone === "error"
        ? { bg: "#FEF2F2", border: "#FECACA", text: "#B91C1C" }
        : tone === "success"
        ? { bg: "#F0FDF4", border: "#BBF7D0", text: "#15803D" }
        : { bg: "#FFFFFF", border: "#111111", text: "#111111" };

    const box = document.createElement("div");
    box.id = "akountant-flow-notice";
    box.setAttribute("role", "status");
    box.textContent = message;
    Object.assign(box.style, {
      position: "fixed",
      right: "20px",
      bottom: "20px",
      zIndex: "9999",
      background: palette.bg,
      color: palette.text,
      border: `1px solid ${palette.border}`,
      padding: "10px 14px",
      fontSize: "12px",
      fontWeight: "600",
      fontFamily: "Sora, Inter, sans-serif",
      boxShadow: "0 10px 30px rgba(17,17,17,0.12)",
    });
    document.body.appendChild(box);
    window.setTimeout(() => box.remove(), 3200);
  }

  window.AkountantFlow = {
    getFlowState,
    setFlowState,
    resetFlowState,
    navigateTo,
    bindAction,
    bindRouteMap,
    readFormValues,
    showFlowNotice,
    cleanText,
  };
})();
