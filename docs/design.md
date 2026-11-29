# Interlinked Application Flow & Semantic Function Design (`docs/design.md`)

> Architecture and semantic function blueprint for connecting all **92 screens** in `screens/codes/` into end-to-end user journeys starting from `role_based_login`, hosted inside the Ownlyst Swiss shell (`index.html` / `dashboard.html`).

---

## 1. Implementation Strategy: Raw HTML + Modular Vanilla JS

- **Runtime choice:** Raw HTML + modular Vanilla JS (defer React migration until flows and state transitions are validated).
  - All `91` screen HTML files in `screens/codes/` are already standalone documents using `cdn.tailwindcss.com`.
  - No Node/React/Vite toolchain is required to wire interactive transitions, keeping iteration fast and directly portable to React routes/hooks later.
- **How screens join cleanly:**
  - Every screen communicates through one shared `navigateTo(screenFolder, patch)` bridge instead of 91 isolated scripts.
  - Inside the parent shell (`app.js`), `#viewer-frame` listens for `window.postMessage({ type: "NAVIGATE", folder, state })` and synchronizes the sidebar tree, topbar breadcrumb, and URL `#hash`.
  - **Runtime note (`file://` vs HTTP):** Over `file://`, browsers block parent-to-iframe `contentDocument` access, so either load `flow-bridge.js` from each screen HTML or serve locally over HTTP (`python3 -m http.server`).

### Module Layout

```text
.
├── app.js                  # Shell + postMessage NAVIGATE listener + "Start Flow (Login)" CTA
├── flow-core.js            # Shared state store, navigateTo(), bindAction(), bindRouteMap()
└── flows/
    ├── authFlow.js         # Login, access requests, safety PIN, onboarding setup
    ├── billingFlow.js      # Invoicing, templates, branding, credit/debit notes, e-way bill
    ├── paymentsFlow.js     # Customer checkout, advance/partial payments, bank/UPI, loans
    ├── complianceFlow.js   # Compliance tracker, GSTIN/HSN error fix, ITC reconciliation
    ├── inventoryFlow.js    # Stock, expiry, camera scan, POs, GRN, printer calibration
    ├── aiFlow.js           # Upload automation, statement parser, expense leakage, reminders
    ├── analyticsFlow.js    # Business health, MIS, branch/revenue analytics, cash flow plans
    ├── personnelFlow.js    # Staff directory, invites, approvals, role templates, security
    └── utilityFlow.js      # Global search, shell demos, tutorials
```

---

## 2. End-to-End Flow Map (Login to End)

```mermaid
flowchart LR
    Login["role_based_login"] -->|"Request Access"| Req["staff_access_request"] --> ReqOK["access_request_confirmation"] --> Login
    Login -->|"Forgot PIN"| Pin["set_safety_pin"] --> Login
    Login -->|"First-Time Owner"| Ind["business_industry_selection"] --> Pers["personalizing_app_experience"] --> IndOK["industry_setup_complete"] --> Bank["bank_upi_payment_setup"] --> Dash["business_health_dashboard"]
    Login -->|"Owner / Admin"| Dash
    Login -->|"Billing Staff"| BillDash["billing_staff_dashboard"]
    Login -->|"Inventory Clerk"| Clerk["inventory_clerk_portal"]

    Dash --> Inv["dynamic_invoice_workbench_desktop"]
    BillDash --> Inv
    Inv -->|"Templates & Brand"| Tpl["invoice_template_gallery"] --> Cust["invoice_template_customizer"] --> Brand["brand_identity_signature_center"]
    Inv -->|"Share & Collect"| Share["invoice_payment_sharing"] --> Pay["customer_payment_portal"] --> Paid["payment_successful_confirmation"]
    Inv -->|"E-Way Bill"| EWay["e_way_bill_e_invoicing"]
    Inv -->|"Ledger & Notes"| Led["customer_ledger_adjustments"] --> CN["credit_note_generation_form"] --> CNShare["credit_note_sharing_settlement"]

    Dash --> Comp["compliance_dashboard_tracker"]
    Comp -->|"Fix GSTIN"| Fix["desktop_gstin_error_correction_center"]
    Comp -->|"Reconcile ITC"| ITC["itc_reconciliation_tool"]
    Comp -->|"File GSTR"| GSTR["gstr_filing_automation_dashboard_desktop"]

    Clerk --> Stock["stock_inventory_dashboard"]
    Stock --> PO["purchase_order_management"] --> NewPO["new_purchase_order"] --> PODisp["po_preview_dispatch"]
    Stock --> PendGRN["pending_goods_receipt_list"] --> GRN["goods_receipt_entry_form"] --> GRNOK["grn_confirmation_summary"]
    Clerk --> Cam["scan_add_stock_camera"] --> Added["stock_added_confirmation"]
```

