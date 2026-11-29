(() => {
  const F = window.AkountantFlow;

  function inviteStaffMember(screenFolder) {
    if (screenFolder === "staff_management_directory_dashboard") {
      F.bindRouteMap(screenFolder, {
        "Add New Staff": "quick_add_staff_modal",
        shield_person: "staff_profile_activity_history",
        person_off: "staff_deactivation_handover",
      });
      return;
    }

    if (screenFolder === "quick_add_staff_modal") {
      F.bindRouteMap(screenFolder, {
        "Send Invitation": () =>
          F.navigateTo("staff_invitation_sent_confirmation", {
            lastNotice: "Staff invitation sent",
          }),
        "Compare Roles": "role_template_configuration_dashboard",
        "View Permissions": "staff_access_controls",
        Back: "staff_management_directory_dashboard",
        close: "staff_management_directory_dashboard",
      });
      return;
    }

    if (screenFolder === "staff_invitation_sent_confirmation") {
      F.bindRouteMap(screenFolder, {
        "Go to Directory": "staff_management_directory_dashboard",
        "Copy Invite Link": () =>
          F.showFlowNotice("Staff onboarding link copied", "success"),
        "Learn more": "staff_onboarding_welcome",
        close: "staff_management_directory_dashboard",
      });
    }
  }

  function reviewPendingStaffApprovals(screenFolder) {
    if (screenFolder === "staff_approvals_dashboard") {
      F.bindRouteMap(screenFolder, {
        Approve: "pending_staff_approvals",
        "Save & Approve": () =>
          F.navigateTo("staff_management_directory_dashboard", {
            lastNotice: "Staff access approved",
          }),
        Cancel: "staff_management_directory_dashboard",
      });
      return;
    }

    if (screenFolder === "pending_staff_approvals") {
      F.bindRouteMap(screenFolder, {
        "Invite Staff": "quick_add_staff_modal",
        Approve: () => F.showFlowNotice("Request marked for approval", "success"),
        "Confirm Approval": () =>
          F.navigateTo("staff_management_directory_dashboard", {
            lastNotice: "Pending approval confirmed",
          }),
        Reject: () => F.showFlowNotice("Access request rejected", "info"),
        "Export Logs": () => F.showFlowNotice("Approval logs exported", "success"),
        "View All History": "staff_profile_activity_history",
      });
    }
  }

  function manageStaffLifecycle(screenFolder) {
    if (screenFolder === "staff_profile_activity_history") {
      F.bindRouteMap(screenFolder, {
        "Staff Directory": "staff_management_directory_dashboard",
        "Force Logout": () => F.showFlowNotice("Active staff sessions terminated", "info"),
        "Save Changes": () => F.showFlowNotice("Staff profile updated", "success"),
        "Security & Access": "staff_access_controls",
        "Shared Documents": "secure_document_portal",
      });
      return;
    }

    if (screenFolder === "staff_access_controls") {
      F.bindRouteMap(screenFolder, {
        "Add New User": "quick_add_staff_modal",
        "Save Changes": () =>
          F.navigateTo("staff_management_directory_dashboard", {
            lastNotice: "Access controls saved",
          }),
        Discard: "staff_management_directory_dashboard",
      });
      return;
    }

    if (screenFolder === "staff_deactivation_handover") {
      F.bindRouteMap(screenFolder, {
        "Confirm Deactivation": () =>
          F.navigateTo("staff_management_directory_dashboard", {
            lastNotice: "Staff deactivated & handover assigned",
          }),
        Cancel: "staff_management_directory_dashboard",
        close: "staff_management_directory_dashboard",
      });
    }
  }

  function configureRoleTemplates(screenFolder) {
    if (screenFolder === "role_template_configuration_dashboard") {
      F.bindRouteMap(screenFolder, {
        "Create Custom Role": "create_new_custom_role_template",
        "Save Role Template": () =>
          F.showFlowNotice("Role template permissions saved", "success"),
        "Reset Defaults": () => F.showFlowNotice("Permissions reset to defaults", "info"),
      });
      return;
    }

    if (screenFolder === "create_new_custom_role_template") {
      F.bindRouteMap(screenFolder, {
        "Save Role Template": () =>
          F.navigateTo("role_template_configuration_dashboard", {
            lastNotice: "Custom role template created",
          }),
        Cancel: "role_template_configuration_dashboard",
        close: "role_template_configuration_dashboard",
      });
    }
  }

  function manageSecurityAndBackups(screenFolder) {
    if (screenFolder === "security_license_manager") {
      F.bindRouteMap(screenFolder, {
        "Update Safety Pin": "set_safety_pin",
        "Change Password": "set_safety_pin",
        Settings: "auto_statement_configuration",
        Deauthorize: () => F.showFlowNotice("Device deauthorized", "info"),
      });
      return;
    }

    if (screenFolder === "secure_document_portal") {
      F.bindRouteMap(screenFolder, {
        "Upload New": "ai_upload_automation_center",
        "Grant Access": "staff_access_controls",
        "Secure Share": () => F.showFlowNotice("Encrypted share link generated", "success"),
        "View All Audit Logs": "staff_profile_activity_history",
      });
      return;
    }

    if (screenFolder === "backup_data_recovery") {
      F.bindRouteMap(screenFolder, {
        "Sync All Data": () => F.showFlowNotice("All ledgers synced to encrypted backup", "success"),
        "Sync Now": () => F.showFlowNotice("Snapshot sync complete", "success"),
        "Create New Backup": () => F.showFlowNotice("Manual backup snapshot created", "success"),
        Restore: () => F.showFlowNotice("Backup restore point staged", "info"),
        "View Logs": "staff_profile_activity_history",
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
      screenFolder === "staff_management_directory_dashboard" ||
      screenFolder === "quick_add_staff_modal" ||
      screenFolder === "staff_invitation_sent_confirmation"
    ) {
      inviteStaffMember(screenFolder);
    } else if (
      screenFolder === "staff_approvals_dashboard" ||
      screenFolder === "pending_staff_approvals"
    ) {
      reviewPendingStaffApprovals(screenFolder);
    } else if (
      screenFolder === "staff_profile_activity_history" ||
      screenFolder === "staff_access_controls" ||
      screenFolder === "staff_deactivation_handover"
    ) {
      manageStaffLifecycle(screenFolder);
    } else if (
      screenFolder === "role_template_configuration_dashboard" ||
      screenFolder === "create_new_custom_role_template"
    ) {
      configureRoleTemplates(screenFolder);
    } else {
      manageSecurityAndBackups(screenFolder);
    }
  }

  window.AkountantPersonnelFlow = {
    inviteStaffMember,
    reviewPendingStaffApprovals,
    manageStaffLifecycle,
    configureRoleTemplates,
    manageSecurityAndBackups,
    init,
  };
})();
