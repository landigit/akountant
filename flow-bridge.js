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

    // Phase 3: Inventory & Procurement
    stock_inventory_dashboard: { script: "flows/inventoryFlow.js", ns: "AkountantInventoryFlow" },
    expiry_batch_tracker: { script: "flows/inventoryFlow.js", ns: "AkountantInventoryFlow" },
    inventory_clerk_expiry_view: { script: "flows/inventoryFlow.js", ns: "AkountantInventoryFlow" },
    stock_alerts_reorder_settings: { script: "flows/inventoryFlow.js", ns: "AkountantInventoryFlow" },
    inventory_clerk_portal: { script: "flows/inventoryFlow.js", ns: "AkountantInventoryFlow" },
    scan_add_stock_camera: { script: "flows/inventoryFlow.js", ns: "AkountantInventoryFlow" },
    stock_added_confirmation: { script: "flows/inventoryFlow.js", ns: "AkountantInventoryFlow" },
    purchase_order_management: { script: "flows/inventoryFlow.js", ns: "AkountantInventoryFlow" },
    new_purchase_order: { script: "flows/inventoryFlow.js", ns: "AkountantInventoryFlow" },
    po_preview_dispatch: { script: "flows/inventoryFlow.js", ns: "AkountantInventoryFlow" },
    pending_goods_receipt_list: { script: "flows/inventoryFlow.js", ns: "AkountantInventoryFlow" },
    goods_receipt_entry_form: { script: "flows/inventoryFlow.js", ns: "AkountantInventoryFlow" },
    grn_confirmation_summary: { script: "flows/inventoryFlow.js", ns: "AkountantInventoryFlow" },
    damaged_goods_returns_report: { script: "flows/inventoryFlow.js", ns: "AkountantInventoryFlow" },
    printer_setup_calibration: { script: "flows/inventoryFlow.js", ns: "AkountantInventoryFlow" },

    // Phase 3: AI & Automation
    ai_upload_automation_center: { script: "flows/aiFlow.js", ns: "AkountantAiFlow" },
    ai_bank_statement_parser: { script: "flows/aiFlow.js", ns: "AkountantAiFlow" },
    quick_kyc_scan_auto_fill: { script: "flows/aiFlow.js", ns: "AkountantAiFlow" },
    document_automation_vault: { script: "flows/aiFlow.js", ns: "AkountantAiFlow" },
    ai_expense_control_dashboard: { script: "flows/aiFlow.js", ns: "AkountantAiFlow" },
    ai_expense_control: { script: "flows/aiFlow.js", ns: "AkountantAiFlow" },
    auto_statement_configuration: { script: "flows/aiFlow.js", ns: "AkountantAiFlow" },
    automated_reminder_settings: { script: "flows/aiFlow.js", ns: "AkountantAiFlow" },
    voice_to_entry_assistant: { script: "flows/aiFlow.js", ns: "AkountantAiFlow" },
    ai_loan_assistant_dashboard: { script: "flows/aiFlow.js", ns: "AkountantAiFlow" },

    // Phase 3: Analytics & Reporting
    business_health_dashboard: { script: "flows/analyticsFlow.js", ns: "AkountantAnalyticsFlow" },
    business_mis_summary: { script: "flows/analyticsFlow.js", ns: "AkountantAnalyticsFlow" },
    multi_branch_analytics: { script: "flows/analyticsFlow.js", ns: "AkountantAnalyticsFlow" },
    revenue_loss_analytics: { script: "flows/analyticsFlow.js", ns: "AkountantAnalyticsFlow" },
    collections_receivables_dashboard: { script: "flows/analyticsFlow.js", ns: "AkountantAnalyticsFlow" },
    cash_flow_projections: { script: "flows/analyticsFlow.js", ns: "AkountantAnalyticsFlow" },
    liquidity_scenario_planner: { script: "flows/analyticsFlow.js", ns: "AkountantAnalyticsFlow" },
    scenario_action_plan_tasks: { script: "flows/analyticsFlow.js", ns: "AkountantAnalyticsFlow" },
    ai_business_plan_questionnaire: { script: "flows/analyticsFlow.js", ns: "AkountantAnalyticsFlow" },
    business_plan_editor_preview: { script: "flows/analyticsFlow.js", ns: "AkountantAnalyticsFlow" },

    // Phase 3: Personnel & Security
    staff_management_directory_dashboard: { script: "flows/personnelFlow.js", ns: "AkountantPersonnelFlow" },
    quick_add_staff_modal: { script: "flows/personnelFlow.js", ns: "AkountantPersonnelFlow" },
    staff_invitation_sent_confirmation: { script: "flows/personnelFlow.js", ns: "AkountantPersonnelFlow" },
    staff_approvals_dashboard: { script: "flows/personnelFlow.js", ns: "AkountantPersonnelFlow" },
    pending_staff_approvals: { script: "flows/personnelFlow.js", ns: "AkountantPersonnelFlow" },
    staff_profile_activity_history: { script: "flows/personnelFlow.js", ns: "AkountantPersonnelFlow" },
    staff_access_controls: { script: "flows/personnelFlow.js", ns: "AkountantPersonnelFlow" },
    staff_deactivation_handover: { script: "flows/personnelFlow.js", ns: "AkountantPersonnelFlow" },
    role_template_configuration_dashboard: { script: "flows/personnelFlow.js", ns: "AkountantPersonnelFlow" },
    create_new_custom_role_template: { script: "flows/personnelFlow.js", ns: "AkountantPersonnelFlow" },
    security_license_manager: { script: "flows/personnelFlow.js", ns: "AkountantPersonnelFlow" },
    secure_document_portal: { script: "flows/personnelFlow.js", ns: "AkountantPersonnelFlow" },
    backup_data_recovery: { script: "flows/personnelFlow.js", ns: "AkountantPersonnelFlow" },

    // Phase 3: Search, Shell & Tutorials
    global_command_search_desktop: { script: "flows/utilityFlow.js", ns: "AkountantUtilityFlow" },
    desktop_global_search_overlay: { script: "flows/utilityFlow.js", ns: "AkountantUtilityFlow" },
    desktop_system_navigation_bar: { script: "flows/utilityFlow.js", ns: "AkountantUtilityFlow" },
    tablet_navigation_drawer: { script: "flows/utilityFlow.js", ns: "AkountantUtilityFlow" },
    video_tutorial_help_library: { script: "flows/utilityFlow.js", ns: "AkountantUtilityFlow" },
    tutorial_adding_products: { script: "flows/utilityFlow.js", ns: "AkountantUtilityFlow" },
    tutorial_start_new_invoice: { script: "flows/utilityFlow.js", ns: "AkountantUtilityFlow" },
    tutorial_share_complete: { script: "flows/utilityFlow.js", ns: "AkountantUtilityFlow" },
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
