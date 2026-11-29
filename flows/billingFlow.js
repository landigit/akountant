(() => {
  const F = window.AkountantFlow;

  function parseCurrency(text) {
    const n = parseFloat(String(text || "").replace(/[^0-9.-]/g, ""));
    return Number.isFinite(n) ? n : 0;
  }

  function formatInr(amount) {
    return "₹ " + Number(amount || 0).toLocaleString("en-IN", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });
  }

  function openInvoiceWorkbench(screenFolder) {
    if (screenFolder === "billing_staff_dashboard") {
      F.bindRouteMap(screenFolder, {
        "New Invoice": () =>
          F.navigateTo("dynamic_invoice_workbench_desktop", {
            activeInvoice: { id: "INV-NEW", status: "draft" },
          }),
        "View All Invoices": "billing_staff_invoice_view",
        "Enable Assistant": "voice_to_entry_assistant",
        "Help Center": "video_tutorial_help_library",
        edit: "dynamic_invoice_workbench_desktop",
        share: "invoice_payment_sharing",
        send: "invoice_payment_sharing",
        print: () => window.print(),
        notifications_active: "automated_reminder_settings",
      });
      return;
    }

    if (screenFolder === "billing_staff_invoice_view") {
      F.bindRouteMap(screenFolder, {
        "Create Invoice": "dynamic_invoice_workbench_desktop",
        "Record Payment": "partial_payment_tracker",
        share: "invoice_payment_sharing",
        sms: "invoice_payment_sharing",
      });
    }
  }

  function manageInvoiceLineItems() {
    const tbody = document.querySelector("table tbody");
    const addRowBtn = Array.from(document.querySelectorAll("button")).find((b) =>
      b.textContent.includes("Add Row")
    );

    function recalculate() {
      if (!tbody) return;
      let subtotal = 0;
      const rows = Array.from(tbody.querySelectorAll("tr"));
      rows.forEach((tr) => {
        const inputs = tr.querySelectorAll("input");
        if (inputs.length >= 4) {
          const qty = parseCurrency(inputs[2].value);
          const rate = parseCurrency(inputs[3].value);
          const total = qty * rate;
          subtotal += total;
          const totalCell = tr.querySelectorAll("td")[4];
          if (totalCell) {
            totalCell.textContent = "₹ " + total.toLocaleString("en-IN");
          }
        }
      });

      const gstSelect = document.querySelector("select");
      const gstText = gstSelect ? gstSelect.value : "";
      const isExempt = /exempt/i.test(gstText);
      const tax = isExempt ? 0 : subtotal * 0.18;
      const grand = subtotal + tax;

      document.querySelectorAll("div").forEach((box) => {
        const spans = box.querySelectorAll(":scope > span");
        if (spans.length === 2) {
          const label = spans[0].textContent.trim();
          if (label === "Sub-Total") spans[1].textContent = formatInr(subtotal);
          if (label.startsWith("CGST") || label.startsWith("SGST")) {
            spans[1].textContent = formatInr(tax / 2);
          }
          if (label === "Grand Total") spans[1].textContent = formatInr(grand);
        }
      });

      document.querySelectorAll("footer span").forEach((s) => {
        if (s.textContent.startsWith("Total Items:")) {
          s.textContent = `Total Items: ${rows.length}`;
        }
      });
    }

    if (tbody) {
      tbody.addEventListener("input", recalculate);
      tbody.addEventListener("click", (ev) => {
        const del = ev.target.closest("td");
        if (del && del.textContent.trim() === "delete") {
          const tr = del.closest("tr");
          if (tr && tbody.querySelectorAll("tr").length > 1) {
            tr.remove();
            recalculate();
          }
        }
      });
    }

    const gstSelect = document.querySelector("select");
    if (gstSelect) gstSelect.addEventListener("change", recalculate);

    if (addRowBtn && tbody) {
      addRowBtn.addEventListener("click", () => {
        const first = tbody.querySelector("tr");
        if (!first) return;
        const clone = first.cloneNode(true);
        const inputs = clone.querySelectorAll("input");
        if (inputs[0]) inputs[0].value = "New Service Item";
        if (inputs[1]) inputs[1].value = "998314";
        if (inputs[2]) inputs[2].value = "1";
        if (inputs[3]) inputs[3].value = "₹ 2,500";
        tbody.appendChild(clone);
        recalculate();
        F.showFlowNotice("Line item added", "info");
      });
    }

    F.bindRouteMap("dynamic_invoice_workbench_desktop", {
      "Single Currency": () => F.showFlowNotice("Currency locked to INR (₹)", "info"),
      "Multi-currency": () => F.showFlowNotice("Multi-currency conversion enabled", "info"),
      download: () => {
        const values = F.readFormValues();
        F.navigateTo("invoice_payment_sharing", {
          activeInvoice: { ...values, updatedAt: new Date().toISOString() },
          lastNotice: "Invoice finalized & ready to share",
        });
      },
      print: () => window.print(),
    });

    const helpSpan = Array.from(document.querySelectorAll("footer span")).find((s) =>
      s.textContent.includes("Help & Documentation")
    );
    if (helpSpan) {
      helpSpan.addEventListener("click", () => {
        F.navigateTo("tutorial_start_new_invoice");
      });
    }
  }

  function customizeInvoiceTemplate(screenFolder) {
    if (screenFolder === "invoice_template_gallery") {
      F.bindRouteMap(screenFolder, {
        "Use This": () =>
          F.navigateTo("dynamic_invoice_workbench_desktop", {
            lastNotice: "Invoice template applied",
          }),
        Customize: "invoice_template_customizer",
        "Upgrade Now": "business_plan_editor_preview",
        "Reset Filters": () => F.showFlowNotice("Template filters reset", "info"),
      });
      return;
    }

    if (screenFolder === "invoice_template_customizer") {
      F.bindRouteMap(screenFolder, {
        print: () => window.print(),
        download: () =>
          F.navigateTo("dynamic_invoice_workbench_desktop", {
            lastNotice: "Customized template saved",
          }),
        add: () => F.navigateTo("brand_identity_signature_center"),
      });
      return;
    }

    if (screenFolder === "brand_identity_signature_center") {
      F.bindRouteMap(screenFolder, {
        "Save Brand Profile": () =>
          F.navigateTo("invoice_template_customizer", {
            lastNotice: "Brand & signature profile saved",
          }),
        "Discard Changes": "invoice_template_gallery",
        print: () => window.print(),
      });
      return;
    }

    if (screenFolder === "label_template_gallery") {
      F.bindRouteMap(screenFolder, {
        "Use This Template": "custom_label_designer",
        "Create Custom Design": "custom_label_designer",
      });
      return;
    }

    if (screenFolder === "custom_label_designer") {
      F.bindRouteMap(screenFolder, {
        "Save Template": () =>
          F.showFlowNotice("Custom label template saved", "success"),
        "Print Current": () => window.print(),
        "Reset All": () => F.showFlowNotice("Label canvas reset", "info"),
      });
    }
  }

  function dispatchInvoice() {
    F.bindRouteMap("invoice_payment_sharing", {
      Invoices: "billing_staff_invoice_view",
      "Download PDF": () =>
        F.showFlowNotice("Downloading GST Invoice PDF...", "success"),
      "Copy Payment Link": () =>
        F.showFlowNotice("Payment link copied to clipboard", "success"),
      "Send via WhatsApp": () =>
        F.navigateTo("customer_payment_portal", {
          lastNotice: "Dispatched invoice via WhatsApp",
        }),
      "Send via SMS": () =>
        F.navigateTo("customer_payment_portal", {
          lastNotice: "Dispatched invoice via SMS",
        }),
      "Send Email": () =>
        F.navigateTo("customer_payment_portal", {
          lastNotice: "Dispatched invoice via Email",
        }),
      "Share PDF": "customer_payment_portal",
    });
  }

  function issueAdjustmentNote(screenFolder) {
    if (screenFolder === "credit_note_generation_form") {
      F.bindRouteMap(screenFolder, {
        "Save & Generate": () =>
          F.navigateTo("credit_note_sharing_settlement", {
            lastNotice: "Credit Note generated",
          }),
        "Preview Note": "credit_note_sharing_settlement",
        Cancel: "customer_ledger_adjustments",
        "Credit Notes": "credit_note_sharing_settlement",
        Sales: "billing_staff_dashboard",
      });
      return;
    }

    if (screenFolder === "credit_note_sharing_settlement") {
      F.bindRouteMap(screenFolder, {
        "Edit Note": "credit_note_generation_form",
        "Sync to GST Portal": () =>
          F.navigateTo("compliance_dashboard_tracker", {
            lastNotice: "Credit Note queued for GST sync",
          }),
        "Confirm Settlement": () =>
          F.navigateTo("collections_receivables_dashboard", {
            lastNotice: "Credit Note settlement confirmed",
          }),
        "Share on WhatsApp": () =>
          F.showFlowNotice("Credit Note shared on WhatsApp", "success"),
        "Send via Email": () =>
          F.showFlowNotice("Credit Note emailed to party", "success"),
        "Download PDF": () =>
          F.showFlowNotice("Credit Note PDF downloaded", "success"),
        Sales: "billing_staff_dashboard",
      });
      return;
    }

    if (screenFolder === "debit_note_generation_form") {
      F.bindRouteMap(screenFolder, {
        "Submit Debit Note": () =>
          F.navigateTo("debit_note_preview_dispatch", {
            lastNotice: "Debit Note submitted",
          }),
        "Finalize & Generate PDF": () =>
          F.navigateTo("debit_note_preview_dispatch", {
            lastNotice: "Debit Note PDF generated",
          }),
        "View Damaged Goods Report": "damaged_goods_returns_report",
        "Discard Changes": "customer_ledger_adjustments",
        Returns: "damaged_goods_returns_report",
        Home: "business_health_dashboard",
      });
      return;
    }

    if (screenFolder === "debit_note_preview_dispatch") {
      F.bindRouteMap(screenFolder, {
        "Edit Note": "debit_note_generation_form",
        "View Ledger": "customer_ledger_adjustments",
        "Dispatch Note": () =>
          F.navigateTo("collections_receivables_dashboard", {
            lastNotice: "Debit Note dispatched",
          }),
        "Sync with GST Portal": () =>
          F.navigateTo("compliance_dashboard_tracker", {
            lastNotice: "Debit Note synced to GST Portal",
          }),
        Print: () => window.print(),
        Purchases: "purchase_order_management",
      });
    }
  }

  function generatePartyStatement(screenFolder) {
    if (screenFolder === "customer_ledger_adjustments") {
      F.bindRouteMap(screenFolder, {
        "Export Statement": "export_statement_configuration",
        "Add Adjustment": "credit_note_generation_form",
        Customers: "collections_receivables_dashboard",
      });
      return;
    }

    if (screenFolder === "export_statement_configuration") {
      F.bindRouteMap(screenFolder, {
        Preview: "statement_preview_share",
        "Generate PDF": () =>
          F.navigateTo("statement_preview_share", {
            lastNotice: "Statement PDF generated",
          }),
        close: "customer_ledger_adjustments",
      });
      return;
    }

    if (screenFolder === "statement_preview_share") {
      F.bindRouteMap(screenFolder, {
        "Statement Settings": "export_statement_configuration",
        "Branding Profile": "brand_identity_signature_center",
        "Print Directly": () => window.print(),
        "Download PDF": () =>
          F.showFlowNotice("Party statement PDF downloaded", "success"),
        send: () => F.showFlowNotice("Statement sent to customer", "success"),
      });
    }
  }

  function generateEWayBill() {
    F.bindRouteMap("e_way_bill_e_invoicing", {
      "Select Invoice": "dynamic_invoice_workbench_desktop",
      "Manual Entry": () =>
        F.showFlowNotice("Opened manual E-Way Bill entry", "info"),
      "Scan Existing Bill": () =>
        F.navigateTo("ai_upload_automation_center"),
      Export: () => F.showFlowNotice("Exported E-Way Bill JSON/CSV", "success"),
      print: () => window.print(),
    });
  }

  function init(screenFolder) {
    const state = F.getFlowState();
    if (state.lastNotice) {
      F.showFlowNotice(state.lastNotice, "success");
      F.setFlowState({ lastNotice: null });
    }

    if (
      screenFolder === "billing_staff_dashboard" ||
      screenFolder === "billing_staff_invoice_view"
    ) {
      openInvoiceWorkbench(screenFolder);
    } else if (screenFolder === "dynamic_invoice_workbench_desktop") {
      manageInvoiceLineItems();
    } else if (
      screenFolder === "invoice_template_gallery" ||
      screenFolder === "invoice_template_customizer" ||
      screenFolder === "brand_identity_signature_center" ||
      screenFolder === "label_template_gallery" ||
      screenFolder === "custom_label_designer"
    ) {
      customizeInvoiceTemplate(screenFolder);
    } else if (screenFolder === "invoice_payment_sharing") {
      dispatchInvoice();
    } else if (
      screenFolder === "credit_note_generation_form" ||
      screenFolder === "credit_note_sharing_settlement" ||
      screenFolder === "debit_note_generation_form" ||
      screenFolder === "debit_note_preview_dispatch"
    ) {
      issueAdjustmentNote(screenFolder);
    } else if (
      screenFolder === "customer_ledger_adjustments" ||
      screenFolder === "export_statement_configuration" ||
      screenFolder === "statement_preview_share"
    ) {
      generatePartyStatement(screenFolder);
    } else if (screenFolder === "e_way_bill_e_invoicing") {
      generateEWayBill();
    }
  }

  window.AkountantBillingFlow = {
    openInvoiceWorkbench,
    manageInvoiceLineItems,
    customizeInvoiceTemplate,
    dispatchInvoice,
    issueAdjustmentNote,
    generatePartyStatement,
    generateEWayBill,
    init,
  };
})();
