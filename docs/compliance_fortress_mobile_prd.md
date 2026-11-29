# Compliance Fortress (Mobile)

## Product Overview

**The Pitch:** An uncompromising mobile command center for field invoicing and tax compliance. We replace clunky ERP mobile wrappers with a purpose-built, offline-first tool that treats compliance like a tactical operation, not back-office admin.

**For:** Field sales agents and SME owners who need to generate valid GST invoices in seconds while standing in a busy market, without worrying about internet connectivity.

**Device:** Mobile (iPhone 14 Pro / Pixel 7 reference dimensions)

**Design Direction:** "Tactical Utility." High-contrast, rigorous information hierarchy, and thumb-driven ergonomics. It feels like a piece of high-end financial machinery—reassuring, solid, and precise.

**Inspired by:** **Bloomberg Terminal Mobile** (density handling), **Things 3** (interaction polish), **Revolut** (financial clarity).

---

## Screens

- **Screen 1: Command Center (Home):** At-a-glance ITC Risk Meter, tax liability, and quick actions.
- **Screen 2: Zero-Touch Invoice Creator:** Voice/OCR input interface for rapid invoice generation.
- **Screen 3: Invoice Preview & Share:** Final verification and one-tap WhatsApp dispatch.
- **Screen 4: Digital Ledger:** Searchable, filterable list of all past transactions.
- **Screen 5: Loan Readiness Report:** Single-screen financial health summary for bank submission.

---

## Key Flows

**Flow: Generate Invoice via Voice**

1. User is on **Command Center** -> Taps huge floating "+" button.
2. User selects "Voice Input" -> Speaks "20 units of Steel Rods at 500 rupees".
3. App parses speech -> Populates **Invoice Creator** fields automatically.
4. User confirms -> Taps "Finalize".
5. User lands on **Invoice Preview** -> Taps "WhatsApp Share".

**Flow: Check ITC Risk**

1. User is on **Command Center**.
2. User sees "ITC Risk Meter" gauge in red zone (High Risk).
3. User taps gauge -> Expands to show "Vendor Non-Compliance" alerts.
4. User taps "Resolve" -> Sends automated reminder to non-compliant vendors.

---

<details>
<summary>Design System</summary>

## Color Palette

- **Primary:** `#0F172A` - (Navy Slate) Bottom nav, primary buttons, headers.
- **Background:** `#F8FAFC` - (Ice White) Main app background.
- **Surface:** `#FFFFFF` - Cards, input fields.
- **Text:** `#334155` - Primary copy (Slate 700).
- **Muted:** `#94A3B8` - Labels, secondary text (Slate 400).
- **Accent:** `#0EA5E9` - (Electric Sky) Active states, links, key data points.
- **Critical:** `#EF4444` - (Red) High risk, errors, overdue.
- **Success:** `#10B981` - (Emerald) Safe ITC, paid status.

## Typography

Fonts chosen for tabular readability and authoritative weight.

- **Headings:** **Space Grotesk**, 700, 24px (tight tracking `-0.02em`).
- **Numbers/Data:** **JetBrains Mono**, 500, 14px (for all currency and tax figures).
- **Body:** **DM Sans**, 400, 16px.
- **Micro:** **DM Sans**, 500, 12px (uppercase, tracked wide).

**Style Notes:**
- **Borders:** 1px solid `#E2E8F0` on all cards.
- **Shadows:** Hard shadows `4px 4px 0px #CBD5E1` (No soft blur, emphasizes the "tool" aesthetic).
- **Radius:** `0px` (Square) for data containers, `4px` for buttons. Brutalist efficiency.

## Design Tokens

```css
:root {
  --color-primary: #0F172A;
  --color-bg: #F8FAFC;
  --color-surface: #FFFFFF;
  --color-accent: #0EA5E9;
  --color-critical: #EF4444;
  --font-heading: 'Space Grotesk', sans-serif;
  --font-body: 'DM Sans', sans-serif;
  --font-mono: 'JetBrains Mono', monospace;
  --radius-sm: 4px;
  --shadow-hard: 4px 4px 0px #CBD5E1;
}
```

</details>

---

<details>
<summary>Screen Specifications</summary>

### Screen 1: Command Center (Home)

**Purpose:** Immediate situational awareness of tax health and quick entry point.

**Layout:**
- **Top:** "Fortress Status" Header + Profile.
- **Upper Mid:** The "ITC Risk Meter" (Gauge visualization).
- **Lower Mid:** "Liability Ticker" (Horizontal scroll of upcoming tax payments).
- **Bottom:** Persistent Nav + Floating Action Button (FAB).

**Key Elements:**
- **ITC Risk Meter:** Semi-circle gauge using SVG. Needle points to score (0-100).
  - Background: Gradient from Red (Left) to Green (Right).
  - Label: "ITC HEALTH SCORE: 88/100".
- **Liability Cards:** Horizontal carousel.
  - Card 1: "GSTR-1 Due", Date: "10 Oct", Amount: "₹12,400".
  - Card 2: "GSTR-3B Due", Date: "20 Oct".
