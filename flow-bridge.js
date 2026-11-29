(() => {
  const SCREEN_MODULES = {
    // Phase 1: Auth & Onboarding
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

    // Phase 2: Billing, Invoicing & Notes
    billing_staff_dashboard: { script: "flows/billingFlow.js", ns: "AkountantBillingFlow" },
    billing_staff_invoice_view: { script: "flows/billingFlow.js", ns: "AkountantBillingFlow" },
    dynamic_invoice_workbench_desktop: { script: "flows/billingFlow.js", ns: "AkountantBillingFlow" },
    invoice_template_gallery: { script: "flows/billingFlow.js", ns: "AkountantBillingFlow" },
    invoice_template_customizer: { script: "flows/billingFlow.js", ns: "AkountantBillingFlow" },
    brand_identity_signature_center: { script: "flows/billingFlow.js", ns: "AkountantBillingFlow" },
    label_template_gallery: { script: "flows/billingFlow.js", ns: "AkountantBillingFlow" },
    custom_label_designer: { script: "flows/billingFlow.js", ns: "AkountantBillingFlow" },
    invoice_payment_sharing: { script: "flows/billingFlow.js", ns: "AkountantBillingFlow" },
    credit_note_generation_form: { script: "flows/billingFlow.js", ns: "AkountantBillingFlow" },
    credit_note_sharing_settlement: { script: "flows/billingFlow.js", ns: "AkountantBillingFlow" },
    debit_note_generation_form: { script: "flows/billingFlow.js", ns: "AkountantBillingFlow" },
    debit_note_preview_dispatch: { script: "flows/billingFlow.js", ns: "AkountantBillingFlow" },
    customer_ledger_adjustments: { script: "flows/billingFlow.js", ns: "AkountantBillingFlow" },
    export_statement_configuration: { script: "flows/billingFlow.js", ns: "AkountantBillingFlow" },
    statement_preview_share: { script: "flows/billingFlow.js", ns: "AkountantBillingFlow" },
    e_way_bill_e_invoicing: { script: "flows/billingFlow.js", ns: "AkountantBillingFlow" },

    // Phase 2: Payments & Banking
    customer_payment_portal: { script: "flows/paymentsFlow.js", ns: "AkountantPaymentsFlow" },
    payment_successful_confirmation: { script: "flows/paymentsFlow.js", ns: "AkountantPaymentsFlow" },
    advance_payment_management: { script: "flows/paymentsFlow.js", ns: "AkountantPaymentsFlow" },
    partial_payment_tracker: { script: "flows/paymentsFlow.js", ns: "AkountantPaymentsFlow" },
    one_click_loan_submission: { script: "flows/paymentsFlow.js", ns: "AkountantPaymentsFlow" },

    // Phase 2: Compliance & GST
    compliance_dashboard_tracker: { script: "flows/complianceFlow.js", ns: "AkountantComplianceFlow" },
    desktop_gstin_error_correction_center: { script: "flows/complianceFlow.js", ns: "AkountantComplianceFlow" },
    itc_reconciliation_tool: { script: "flows/complianceFlow.js", ns: "AkountantComplianceFlow" },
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
