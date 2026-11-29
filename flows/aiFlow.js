(() => {
  const F = window.AkountantFlow;

  function processAutomatedUploads(screenFolder) {
    if (screenFolder === "ai_upload_automation_center") {
      F.bindRouteMap(screenFolder, {
        "Browse Files": () =>
          F.navigateTo("ai_bank_statement_parser", {
            lastNotice: "Document queued for AI parsing",
          }),
        "Bulk Approve": () =>
          F.navigateTo("document_automation_vault", {
            lastNotice: "Batch entries approved into vault",
          }),
      });
      return;
    }

    if (screenFolder === "ai_bank_statement_parser") {
      F.bindRouteMap(screenFolder, {
        "Select File": () => F.showFlowNotice("Bank statement uploaded for parsing", "info"),
        "Browse Cloud": "document_automation_vault",
        "Confirm All": () =>
          F.showFlowNotice("All parsed bank transactions reconciled", "success"),
        Confirm: (el) => {
          const row = el.closest("tr");
          if (row) row.style.opacity = "0.6";
          F.showFlowNotice("Transaction confirmed", "success");
        },
        "Generate GST Report": "compliance_dashboard_tracker",
      });
      return;
    }

    if (screenFolder === "quick_kyc_scan_auto_fill") {
      F.bindRouteMap(screenFolder, {
        Onboarding: "business_industry_selection",
        "Confirm & Continue": () =>
          F.navigateTo("business_industry_selection", {
            lastNotice: "KYC details verified & pre-filled",
          }),
        "Link to Udyam / GSTIN": "desktop_gstin_error_correction_center",
      });
      return;
    }

    if (screenFolder === "document_automation_vault") {
      F.bindRouteMap(screenFolder, {
        "Generate AI Business Plan": "ai_business_plan_questionnaire",
        "Start Generator": "ai_business_plan_questionnaire",
        "Refresh All Data": () => F.showFlowNotice("Vault records synced", "success"),
        visibility: "statement_preview_share",
      });
    }
  }

  function reviewExpenseLeakage(screenFolder) {
    if (screenFolder === "ai_expense_control_dashboard") {
      F.bindRouteMap(screenFolder, {
        "View All Anomalies": "ai_expense_control",
        "Analyze Impact": "ai_expense_control",
        "Apply Change": () => F.showFlowNotice("AI cost-saving rule applied", "success"),
        "View All Transactions": "business_mis_summary",
      });
      return;
    }

    if (screenFolder === "ai_expense_control") {
      F.bindRouteMap(screenFolder, {
        "Review Vendor": "customer_ledger_adjustments",
        "Yes, apply restriction": () =>
          F.navigateTo("ai_expense_control_dashboard", {
            lastNotice: "Expense cap restriction enabled",
          }),
        "Tell me more about the leakage": "revenue_loss_analytics",
        Dismiss: () => F.showFlowNotice("Alert dismissed", "info"),
        "Remind me tomorrow": () => F.showFlowNotice("Reminder snoozed for 24h", "info"),
      });
    }
  }

  function saveAutomationRules(screenFolder) {
    if (screenFolder === "auto_statement_configuration") {
      F.bindRouteMap(screenFolder, {
        "Save Configuration": () =>
          F.showFlowNotice("Auto-statement schedule saved", "success"),
        "View Statement": "statement_preview_share",
        "Send Test Statement": () =>
          F.showFlowNotice("Test statement dispatched", "success"),
        "+ Add Group": () => F.showFlowNotice("Added recipient group", "info"),
      });
      return;
    }

    if (screenFolder === "automated_reminder_settings") {
      F.bindRouteMap(screenFolder, {
        "Save Changes": () =>
          F.navigateTo("collections_receivables_dashboard", {
            lastNotice: "Payment reminder cadence saved",
          }),
        Discard: "collections_receivables_dashboard",
        Preview: "invoice_payment_sharing",
        "Add Stage": () => F.showFlowNotice("Added reminder stage", "info"),
      });
      return;
    }

    if (screenFolder === "voice_to_entry_assistant") {
      F.bindRouteMap(screenFolder, {
        Home: "business_health_dashboard",
        "Confirm Entry": () =>
          F.navigateTo("dynamic_invoice_workbench_desktop", {
            lastNotice: "Voice entry imported into workbench",
          }),
        "Edit Details": "dynamic_invoice_workbench_desktop",
        "View All": "billing_staff_invoice_view",
      });
      return;
    }

    if (screenFolder === "ai_loan_assistant_dashboard") {
      F.bindRouteMap(screenFolder, {
        "Apply Now": "one_click_loan_submission",
        "Check Eligibility": () =>
          F.showFlowNotice("Pre-qualified up to ₹25.0L based on GST filings", "success"),
        "Request Callback": () =>
          F.showFlowNotice("Loan advisor callback scheduled", "success"),
        "Talk to AI Assistant": "ai_business_plan_questionnaire",
      });
    }
  }

  function init(screenFolder) {
    const state = F.getFlowState();
    if (state.lastNotice) {
      F.showFlowNotice(state.lastNotice, "success");
      F.setFlowState({ lastNotice: null });
    }

    if (
      screenFolder === "ai_upload_automation_center" ||
      screenFolder === "ai_bank_statement_parser" ||
      screenFolder === "quick_kyc_scan_auto_fill" ||
      screenFolder === "document_automation_vault"
    ) {
      processAutomatedUploads(screenFolder);
    } else if (
      screenFolder === "ai_expense_control_dashboard" ||
      screenFolder === "ai_expense_control"
    ) {
      reviewExpenseLeakage(screenFolder);
    } else {
      saveAutomationRules(screenFolder);
    }
  }

  window.AkountantAiFlow = {
    processAutomatedUploads,
    reviewExpenseLeakage,
    saveAutomationRules,
    init,
  };
})();