---

## 3. Core Flow Primitives (`flow-core.js`)

| Function | Signature / Inputs | Semantic Responsibility |
|---|---|---|
| `getFlowState` | `() => FlowState` | Reads persisted session state (`role`, `user`, `company`, `activeInvoice`, `activePo`, `activeParty`, `onboardingDone`) from `localStorage`. |
| `setFlowState` | `(patch: Partial<FlowState>) => FlowState` | Merges state updates atomically and persists to `localStorage`. |
| `resetFlowState` | `() => void` | Clears active session and returns to `role_based_login`. |
| `navigateTo` | `(screenFolder: string, patch?: Partial<FlowState>) => void` | Applies `patch`, posts `{ type: "NAVIGATE", folder: screenFolder, state }` to parent shell (`app.js`), or falls back to `window.location.href`. |
| `bindAction` | `(selectorOrText: string, handler: (el, ev) => void) => void` | Matches interactive elements by CSS selector or normalized visible label and attaches click/submit handling. |
| `bindRouteMap` | `(screenFolder: string, routes: Record<string, string \| Function>) => void` | Declaratively wires button/link transitions for a screen without duplicating event boilerplate. |
| `readFormValues` | `(root?: Element) => Record<string, string>` | Extracts labeled input/select values before committing state transitions. |
| `showFlowNotice` | `(message: string, tone?: "info" \| "success" \| "error") => void` | Displays a Swiss-styled (`1px` border, `0px` radius) status notice for in-page actions that do not change screens. |

---

## 4. Domain Semantic Functions (`flows/*.js`)

### 4.1 Auth & Onboarding (`flows/authFlow.js`)

| Function | Responsibility | Screens & Triggers |
|---|---|---|
| `authenticateRole(role, credentials)` | Validates login inputs, stores `role` + `user`, routes to role landing screen. | `role_based_login` (`Login Securely` -> `business_health_dashboard` / `billing_staff_dashboard` / `inventory_clerk_portal`). |
| `submitAccessRequest(formData)` | Stores pending access request and confirms submission. | `staff_access_request` -> `access_request_confirmation` -> `role_based_login`. |
| `updateSafetyPin(pin)` | Saves or resets user PIN; routes to onboarding completion or login. | `role_based_login` (`Forgot PIN?`) -> `set_safety_pin` -> `complete_onboarding_setup` / `role_based_login`. |
| `completeStaffInviteOnboarding()` | Steps invited staff through welcome, PIN setup, and completion. | `staff_onboarding_welcome` -> `set_safety_pin` -> `complete_onboarding_setup` -> `role_based_login`. |
| `completeBusinessSetup(industry, bankDetails)` | Persists industry choice, personalization, and payout bank/UPI setup. | `business_industry_selection` -> `personalizing_app_experience` -> `industry_setup_complete` -> `bank_upi_payment_setup` -> `business_health_dashboard`. |

### 4.2 Billing, Invoicing & Notes (`flows/billingFlow.js`)

| Function | Responsibility | Screens & Triggers |
|---|---|---|
| `openInvoiceWorkbench(invoiceId?)` | Opens invoice workbench preloaded with optional `activeInvoice`. | `billing_staff_dashboard`, `billing_staff_invoice_view`, `business_health_dashboard` -> `dynamic_invoice_workbench_desktop`. |
| `manageInvoiceLineItems()` | Adds/removes rows, toggles `Single Currency` / `Multi-currency`, recalculates totals. | `dynamic_invoice_workbench_desktop` (`Add Row`, currency toggle). |
| `customizeInvoiceTemplate(templateId, brandPatch)` | Selects template, updates branding/signature or custom thermal labels. | `invoice_template_gallery` -> `invoice_template_customizer` -> `brand_identity_signature_center`; `label_template_gallery` -> `custom_label_designer`. |
| `dispatchInvoice(channel)` | Shares invoice via WhatsApp/SMS/Email/PDF/link and opens payment preview. | `invoice_payment_sharing` -> `customer_payment_portal`. |
| `issueAdjustmentNote(type, noteData)` | Creates credit or debit note and advances to sharing/dispatch. | `credit_note_generation_form` -> `credit_note_sharing_settlement`; `debit_note_generation_form` -> `debit_note_preview_dispatch`. |
| `generatePartyStatement()` | Opens party ledger, configures export range, and previews shareable statement. | `customer_ledger_adjustments` -> `export_statement_configuration` -> `statement_preview_share`. |
| `generateEWayBill(invoiceId)` | Routes finalized invoice into E-Way Bill & E-Invoicing generation. | `dynamic_invoice_workbench_desktop` / `invoice_payment_sharing` -> `e_way_bill_e_invoicing`. |

