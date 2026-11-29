(() => {
  const SCREEN_MODULES = {
    role_based_login: { script: "flows/authFlow.js", ns: "AkountantAuthFlow" },
    staff_access_request: { script: "flows/authFlow.js", ns: "AkountantAuthFlow" },
    access_request_confirmation: { script: "flows/authFlow.js", ns: "AkountantAuthFlow" },
    set_safety_pin: { script: "flows/authFlow.js", ns: "AkountantAuthFlow" },
    staff_onboarding_welcome: { script: "flows/authFlow.js", ns: "AkountantAuthFlow" },
    complete_onboarding_setup: { script: "flows/authFlow.js", ns: "AkountantAuthFlow" },
    business_industry_selection: { script: "flows/authFlow.js", ns: "AkountantAuthFlow" },
    personalizing_app_experience: { script: "flows/authFlow.js", ns: "AkountantAuthFlow" },
    industry_setup_complete: { script: "flows/authFlow.js", ns: "AkountantAuthFlow" },
    bank_upi_payment_setup: { script: "flows/authFlow.js", ns: "AkountantAuthFlow" },
  };

  function resolveBasePrefix() {
    const current = document.currentScript;
    if (current && current.getAttribute("src")) {
      return current.getAttribute("src").replace(/flow-bridge\.js(?:\?.*)?$/, "");
    }
    return "../../";
  }

  function getScreenFolder() {
    const file = window.location.pathname.split("/").pop() || "";
    return file.replace(/\.html$/i, "");
  }

  function loadScript(src) {
    return new Promise((resolve, reject) => {
      const s = document.createElement("script");
      s.src = src;
      s.onload = resolve;
      s.onerror = reject;
      document.head.appendChild(s);
    });
  }

  async function boot() {
    const folder = getScreenFolder();
    const entry = SCREEN_MODULES[folder];
    if (!entry) return;

    const base = resolveBasePrefix();
    if (!window.AkountantFlow) {
      await loadScript(`${base}flow-core.js`);
    }
    if (!window[entry.ns]) {
      await loadScript(`${base}${entry.script}`);
    }
    if (window[entry.ns] && typeof window[entry.ns].init === "function") {
      window[entry.ns].init(folder);
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
