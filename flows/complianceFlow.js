(() => {
  const F = window.AkountantFlow;

  function openComplianceOverview() {
    F.bindRouteMap("compliance_dashboard_tracker", {
      "View Report": "itc_reconciliation_tool",
      "Open Full MIS Dashboard": "business_mis_summary",
      "Full Calendar": "gstr_filing_automation_dashboard_desktop",
    });

    // Live TDS Quick-Calc interactivity
    const grossInput = document.querySelector('input[placeholder*="0.00"]');
    const tdsSelect = document.querySelector("select");
    const liabilityEl = Array.from(document.querySelectorAll("span")).find((s) =>
      s.textContent.trim().startsWith("₹") && s.className.includes("text-xl")
    );

    function recalcTds() {
      if (!grossInput || !tdsSelect || !liabilityEl) return;
      const gross = parseFloat(grossInput.value.replace(/[^0-9.]/g, "")) || 0;
      const rateMatch = tdsSelect.value.match(/(\d+(?:\.\d+)?)%/);
      const rate = rateMatch ? parseFloat(rateMatch[1]) / 100 : 0.1;
      const tds = gross * rate;
      liabilityEl.textContent =
        "₹ " +
        tds.toLocaleString("en-IN", {
          minimumFractionDigits: 2,
          maximumFractionDigits: 2,
        });
    }

    if (grossInput) grossInput.addEventListener("input", recalcTds);
    if (tdsSelect) tdsSelect.addEventListener("change", recalcTds);
  }

  function fixGstinOrHsnError() {
    F.bindRouteMap("desktop_gstin_error_correction_center", {
      "Validate & Fix": (el) => {
        const row = el.closest("tr");
        if (row) row.style.opacity = "0.55";
        F.showFlowNotice("GSTIN validated and auto-corrected", "success");
      },
      Fix: (el) => {
        const row = el.closest("tr");
        if (row) row.style.opacity = "0.55";
        F.showFlowNotice("HSN/GSTIN mismatch fixed", "success");
      },
      "Update Record": () =>
        F.showFlowNotice("Party Master record updated", "success"),
      "Apply & Sync": () =>
        F.navigateTo("compliance_dashboard_tracker", {
          lastNotice: "All GSTIN corrections synced",
        }),
      "Sync Data": () =>
        F.showFlowNotice("GST portal sync completed", "success"),
    });
  }

  function reconcileItcRecords() {
    F.bindRouteMap("itc_reconciliation_tool", {
      "Fetch GSTR-2B": () =>
        F.showFlowNotice("Fetched latest GSTR-2B records", "success"),
      "Detailed List": () =>
        F.showFlowNotice("Switched to Detailed ITC List", "info"),
      "Summary View": () =>
        F.showFlowNotice("Switched to ITC Summary View", "info"),
      "Nudge Vendor": () =>
        F.navigateTo("automated_reminder_settings", {
          lastNotice: "Opened vendor ITC reminder rules",
        }),
      "View Diff": () =>
        F.navigateTo("desktop_gstin_error_correction_center"),
      "Export CSV": () =>
        F.showFlowNotice("Exported ITC reconciliation CSV", "success"),
    });
  }

  function init(screenFolder) {
    const state = F.getFlowState();
    if (state.lastNotice) {
      F.showFlowNotice(state.lastNotice, "success");
      F.setFlowState({ lastNotice: null });
    }

    if (screenFolder === "compliance_dashboard_tracker") {
      openComplianceOverview();
    } else if (screenFolder === "desktop_gstin_error_correction_center") {
      fixGstinOrHsnError();
    } else if (screenFolder === "itc_reconciliation_tool") {
      reconcileItcRecords();
    }
  }

  window.AkountantComplianceFlow = {
    openComplianceOverview,
    fixGstinOrHsnError,
    reconcileItcRecords,
    init,
  };
})();