### 4.3 Payments, Collections & Banking (`flows/paymentsFlow.js`)

| Function | Responsibility | Screens & Triggers |
|---|---|---|
| `processCustomerPayment(method)` | Processes customer checkout and records paid status. | `customer_payment_portal` -> `payment_successful_confirmation` -> `collections_receivables_dashboard`. |
| `recordPartialOrAdvancePayment(type, amount)` | Logs advance or partial payment and updates receivable state. | `advance_payment_management`, `partial_payment_tracker` -> `collections_receivables_dashboard`. |
| `configureBankAndUpi(upiConfig)` | Validates and saves business bank account / UPI VPA settings. | `bank_upi_payment_setup` -> `business_health_dashboard`. |
| `submitLoanApplication(loanId)` | Submits pre-qualified loan application package. | `ai_loan_assistant_dashboard` (`Apply Now`) -> `one_click_loan_submission`. |

### 4.4 Compliance & GST (`flows/complianceFlow.js`)

| Function | Responsibility | Screens & Triggers |
|---|---|---|
| `openComplianceOverview()` | Routes from compliance pulse cards to GSTIN fix, ITC, MIS, or GSTR filing. | `compliance_dashboard_tracker` (`View Report`, `Open Full MIS Dashboard` -> `business_mis_summary`, `desktop_gstin_error_correction_center`, `itc_reconciliation_tool`, `gstr_filing_automation_dashboard_desktop`). |
| `fixGstinOrHsnError(partyId)` | Runs `Validate & Fix`, updates Party Master record, and syncs corrected rows. | `desktop_gstin_error_correction_center` (`Validate & Fix`, `Update Record`, `Apply & Sync`). |
| `reconcileItcRecords(action)` | Switches `Detailed List` / `Summary View`, triggers `Fetch GSTR-2B`, `Nudge Vendor`, `Export CSV`. | `itc_reconciliation_tool`. |

### 4.5 Inventory & Procurement (`flows/inventoryFlow.js`)

| Function | Responsibility | Screens & Triggers |
|---|---|---|
| `monitorStockAndExpiry()` | Navigates between stock levels, expiry batches, and reorder alert thresholds. | `stock_inventory_dashboard`, `inventory_clerk_portal` <-> `expiry_batch_tracker`, `inventory_clerk_expiry_view`, `stock_alerts_reorder_settings`. |
| `scanAndAddStock()` | Captures camera barcode/batch entry and confirms stock update. | `inventory_clerk_portal` -> `scan_add_stock_camera` -> `stock_added_confirmation` -> `inventory_clerk_portal`. |
| `createAndSendPurchaseOrder(poData)` | Adds vendor/line rows and dispatches finalized PO. | `purchase_order_management` (`Create New Purchase Order`) -> `new_purchase_order` (`Add Row`, `Confirm & Send PO`) -> `po_preview_dispatch`. |
| `recordGoodsReceipt(grnStatus)` | Logs received quantities or damaged returns against pending POs. | `pending_goods_receipt_list` (`Record Receipt`) -> `goods_receipt_entry_form` (`Update Stock` / `Damaged`) -> `grn_confirmation_summary` / `damaged_goods_returns_report`. |
| `calibratePrinter()` | Saves thermal/A4 printer selection and returns to clerk portal. | `printer_setup_calibration` -> `inventory_clerk_portal`. |

### 4.6 AI, Automation & Loans (`flows/aiFlow.js`)

