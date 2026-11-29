# Compliance Fortress (Desktop)

## Product Overview

**The Pitch:** A high-velocity, keyboard-centric invoicing powerhouse for Indian wholesalers that turns GST compliance into a background utility rather than a manual chore. We replace fragile Excel sheets and clunky portals with a local-first command center.

**For:** Indian MSME distributors and wholesalers processing 50+ invoices daily who demand speed, fear GST notices, and rely on "muscle memory" data entry.

**Device:** Desktop (Optimization: 1366x768 and up, ideal for 1920x1080).

**Design Direction:** **"Institutional Precision."** A utilitarian, high-density aesthetic reminiscent of a fighter jet cockpit or a Bloomberg terminal, but styled for Indian accounting. Deep navy blues evoke banking security; stark whites ensure legibility; deliberate greens signal regulatory safety.

**Inspired by:** Linear (density/shortcuts), Bloomberg Terminal (data visualization), Tally (keyboard UX legacy).

---

## Screens

- **01 Command Center:** High-level operational dashboard tracking compliance health, recent transaction velocity, and critical pending actions.
- **02 Invoice Generator (The Workbench):** The primary workspace. A dense, spreadsheet-like interface for rapid entry with a persistent "Compliance Guardian" sidebar.
- **03 Master Data Modal:** A floating, keyboard-triggered overlay for rapid inventory/ledger creation without leaving the invoice context.
- **04 E-Way Bill & Print Preview:** Split-screen view showing the generated legal document alongside logistic details and digital signature status.

---

## Key Flows

**[Flow: Rapid Invoice Creation]:** The core loop for a daily operator.

1.  User enters **02 Invoice Generator** -> Focus is immediately on "Customer Name" field.
2.  User types "Rame" -> Auto-complete suggests "Ramesh Traders".
3.  User hits `Enter` -> Cursor jumps to "Item Grid". Sidebar validates GSTIN instantly.
4.  User types item code, quantity, rate using `Tab` navigation. Sidebar checks HSN codes live.
5.  User presses `Alt+S` (Save) -> System generates IRN, signs QR code, and queues for print.
6.  **Result:** Compliant invoice generated in <45 seconds.

---

<details>
<summary>Design System</summary>

## Color Palette

A palette designed to reduce eye strain during 8-hour shifts while signaling authority.

-   **Primary (Fortress Blue):** `#0F172A` - Headers, Primary Buttons, Active States.
-   **Background (Ledger Grey):** `#F8FAFC` - Main application canvas.
-   **Surface (Paper White):** `#FFFFFF` - Input fields, Tables, Cards.
-   **Text (Ink Black):** `#1E293B` - Primary data and labels.
-   **Muted (Slate):** `#64748B` - Secondary labels, borders, helper text.
-   **Validation (Safe Green):** `#10B981` - Compliance checks passed, "ITC Safe" badges.
-   **Alert (Audit Amber):** `#F59E0B` - Offline mode, non-blocking warnings.
-   **Error (Notice Red):** `#EF4444` - Invalid GSTIN, Calculation mismatch.

## Typography

Selected for distinct numerals and mono-spaced capabilities for tabular data.

-   **Headings:** **IBM Plex Sans**, 600 weight.
    -   H1: 20px (Screen Titles)
    -   H2: 16px (Section Headers)
-   **Body/UI:** **Inter**, 400 weight.
    -   Standard: 13px (Labels, Inputs) - *Optimized for density*
    -   Dense: 12px (Table rows)
-   **Numbers/Code:** **JetBrains Mono**, 500 weight.
    -   Tabular: 12px (Prices, Tax Amounts, HSN codes)

**Style Notes:**
-   **Zero-radius:** 0px border-radius on inputs and tables. Hard corners imply precision.
-   **1px Borders:** Everything is defined by distinct `#E2E8F0` borders. No soft shadows.
-   **Compact Spacing:** 4px/8px rhythm. No "airy" white space.

## Design Tokens

```css
:root {
  --color-fortress: #0F172A;
  --color-surface: #FFFFFF;
  --color-border: #E2E8F0;
  --color-safe: #10B981;
  --font-sans: 'Inter', sans-serif;
  --font-mono: 'JetBrains Mono', monospace;
  --height-input: 32px; /* Compact height */
  --spacing-cell: 8px 12px;
}
```

</details>

---

<details>
<summary>Screen Specifications</summary>

### 01 Command Center

**Purpose:** Instant operational awareness. Tells the user if they are compliant and what needs attention immediately.

**Layout:** 3-Column Grid. Left: Navigation (Icon only). Center: Financial Health & Recent Invoices (60%). Right: Compliance Pulse (40%).

**Key Elements:**
-   **Compliance Health Card:**
    -   Visual: "ITC Risk Meter" (Gauge chart).
    -   Data: "98% Invoices E-Invoiced", "2 Pending E-Way Bills".
    -   Style: White card, green accents for good health.
-   **Recent Invoices Table:**
    -   Columns: Date, Party Name, Amount, Status (Synced/Pending).
    -   Visual: Dense rows (32px height), alternating stripe background (`#F8FAFC`).