- **Quick Action FAB:** 64x64px square button, `#0F172A`, fixed bottom-right. Icon: `+`.

**States:**
- **Risk Alert:** If score < 60, gauge background flashes/pulses subtle red.
- **Syncing:** Small spinning refresh icon in top header "Syncing Ledger...".

**Interactions:**
- **Tap FAB:** Explodes into three options: "Voice Invoice", "Scan Bill", "Manual Entry".

---

### Screen 2: Zero-Touch Invoice Creator

**Purpose:** Rapid data entry optimized for non-typing contexts.

**Layout:**
- **Top:** "New Invoice" Header + "Offline Mode" indicator.
- **Mid:** Dynamic Input Stream (Chat-like interface or form).
- **Bottom:** Input Controls (Mic, Camera, Keyboard toggle).

**Key Elements:**
- **Vendor Selector:** Full-width dropdown, searchable. Defaults to "Cash Sale" for speed.
- **Voice Visualizer:** When Mic active, a waveform visualizer replaces the keyboard area. Text streams in real-time.
  - Copy: "Listening... (e.g., '5 boxes of Nails at 200 rupees')"
- **Item List:** As items are parsed, they appear as "Line Item Cards".
  - **Card:** Item Name (Left), Qty x Rate (Right), Total (Bold).
  - **Action:** Swipe left to delete line item.

**States:**
- **Processing:** "Parsing audio..." overlay with spinner.
- **Confidence Check:** If OCR/Voice is unsure, highlight text in Yellow background requiring user confirmation.

**Components:**
- **Line Item Card:** Height 72px, Surface White, Border 1px Slate-200. Font: JetBrains Mono for numbers.

---

### Screen 3: Invoice Preview & Share

**Purpose:** Final verification and dispatch.

**Layout:**
- **Top:** "Invoice #INV-2024-001"
- **Mid:** A scaled-down, actual rendering of the PDF invoice (Paper metaphor).
- **Bottom:** "Action Dock".

**Key Elements:**
- **Paper Preview:** A white container with aspect ratio of A4 paper. Displays: Header, Customer, Line Items, GST Breakup, Total.
  - **Typography:** Tiny but legible JetBrains Mono.
- **Action Dock:** Sticky footer, 80px height, `#0F172A` background.
  - **Primary Button:** "WhatsApp" (Green icon + text).
  - **Secondary Button:** "Print / PDF" (White outline).

**Interactions:**
- **Tap WhatsApp:** Opens native share sheet with pre-filled message: "Here is your invoice #INV-001 for ₹5,000 via Compliance Fortress." + PDF attachment.

---

### Screen 4: Digital Ledger

**Purpose:** Historical record and search.

**Layout:**
- **Top:** Search Bar + Filter Chips (Paid, Pending, Overdue).
- **Body:** Infinite scroll list of transaction cards.

**Key Elements:**
- **Search Bar:** Height 48px, background `#F1F5F9`, no border. Icon: Magnifying glass.
- **Transaction Card:**
  - **Left:** Date (Stack: "12" large, "OCT" small).
  - **Mid:** Vendor Name + Invoice Number.
  - **Right:** Amount (Green if paid, Red if overdue).
  - **Status Badge:** Tiny pill "GST FILED".

**States:**
- **Empty:** "No transactions found." Illustration of a safe.
- **Offline:** List is fully accessible from local cache. Search works locally.

---

### Screen 5: Loan Readiness Report

**Purpose:** One-click financial proof for banking/credit.

**Layout:**
- **Top:** "Bank Report" Header.
- **Mid:** Metric Grid (Turnover, Profit, Tax Paid).
- **Bottom:** "Generate PDF" CTA.

**Key Elements:**
- **Metric Grid:** 2x2 Grid.
  - **Cell:** Label "YTD Turnover", Value "₹45.2L" (Large 32px Space Grotesk).
  - **Cell:** Label "GSTR Filing", Value "100% On-time" (Green text).
- **Eligibility Badge:** "Loan Eligible: High" (Green Badge).
- **Download CTA:** "Download Signed Report". Generates a formal looking PDF with QR code verification.

</details>

---

<details>
<summary>Build Guide</summary>

**Stack:** React Native (Expo) OR PWA with Tailwind CSS v3

**Build Order:**
1.  **Screen 2 (Invoice Creator):** This is the core utility. Nail the Voice/OCR inputs first.
2.  **Screen 3 (Preview & Share):** Essential for the "value loop" (creating -> sending).
3.  **Screen 1 (Command Center):** Adds the dashboard layer once data flow works.
4.  **Screen 4 & 5:** Reporting layers built on top of the transactional data.

**Tailwind Config Nuance:**
Extend theme colors to match `#0F172A` (Slate 900) exactly.
Use `font-mono` exclusively for currency values.
Configure `safe-area-inset-bottom` for the Action Dock to sit correctly on iPhones.

</details>