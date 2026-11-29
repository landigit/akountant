(() => {
  const F = window.AkountantFlow;

  function processCustomerPayment(screenFolder) {
    if (screenFolder === "customer_payment_portal") {
      F.bindRouteMap(screenFolder, {
        "Pay via UPI App": () =>
          F.navigateTo("payment_successful_confirmation", {
            lastNotice: "UPI payment verified",
          }),
        "Download Invoice PDF": () =>
          F.showFlowNotice("Invoice PDF downloaded", "success"),
      });
      return;
    }

    if (screenFolder === "payment_successful_confirmation") {
      F.bindRouteMap(screenFolder, {
        "Return to Merchant": () =>
          F.navigateTo("collections_receivables_dashboard", {
            lastNotice: "Payment recorded in receivables",
          }),
        "Download Receipt PDF": () =>
          F.showFlowNotice("Payment receipt PDF downloaded", "success"),
      });
    }
  }

  function recordPartialOrAdvancePayment(screenFolder) {
    if (screenFolder === "advance_payment_management") {
      F.bindRouteMap(screenFolder, {
        "Save Advance": () =>
          F.showFlowNotice("Advance payment recorded", "success"),
        "Generate Receipt": () =>
          F.showFlowNotice("Advance receipt PDF generated", "success"),
        "Link Invoice": "dynamic_invoice_workbench_desktop",
        "View All": "collections_receivables_dashboard",
      });
      return;
    }

    if (screenFolder === "partial_payment_tracker") {
      F.bindRouteMap(screenFolder, {
        "Record Payment & Update Balance": () =>
          F.navigateTo("collections_receivables_dashboard", {
            lastNotice: "Partial payment recorded & balance updated",
          }),
        "Remind Customer": "automated_reminder_settings",
        "Download PDF": () =>
          F.showFlowNotice("Partial payment statement downloaded", "success"),
        Invoices: "billing_staff_invoice_view",
        Home: "business_health_dashboard",
      });
    }
  }

  function configureBankAndUpi() {
    if (window.AkountantAuthFlow) {
      window.AkountantAuthFlow.completeBusinessSetup("bank_upi_payment_setup");
    }
  }

  function submitLoanApplication() {
    F.bindRouteMap("one_click_loan_submission", {
      "Submit Application via API": () =>
        F.navigateTo("ai_loan_assistant_dashboard", {
          lastNotice: "Loan application submitted via API",
        }),
      "Save as Draft": () =>
        F.navigateTo("ai_loan_assistant_dashboard", {
          lastNotice: "Loan application saved as draft",
        }),
      "Loans Dashboard": "ai_loan_assistant_dashboard",
    });
  }

  function init(screenFolder) {
    const state = F.getFlowState();
    if (state.lastNotice) {
      F.showFlowNotice(state.lastNotice, "success");
      F.setFlowState({ lastNotice: null });
    }

    if (
      screenFolder === "customer_payment_portal" ||
      screenFolder === "payment_successful_confirmation"
    ) {
      processCustomerPayment(screenFolder);
    } else if (
      screenFolder === "advance_payment_management" ||
      screenFolder === "partial_payment_tracker"
    ) {
      recordPartialOrAdvancePayment(screenFolder);
    } else if (screenFolder === "one_click_loan_submission") {
      submitLoanApplication();
    }
  }

  window.AkountantPaymentsFlow = {
    processCustomerPayment,
    recordPartialOrAdvancePayment,
    configureBankAndUpi,
    submitLoanApplication,
    init,
  };
})();
