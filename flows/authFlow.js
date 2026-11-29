(() => {
  const F = window.AkountantFlow;

  function routeByRole(role, state) {
    if (role === "Staff") return "billing_staff_dashboard";
    if (role === "Manager") return "compliance_dashboard_tracker";
    return state.onboardingDone
      ? "business_health_dashboard"
      : "business_industry_selection";
  }

  function authenticateRole(roleOverride, credentials) {
    const state = F.getFlowState();
    const form = credentials || F.readFormValues();
    const role = roleOverride || form.role || state.role || "Owner";
    const user =
      form["Mobile Number or Email"] ||
      form["Enter registered mobile or email"] ||
      `${role} User`;

    const nextState = F.setFlowState({
      role,
      user,
      pinSet: true,
      lastNotice: `Signed in as ${role}`,
    });
    F.navigateTo(routeByRole(role, nextState));
  }

  function submitAccessRequest(formData) {
    const data = formData || F.readFormValues();
    F.navigateTo("access_request_confirmation", {
      pendingRequest: {
        ...data,
        submittedAt: new Date().toISOString(),
      },
      lastNotice: "Access request submitted",
    });
  }

  function updateSafetyPin() {
    const dots = Array.from(document.querySelectorAll(".pin-dot"));
    let entered = "";

    function syncDots() {
      dots.forEach((dot, idx) => {
        dot.classList.toggle("filled", idx < entered.length);
      });
    }
    syncDots();

    document.querySelectorAll(".keypad-btn").forEach((btn) => {
      if (btn.disabled) return;
      btn.addEventListener("click", () => {
        const icon = btn.querySelector(".material-symbols-outlined");
        if (icon && icon.textContent.trim() === "backspace") {
          entered = entered.slice(0, -1);
          syncDots();
          return;
        }
        const digit = btn.textContent.trim();
        if (/^\d$/.test(digit) && entered.length < 6) {
          entered += digit;
          syncDots();
          if (entered.length === 6) {
            const state = F.getFlowState();
            const next =
              state.pinFlow === "onboarding"
                ? "complete_onboarding_setup"
                : "role_based_login";
            F.showFlowNotice("6-digit Safety PIN saved", "success");
            window.setTimeout(() => {
              F.navigateTo(next, {
                pinSet: true,
                lastNotice: "Safety PIN updated",
              });
            }, 350);
          }
        }
      });
    });
  }

  function completeStaffInviteOnboarding(screenFolder) {
    if (screenFolder === "staff_onboarding_welcome") {
      F.bindAction("Get Started", () => {
        F.navigateTo("set_safety_pin", { pinFlow: "onboarding" });
      });
      F.bindAction("Visit Help Center", () => {
        F.navigateTo("video_tutorial_help_library");
      });
      return;
    }

    if (screenFolder === "complete_onboarding_setup") {
      F.bindAction("Complete Setup", () => {
        const values = F.readFormValues();
        const displayName =
          values["Display Name"] || values["Enter your name"] || "Staff Member";
        F.navigateTo("role_based_login", {
          user: displayName,
          onboardingDone: true,
          lastNotice: "Staff onboarding complete",
        });
      });
    }
  }

  function completeBusinessSetup(screenFolder) {
    if (screenFolder === "business_industry_selection") {
      const cards = document.querySelectorAll(".grid > .group");
      cards.forEach((card) => {
        card.addEventListener("click", () => {
          const titleEl = card.querySelector("h3");
          const industry = titleEl ? titleEl.textContent.trim() : "Retail Shop";
          F.navigateTo("personalizing_app_experience", {
            industry,
            lastNotice: `Industry set: ${industry}`,
          });
        });
      });
      F.bindAction("Skip for now", () => {
        F.navigateTo("business_health_dashboard", { onboardingDone: true });
      });
      return;
    }

    if (screenFolder === "personalizing_app_experience") {
      const state = F.getFlowState();
      const statusLine = Array.from(document.querySelectorAll("p")).find((p) =>
        p.textContent.includes("Applying")
      );
      if (statusLine && state.industry) {
        statusLine.textContent = `Applying ${state.industry} Tax Tables...`;
      }
      const timer = window.setTimeout(() => {
        F.navigateTo("industry_setup_complete");
      }, 1400);
      F.bindAction("Learn more", () => {
        window.clearTimeout(timer);
        F.navigateTo("industry_setup_complete");
      });
      return;
    }

    if (screenFolder === "industry_setup_complete") {
      F.bindAction("Go to Dashboard", () => {
        F.navigateTo("bank_upi_payment_setup");
      });
      return;
    }

    if (screenFolder === "bank_upi_payment_setup") {
      F.bindAction("Securely Save Payment Methods", () => {
        const bankSetup = F.readFormValues();
        F.navigateTo("business_health_dashboard", {
          bankSetup,
          onboardingDone: true,
          lastNotice: "Bank & UPI setup saved",
        });
      });
      F.bindAction("Discard Changes", () => {
        F.navigateTo("business_health_dashboard", { onboardingDone: true });
      });
    }
  }

  function init(screenFolder) {
    const state = F.getFlowState();
    if (state.lastNotice) {
      F.showFlowNotice(state.lastNotice, "success");
      F.setFlowState({ lastNotice: null });
    }

    if (screenFolder === "role_based_login") {
      F.bindAction("Login Securely", () => authenticateRole());
      F.bindAction("fingerprint", () => authenticateRole());
      F.bindAction("Forgot PIN?", () => {
        F.navigateTo("set_safety_pin", { pinFlow: "reset" });
      });
      F.bindAction("Request Access", () => {
        F.navigateTo("staff_access_request");
      });
      return;
    }

    if (screenFolder === "staff_access_request") {
      F.bindAction("Submit Request", () => submitAccessRequest());
      F.bindAction("Back to Login", () => F.navigateTo("role_based_login"));
      return;
    }

    if (screenFolder === "access_request_confirmation") {
      F.bindAction("Check Status", () => {
        F.navigateTo("pending_staff_approvals");
      });
      return;
    }

    if (screenFolder === "set_safety_pin") {
      updateSafetyPin();
      return;
    }

    if (
      screenFolder === "staff_onboarding_welcome" ||
      screenFolder === "complete_onboarding_setup"
    ) {
      completeStaffInviteOnboarding(screenFolder);
      return;
    }

    completeBusinessSetup(screenFolder);
  }

  window.AkountantAuthFlow = {
    authenticateRole,
    submitAccessRequest,
    updateSafetyPin,
    completeStaffInviteOnboarding,
    completeBusinessSetup,
    init,
  };
})();
