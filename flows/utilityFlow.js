(() => {
  const F = window.AkountantFlow;

  function runGlobalSearch(screenFolder) {
    if (screenFolder === "global_command_search_desktop") {
      F.bindRouteMap(screenFolder, {
        "Create New Invoice": "dynamic_invoice_workbench_desktop",
        "Add Party": "customer_ledger_adjustments",
        "Acme Corp": "customer_ledger_adjustments",
        "Global Solutions": "purchase_order_management",
      });
      return;
    }

    if (screenFolder === "desktop_global_search_overlay") {
      F.bindRouteMap(screenFolder, {
        "INV-101": "billing_staff_invoice_view",
        "Acme Corp Subscription": "dynamic_invoice_workbench_desktop",
        "Create New Invoice": "dynamic_invoice_workbench_desktop",
        "Add New Customer": "customer_ledger_adjustments",
        "Acme Corp": "customer_ledger_adjustments",
      });
    }
  }

  function launchTutorialStep(screenFolder) {
    if (screenFolder === "video_tutorial_help_library") {
      F.bindRouteMap(screenFolder, {
        "GST Returns": "compliance_dashboard_tracker",
        "Bulk Import": "ai_upload_automation_center",
        "Staff Roles": "role_template_configuration_dashboard",
        play_circle: "tutorial_start_new_invoice",
        play_arrow: "tutorial_adding_products",
        "View All": "tutorial_start_new_invoice",
      });
      return;
    }

    if (screenFolder === "tutorial_adding_products") {
      F.bindRouteMap(screenFolder, {
        "Got it!": "tutorial_start_new_invoice",
        "Skip Tutorial": "stock_inventory_dashboard",
        "Save Draft": "dynamic_invoice_workbench_desktop",
        "Send Invoice": "tutorial_share_complete",
      });
      return;
    }

    if (screenFolder === "tutorial_start_new_invoice") {
      F.bindRouteMap(screenFolder, {
        Next: "tutorial_adding_products",
        "New Invoice": "dynamic_invoice_workbench_desktop",
        "Skip Tutorial": "billing_staff_dashboard",
      });
      return;
    }

    if (screenFolder === "tutorial_share_complete") {
      F.bindRouteMap(screenFolder, {
        "Share on WhatsApp": "invoice_payment_sharing",
        "Finish Tutorial": () =>
          F.navigateTo("business_health_dashboard", {
            lastNotice: "Interactive tutorial completed",
          }),
        Onboarding: "business_industry_selection",
      });
    }
  }

  function previewShellChrome(screenFolder) {
    if (screenFolder === "desktop_system_navigation_bar") {
      F.bindRouteMap(screenFolder, {
        "New Invoice": "dynamic_invoice_workbench_desktop",
      });
      return;
    }

    if (screenFolder === "tablet_navigation_drawer") {
      F.bindRouteMap(screenFolder, {
        "New Invoice": "dynamic_invoice_workbench_desktop",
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
      screenFolder === "global_command_search_desktop" ||
      screenFolder === "desktop_global_search_overlay"
    ) {
      runGlobalSearch(screenFolder);
    } else if (
      screenFolder === "video_tutorial_help_library" ||
      screenFolder === "tutorial_adding_products" ||
      screenFolder === "tutorial_start_new_invoice" ||
      screenFolder === "tutorial_share_complete"
    ) {
      launchTutorialStep(screenFolder);
    } else {
      previewShellChrome(screenFolder);
    }
  }

  window.AkountantUtilityFlow = {
    runGlobalSearch,
    launchTutorialStep,
    previewShellChrome,
    init,
  };
})();
