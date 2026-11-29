(() => {
  const F = window.AkountantFlow;

  function monitorStockAndExpiry(screenFolder) {
    if (screenFolder === "stock_inventory_dashboard") {
      F.bindRouteMap(screenFolder, {
        "Add New Product": "scan_add_stock_camera",
        Adjust: "inventory_clerk_expiry_view",
        Export: () => F.showFlowNotice("Exported Stock Inventory CSV", "success"),
      });
      return;
    }

    if (screenFolder === "expiry_batch_tracker") {
      F.bindRouteMap(screenFolder, {
        "Add New Batch": "scan_add_stock_camera",
        "Upcoming Expiries": "inventory_clerk_expiry_view",
        "Batch History": () => F.showFlowNotice("Showing batch audit history", "info"),
        Discount: () => F.showFlowNotice("Applied clearance discount to batch", "success"),
        Scrap: "damaged_goods_returns_report",
        "Mark Scrapped": "damaged_goods_returns_report",
      });
      return;
    }

    if (screenFolder === "inventory_clerk_expiry_view") {
      F.bindRouteMap(screenFolder, {
        "Report Damage": "damaged_goods_returns_report",
        "Process Disposal": "damaged_goods_returns_report",
        "Refresh Status": () => F.showFlowNotice("Expiry batches refreshed", "success"),
      });
      return;
    }

    if (screenFolder === "stock_alerts_reorder_settings") {
      F.bindRouteMap(screenFolder, {
        "Add to Cart": "new_purchase_order",
        "Manage All Expiries": "expiry_batch_tracker",
        "View Item": "stock_inventory_dashboard",
        "Learn More": "video_tutorial_help_library",
        edit: () => F.showFlowNotice("Reorder threshold updated", "success"),
        Dismiss: () => F.showFlowNotice("Alert dismissed", "info"),
      });
    }
  }

  function scanAndAddStock(screenFolder) {
    if (screenFolder === "inventory_clerk_portal") {
      F.bindRouteMap(screenFolder, {
        "Scan to Add Stock": "scan_add_stock_camera",
        "Record Wastage": "damaged_goods_returns_report",
        edit_square: "inventory_clerk_expiry_view",
        Dashboard: "business_health_dashboard",
        "Stock List": "stock_inventory_dashboard",
        Profile: "staff_profile_activity_history",
      });
      return;
    }

    if (screenFolder === "scan_add_stock_camera") {
      F.bindRouteMap(screenFolder, {
        "Confirm & Add to Inventory": () =>
          F.navigateTo("stock_added_confirmation", {
            lastNotice: "Scanned batch added to inventory",
          }),
        Home: "inventory_clerk_portal",
        Stock: "stock_inventory_dashboard",
        Account: "staff_profile_activity_history",
      });
      return;
    }

    if (screenFolder === "stock_added_confirmation") {
      F.bindRouteMap(screenFolder, {
        "Scan Next Item": "scan_add_stock_camera",
        "View Batch Details": "expiry_batch_tracker",
      });
    }
  }

  function createAndSendPurchaseOrder(screenFolder) {
    if (screenFolder === "purchase_order_management") {
      F.bindRouteMap(screenFolder, {
        "Create New Purchase Order": "new_purchase_order",
        "Export List": () => F.showFlowNotice("Purchase order list exported", "success"),
        more_horiz: "po_preview_dispatch",
      });
      return;
    }

    if (screenFolder === "new_purchase_order") {
      const tbody = document.querySelector("table tbody");
      F.bindAction("Add Row", () => {
        if (!tbody) return;
        const first = tbody.querySelector("tr");
        if (first) {
          tbody.appendChild(first.cloneNode(true));
          F.showFlowNotice("PO item row added", "info");
        }
      });

      F.bindRouteMap(screenFolder, {
        arrow_back: "purchase_order_management",
        "Add New Vendor": () => F.showFlowNotice("Vendor quick-create ready", "info"),
        "Save as Draft": () =>
          F.navigateTo("purchase_order_management", {
            lastNotice: "Purchase Order saved as draft",
          }),
        "Confirm & Send PO": () =>
          F.navigateTo("po_preview_dispatch", {
            activePo: F.readFormValues(),
            lastNotice: "Purchase Order ready for dispatch",
          }),
      });
      return;
    }

    if (screenFolder === "po_preview_dispatch") {
      F.bindRouteMap(screenFolder, {
        "Send to Vendor": () =>
          F.navigateTo("pending_goods_receipt_list", {
            lastNotice: "PO dispatched to vendor & queued for GRN",
          }),
      });
    }
  }

  function recordGoodsReceipt(screenFolder) {
    if (screenFolder === "pending_goods_receipt_list") {
      F.bindRouteMap(screenFolder, {
        "Record Receipt": "goods_receipt_entry_form",
        "New Manual Entry": "goods_receipt_entry_form",
        "Receipt History": "grn_confirmation_summary",
        "Help Center": "video_tutorial_help_library",
      });
      return;
    }

    if (screenFolder === "goods_receipt_entry_form") {
      F.bindRouteMap(screenFolder, {
        Purchases: "purchase_order_management",
        "Purchase Orders": "purchase_order_management",
        "Save Draft": () => F.showFlowNotice("GRN draft saved", "info"),
        "Update Stock": () =>
          F.navigateTo("grn_confirmation_summary", {
            lastNotice: "Goods receipt recorded & stock updated",
          }),
        Damaged: () =>
          F.navigateTo("damaged_goods_returns_report", {
            lastNotice: "Item flagged for damaged returns",
          }),
      });
      return;
    }

    if (screenFolder === "grn_confirmation_summary") {
      F.bindRouteMap(screenFolder, {
        "Back to Purchase Orders": "purchase_order_management",
        Done: "stock_inventory_dashboard",
        "Download PDF Copy": () => F.showFlowNotice("GRN receipt PDF downloaded", "success"),
        "User Guide": "video_tutorial_help_library",
      });
      return;
    }

    if (screenFolder === "damaged_goods_returns_report") {
      F.bindRouteMap(screenFolder, {
        "Generate Debit Note": "debit_note_generation_form",
        "View Debit Note": "debit_note_preview_dispatch",
        "Log New Damage": () => F.showFlowNotice("Damage entry logged", "success"),
        "Export CSV": () => F.showFlowNotice("Damaged goods CSV exported", "success"),
        "Tax Settings": "compliance_dashboard_tracker",
      });
    }
  }

  function calibratePrinter() {
    F.bindRouteMap("printer_setup_calibration", {
      "Print Test Label": () => F.showFlowNotice("Sent test label to thermal printer", "success"),
      "Apply Calibration": () =>
        F.navigateTo("inventory_clerk_portal", {
          lastNotice: "Printer calibration applied",
        }),
      Connect: () => F.showFlowNotice("Printer connected", "success"),
      Disconnect: () => F.showFlowNotice("Printer disconnected", "info"),
      Dashboard: "business_health_dashboard",
      "Stock List": "stock_inventory_dashboard",
      Settings: "auto_statement_configuration",
    });
  }

  function init(screenFolder) {
    const state = F.getFlowState();
    if (state.lastNotice) {
      F.showFlowNotice(state.lastNotice, "success");
      F.setFlowState({ lastNotice: null });
    }

    if (
      screenFolder === "stock_inventory_dashboard" ||
      screenFolder === "expiry_batch_tracker" ||
      screenFolder === "inventory_clerk_expiry_view" ||
      screenFolder === "stock_alerts_reorder_settings"
    ) {
      monitorStockAndExpiry(screenFolder);
    } else if (
      screenFolder === "inventory_clerk_portal" ||
      screenFolder === "scan_add_stock_camera" ||
      screenFolder === "stock_added_confirmation"
    ) {
      scanAndAddStock(screenFolder);
    } else if (
      screenFolder === "purchase_order_management" ||
      screenFolder === "new_purchase_order" ||
      screenFolder === "po_preview_dispatch"
    ) {
      createAndSendPurchaseOrder(screenFolder);
    } else if (
      screenFolder === "pending_goods_receipt_list" ||
      screenFolder === "goods_receipt_entry_form" ||
      screenFolder === "grn_confirmation_summary" ||
      screenFolder === "damaged_goods_returns_report"
    ) {
      recordGoodsReceipt(screenFolder);
    } else if (screenFolder === "printer_setup_calibration") {
      calibratePrinter();
    }
  }

  window.AkountantInventoryFlow = {
    monitorStockAndExpiry,
    scanAndAddStock,
    createAndSendPurchaseOrder,
    recordGoodsReceipt,
    calibratePrinter,
    init,
  };
})();