-   **Shortcut Cheat Sheet:**
    -   Bottom right fixed panel.
    -   Text: "`Alt+C`: Create", "`F11`: Sync", "`Esc`: Back".
    -   Style: Dark grey background (`#334155`), white mono text.

**States:**
-   **Offline:** Amber top bar (24px height) appears: "Offline Mode - Data saving locally to IndexedDB."
-   **Syncing:** Spinner replaces the user avatar in top right.

**Interactions:**
-   **Click `Alt+C`:** Immediate route to Screen 02.
-   **Hover Table Row:** Row highlights `#F1F5F9`, cursor becomes pointer.

### 02 Invoice Generator (The Workbench)

**Purpose:** The high-performance entry screen. Zero-latency typing.

**Layout:**
-   **Top Bar:** Invoice Meta (No., Date, Terms).
-   **Left (75%):** Party Details & Item Grid.
-   **Right (25%):** "Compliance Guardian" Sidebar.

**Key Elements:**
-   **Party Selector:**
    -   Autocomplete input. Shows GSTIN below name upon selection.
    -   Visual: Heavy border (`#0F172A`) when focused.
-   **The Grid:**
    -   Headers: `#`, Item Name, HSN, Qty, Unit, Rate, Disc%, Taxable, GST%, Amount.
    -   Behavior: `Enter` moves right, `Enter` at end of row creates new row.
    -   Font: JetBrains Mono for all numeric columns.
-   **Compliance Guardian (Sidebar):**
    -   **Section 1: Party Validation.** Shows checkmark next to "GSTIN Active" (simulated API call).
    -   **Section 2: HSN Check.** Warnings if HSN tax rate implies mismatch with Item Master.
    -   **Section 3: Live Tax Summary.** Running total of CGST/SGST/IGST.
    -   **Badges:** "Safe for ITC" (Green pill) or "Mismatch" (Red pill).

**Components:**
-   **Input Cell:** 32px height, 0px radius, `#E2E8F0` border. Focus state: 2px `#0F172A` border.
-   **Summary Footer:** Fixed at bottom of grid. Displays "Grand Total" in 24px Bold Mono.

**Interactions:**
-   **Type HSN:** Sidebar async validates code. If invalid, field turns pale red (`#FEF2F2`).
-   **`Alt+M`:** Triggers Screen 03 (Master Data Modal).

### 03 Master Data Modal

**Purpose:** Interrupt-driven data entry. Add a new customer or item without abandoning the invoice.

**Layout:** Centered Overlay (600px width), heavily shadowed (`box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25)`).

**Key Elements:**
-   **Header:** "Quick Add: [Toggle: Ledger / Item]"
-   **GSTIN Fetcher:**
    -   Input: Enter GSTIN.
    -   Action: "Fetch" button auto-fills Address, Legal Name, State Code.
-   **Tax Config:**
    -   Radio group: "Taxable", "Nil Rated", "Exempt".
    -   Default Tax Rate dropdown.

**Interactions:**
-   **`Ctrl+S`:** Saves and closes modal. Returns focus/cursor to the *exact* field in Screen 02 where user left off.
-   **Esc:** Discards changes.

### 04 E-Way Bill & Print Preview

**Purpose:** Final verification before committing the transaction to the government portal.

**Layout:** Split Screen. Left: WYSIWYG PDF Preview. Right: E-Way Bill Parameters.

**Key Elements:**
-   **PDF Preview:**
    -   Rendered HTML canvas.
    -   Shows "IRN" and "Signed QR Code" placeholders.
-   **Logistics Panel (Right):**
    -   Inputs: Transporter ID, Vehicle No, Distance (Auto-calc based on PIN codes).
-   **Action Bar (Bottom):**
    -   **Primary Button:** "Generate Invoice & E-Way Bill" (`Ctrl+Enter`). Green background.
    -   **Secondary Button:** "Print Only (Proforma)" (`Ctrl+P`).

**States:**
-   **Generating:** Button shows spinner. Overlay text: "Signing with IRP..."
-   **Success:** Toast notification "Invoice INV-2023-091 Created". Auto-redirects to Screen 02 (New Invoice) for rapid fire.

**Responsive:**
-   **Desktop:** As described.
-   **Tablet:** Sidebar collapses into a drawer (toggleable via icon). Grid enables horizontal scroll.
-   **Mobile:** Not supported. (Show "Please use Desktop" blocking state).

</details>

---

<details>
<summary>Build Guide</summary>

**Stack:** Electron (or PWA), React, Tailwind CSS v3, SQLite (local DB).

**Build Order:**
1.  **Screen 02 (Invoice Generator):** This is the MVP. Build the grid interaction, keyboard listeners, and calculation logic first. If this doesn't feel like Excel, the product fails.
2.  **Screen 03 (Master Data):** Required to make Screen 02 usable.
3.  **Screen 01 (Command Center):** Build the dashboard last; it's just a view of the data generated in 02.

**Key Technical Challenge:** Implementing the `keydown` listeners to override browser defaults (e.g., preventing `Ctrl+S` from saving the webpage) and mapping them to internal Redux/State actions.

</details>