| Function | Responsibility | Screens & Triggers |
|---|---|---|
| `processAutomatedUploads()` | Routes uploaded documents into bank statement parsing, KYC auto-fill, or vault. | `ai_upload_automation_center` (`Browse Files`, `Bulk Approve`) -> `ai_bank_statement_parser`, `quick_kyc_scan_auto_fill`, `document_automation_vault`. |
| `reviewExpenseLeakage()` | Opens detailed AI expense leakage breakdown from dashboard. | `ai_expense_control_dashboard` <-> `ai_expense_control`. |
| `saveAutomationRules(scope)` | Persists auto-statement schedules, reminder cadences, and voice entries. | `auto_statement_configuration`, `automated_reminder_settings`, `voice_to_entry_assistant`. |

### 4.7 Analytics & Planning (`flows/analyticsFlow.js`)

| Function | Responsibility | Screens & Triggers |
|---|---|---|
| `switchAnalyticsReport(reportKey)` | Switches across MIS, multi-branch, revenue loss, and receivables views. | `business_health_dashboard` <-> `business_mis_summary`, `multi_branch_analytics`, `revenue_loss_analytics`, `collections_receivables_dashboard`. |
| `runCashFlowScenario(scenario)` | Models liquidity scenarios and opens recommended action tasks. | `cash_flow_projections` -> `liquidity_scenario_planner` -> `scenario_action_plan_tasks`. |
| `buildBusinessPlan()` | Captures questionnaire inputs and updates live business plan editor. | `ai_business_plan_questionnaire` -> `business_plan_editor_preview`. |

### 4.8 Personnel, Roles & Security (`flows/personnelFlow.js`)

| Function | Responsibility | Screens & Triggers |
|---|---|---|
| `inviteStaffMember(staffData)` | Opens add-staff modal, stores invite details, shows confirmation. | `staff_management_directory_dashboard` (`Add New Staff`) -> `quick_add_staff_modal` -> `staff_invitation_sent_confirmation`. |
| `reviewPendingStaffApprovals(decision)` | Approves/rejects pending access requests and saves approval state. | `staff_approvals_dashboard` <-> `pending_staff_approvals` (`Approve`, `Save & Approve`). |
| `manageStaffLifecycle(staffId, action)` | Inspects staff activity, edits permissions, or runs deactivation handover. | `staff_management_directory_dashboard` -> `staff_profile_activity_history` -> `staff_access_controls` / `staff_deactivation_handover`. |
| `configureRoleTemplates()` | Creates or updates custom RBAC role templates. | `role_template_configuration_dashboard` (`Create Custom Role`) -> `create_new_custom_role_template`. |
| `manageSecurityAndBackups()` | Manages licensing, encrypted document sharing, and backup recovery. | `security_license_manager`, `secure_document_portal`, `backup_data_recovery`. |

### 4.9 Search, Shell & Tutorials (`flows/utilityFlow.js`)

| Function | Responsibility | Screens & Triggers |
|---|---|---|
| `runGlobalSearch(query)` | Filters screens/records in command search overlays and navigates on selection. | `global_command_search_desktop`, `desktop_global_search_overlay` -> any target screen. |
| `launchTutorialStep(step)` | Navigates from video help library into interactive product/invoice/share tutorials. | `video_tutorial_help_library` -> `tutorial_adding_products`, `tutorial_start_new_invoice`, `tutorial_share_complete`. |
| `previewShellChrome()` | Connects sample nav items inside standalone chrome previews via `navigateTo()`. | `desktop_system_navigation_bar`, `tablet_navigation_drawer`. |

---

## 5. Phased Rollout

1. **Phase 1 — Core + Auth/Onboarding:** Implement `flow-core.js`, `flows/authFlow.js`, and `app.js` `NAVIGATE` listener + `Start Flow (Login)` topbar CTA.
2. **Phase 2 — Core Revenue & GST:** Implement `flows/billingFlow.js`, `flows/paymentsFlow.js`, and `flows/complianceFlow.js`.
3. **Phase 3 — Supply, AI, Analytics & Admin:** Implement `flows/inventoryFlow.js`, `flows/aiFlow.js`, `flows/analyticsFlow.js`, `flows/personnelFlow.js`, and `flows/utilityFlow.js`.
4. **Phase 4 — Verification:** Verify every `navigateTo()` target resolves to a valid folder in `categorized_screens.json` with zero dead routes.
