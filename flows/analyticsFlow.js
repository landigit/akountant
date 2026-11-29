(() => {
  const F = window.AkountantFlow;

  function switchAnalyticsReport(screenFolder) {
    if (screenFolder === "business_health_dashboard") {
      F.bindRouteMap(screenFolder, {
        "Export MIS": "business_mis_summary",
        "Add New Branch": "multi_branch_analytics",
      });
      return;
    }

    if (screenFolder === "business_mis_summary") {
      F.bindRouteMap(screenFolder, {
        "Export Full MIS Report (PDF)": () =>
          F.showFlowNotice("Exporting MIS Summary PDF...", "success"),
        "Share Report": "statement_preview_share",
      });
      return;
    }

    if (screenFolder === "multi_branch_analytics") {
      F.bindRouteMap(screenFolder, {
        "Add New Branch": () => F.showFlowNotice("Branch configuration modal ready", "info"),
      });
      return;
    }

    if (screenFolder === "revenue_loss_analytics") {
      F.bindRouteMap(screenFolder, {
        "Nudge Vendors": "automated_reminder_settings",
        "Record Damage": "damaged_goods_returns_report",
        "Upload Receipts": "ai_upload_automation_center",
        "Export Report": () => F.showFlowNotice("Revenue loss report exported", "success"),
        Recalculate: () => F.showFlowNotice("Leakage metrics recalculated", "success"),
      });
      return;
    }

    if (screenFolder === "collections_receivables_dashboard") {
      F.bindRouteMap(screenFolder, {
        "Record Payment": "partial_payment_tracker",
        Proof: "advance_payment_management",
        Export: () => F.showFlowNotice("Receivables aging exported", "success"),
      });
    }
  }

  function runCashFlowScenario(screenFolder) {
    if (screenFolder === "cash_flow_projections") {
      F.bindRouteMap(screenFolder, {
        "View Scenarios": "liquidity_scenario_planner",
      });
      return;
    }

    if (screenFolder === "liquidity_scenario_planner") {
      F.bindRouteMap(screenFolder, {
        "Commit Scenario": () =>
          F.navigateTo("scenario_action_plan_tasks", {
            lastNotice: "Liquidity scenario committed to action plan",
          }),
        "Save Plan": () =>
          F.navigateTo("scenario_action_plan_tasks", {
            lastNotice: "Cash flow plan saved",
          }),
        "Download Report": () =>
          F.showFlowNotice("Liquidity scenario report downloaded", "success"),
      });
      return;
    }

    if (screenFolder === "scenario_action_plan_tasks") {
      F.bindRouteMap(screenFolder, {
        "Take Action": "collections_receivables_dashboard",
        "Add Task": () => F.showFlowNotice("Action task added to plan", "info"),
        "Export Plan": () => F.showFlowNotice("Action plan exported", "success"),
        "View Log": "staff_profile_activity_history",
      });
    }
  }

  function buildBusinessPlan(screenFolder) {
    if (screenFolder === "ai_business_plan_questionnaire") {
      F.bindRouteMap(screenFolder, {
        "Next Step: Positioning": () =>
          F.navigateTo("business_plan_editor_preview", {
            lastNotice: "Generated AI Business Plan draft",
          }),
        Back: "document_automation_vault",
        print: () => window.print(),
      });
      return;
    }

    if (screenFolder === "business_plan_editor_preview") {
      F.bindRouteMap(screenFolder, {
        "Apply Suggestion": () =>
          F.showFlowNotice("Applied AI financial optimization", "success"),
        Summarize: () => F.showFlowNotice("Executive summary condensed", "info"),
        Grammar: () => F.showFlowNotice("Grammar & tone check passed", "success"),
        send: () =>
          F.navigateTo("one_click_loan_submission", {
            lastNotice: "Business plan attached to loan submission",
          }),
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
      screenFolder === "business_health_dashboard" ||
      screenFolder === "business_mis_summary" ||
      screenFolder === "multi_branch_analytics" ||
      screenFolder === "revenue_loss_analytics" ||
      screenFolder === "collections_receivables_dashboard"
    ) {
      switchAnalyticsReport(screenFolder);
    } else if (
      screenFolder === "cash_flow_projections" ||
      screenFolder === "liquidity_scenario_planner" ||
      screenFolder === "scenario_action_plan_tasks"
    ) {
      runCashFlowScenario(screenFolder);
    } else {
      buildBusinessPlan(screenFolder);
    }
  }

  window.AkountantAnalyticsFlow = {
    switchAnalyticsReport,
    runCashFlowScenario,
    buildBusinessPlan,
    init,
  };
})();
