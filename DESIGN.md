# Ownlyst — UI & Design System Specification (`DESIGN.md`)

> Comprehensive design system and UI architecture reference for **Ownlyst** (`index.html`, `src/index.css`, `src/App.tsx`, and `src/components/*`), verified directly against the live codebase.

---

## 1. Design Philosophy & Visual Identity

Ownlyst combines **Swiss International Typographic Style** with a sharp, paper-first financial ledger aesthetic:

- **Sharp Architectural Geometry**: Containers, buttons, inputs, tables, cards, modals, and QR frames deliberately omit rounded corners (no `rounded-*` border-radius on primary surfaces) in favor of crisp `1px` structural hairlines (`#E2E2DC`).
- **Tactile Paper Hierarchy**: Warm off-white workspace canvas (`#F4F4F1`), subdued chrome (`#FAFAF8`), subtle blueprint preview grid (`#ECECE8` with `24px` hairlines), and stark white content cards/sheets (`#FFFFFF`).
- **Single High-Contrast Primary Accent**: Swiss Red (`#D92027`, hover `#B91C1C`) is reserved strictly for brand presence, primary actions (`Export PDF`, `CA Handoff (.zip)`, `Generate Invoice Now`, `Auto-Link Profile`), active indicators, and critical errors/overdue states.

### Brand Mark & Favicon Assets
- **Wordmark**: `Ownlyst` rendered in `--font-display` at `15px`, `font-bold`, `tracking-tight`, `#111111` ([src/components/shared/BrandMark.tsx](file:///home/dev/antigravity/Ownlyst-Studio-—-QuestPDF-&-Swiss-QR-for-Hisaabo/src/components/shared/BrandMark.tsx)).
- **Logo Geometry**: `#EB0000` square emblem containing two interlocking white chevron paths (`fill-rule="evenodd"`, viewBox `0 0 615 631` inside `2000×2000` canvas).
- **Static Brand Assets (`public/` & `docs/assets/`)**:
  - [public/logo.svg](file:///home/dev/antigravity/Ownlyst-Studio-—-QuestPDF-&-Swiss-QR-for-Hisaabo/public/logo.svg) (`2000×2000` SVG; referenced by `<BrandMark />` and `<link rel="icon" type="image/svg+xml">`)
  - [public/logo.png](file:///home/dev/antigravity/Ownlyst-Studio-—-QuestPDF-&-Swiss-QR-for-Hisaabo/public/logo.png) (`512×512` / high-res PNG for `og:image`, PNG icon, and `apple-touch-icon`)
  - [public/favicon.ico](file:///home/dev/antigravity/Ownlyst-Studio-—-QuestPDF-&-Swiss-QR-for-Hisaabo/public/favicon.ico) (multi-resolution `16×16`, `32×32`, `48×48` Windows/browser tab icon)

---

## 2. Color System & Design Tokens

### Core Theme Tokens (`src/index.css` `@theme`)

| Token | Hex | Role |
|---|---|---|
| `--color-canvas` | `#F4F4F1` | Outer app shell background & body canvas |
| `--color-chrome` | `#FAFAF8` | Sidebar, table headers, modal headers, card inset strips |
| `--color-paper` | `#FFFFFF` | Primary cards, forms, active nav buttons, modals, A4 document sheet |
| `--color-ink` | `#111111` | Primary text, active tab borders, primary dark CTA (`#111111` hover `#262626`) |
| `--color-ink-muted` | `#525252` | Secondary copy, inactive nav labels, table headers, form labels |
| `--color-ink-subtle` | `#737373` | Captions, metadata hints, helper copy, inactive icons |
| `--color-hairline` | `#E2E2DC` | `1px` borders across cards, nav dividers, inputs, and table rules |
| `--color-swiss-red` | `#D92027` | Brand mark, active sidebar indicator, primary action fill, focus ring |
| `--color-swiss-red-hover` | `#B91C1C` | Primary CTA hover state & error banner text |

### Extended Surface & Semantic Colors (Component-Level)

| Hex | Usage |
|---|---|
| `#ECECE8` | Tab bar track container (`p-0.5 bg-[#ECECE8] border border-[#E2E2DC]`) and A4 backdrop (`studio-grid-bg`) |
| `#F0F0EC` | Hover background for inactive sidebar navigation buttons |
| `#EFEFEA` | Internal table row and list dividers (`divide-[#EFEFEA]`) |
| `#D4D4CE` | A4 sheet border & custom scrollbar thumb (`#A3A39D` on hover) |
| `#C8C8C0` | Breadcrumb `/` separator & inline middle-dot `·` separator |
| `#15803D` | Paid status, balanced double-entry indicator, valid GSTIN/UPI banner text |
| `#F0FDF4` / `#BBF7D0` / `#DCFCE7` | High-confidence CSV match background & UPI active banner border |
| `#B45309` | Partial payment status & balance-remaining indicator |
| `#FEF2F2` / `#FECACA` | Validation error banner background & border inside modals/forms |

---

## 3. Typography & Font Architecture

Ownlyst enforces a **single self-hosted web font** (`Sora`) across display, body, and data/code contexts so offline, mobile, and sandboxed environments never depend on third-party CDNs:

```css
@font-face {
  font-family: 'Sora';
  font-style: normal;
  font-weight: 400 700;
  font-display: swap;
  src: url('/fonts/sora-latin-wght-normal.woff2') format('woff2');
}
```

- **Font Tokens (`src/index.css`)**:
  - `--font-display`: `"Sora", -apple-system, BlinkMacSystemFont, sans-serif` (applied to `h1, h2, h3, h4` with `text-wrap: balance`)
  - `--font-sans`: `"Sora", -apple-system, BlinkMacSystemFont, sans-serif` (applied to `html`)
  - `--font-mono`: `"Sora", -apple-system, BlinkMacSystemFont, sans-serif` (paired with `.tabular-nums` -> `font-variant-numeric: tabular-nums` for amounts, GSTINs, dates, invoice numbers, and ledger columns)
- **Type Scale**:
  - **A4 Document Hero**: `28px`, `leading-none`, `font-bold`, `tracking-tight`
  - **Page View Heading (`h1`)**: `text-xl` (`20px`), `font-bold`, `tracking-tight`
  - **Card / Section Heading (`h2`)**: `text-sm` (`14px`) to `text-base` (`16px`), `font-semibold`
  - **Nav Parent Item**: `13px` (`text-[13px]`) desktop / `14px` (`text-sm`) mobile drawer, `font-medium`
  - **Nav Sub-Category Item**: `12px` (`text-[12px]`) desktop / `12px` (`text-xs`) mobile drawer; active item `font-semibold text-[#D92027]`
  - **Body / Controls / Table Cells**: `12px` (`text-xs`), `font-normal` / `font-medium`
  - **Micro Labels / Metadata**: `10px`–`11.5px` (`text-[10px]`, `text-[10.5px]`, `text-[11px]`)
- **Mobile iOS Input Zoom Prevention**:
  - `@media (max-width: 640px)`: `input, select, textarea { font-size: 16px !important; }` prevents automatic Safari viewport zooming on focus.

---

## 4. Information Architecture, Navigation & URL Map

Navigation in [src/App.tsx](file:///home/dev/antigravity/Ownlyst-Studio-—-QuestPDF-&-Swiss-QR-for-Hisaabo/src/App.tsx) follows a **two-level flat-routed hierarchy** with an accordion sidebar and flat, human-readable URLs.

### Primary Navigation & Sub-Categories

| Parent Group (Accordion) | Sub-Category Label | Canonical URL | Component File | Legacy / Alias URLs |
|---|---|---|---|---|
| **Invoice Studio** | `Invoice Form` | `/invoice` | `InvoiceFormInspector.tsx` + `A4DocumentCanvas.tsx` | `/`, `/studio`, `/invoice/form` |
| **Invoice Studio** | `QuestPDF Code` | `/code` | `QuestPdfCodeEditor.tsx` + `A4DocumentCanvas.tsx` | `/invoice/code`, `/invoice/questpdf` |
| **Invoice Studio** | `Express Bill` *(full-screen)* | `/express` | [ExpressBill.tsx](file:///home/dev/antigravity/Ownlyst-Studio-—-QuestPDF-&-Swiss-QR-for-Hisaabo/src/components/ExpressBill.tsx) | `/free`, `/invoice/express` |
| **Vault & Payments** | `Vault` | `/vault` | [Vault.tsx](file:///home/dev/antigravity/Ownlyst-Studio-—-QuestPDF-&-Swiss-QR-for-Hisaabo/src/components/Vault.tsx) | — |
| **Vault & Payments** | `Ledger` | `/ledger` | [Ledger.tsx](file:///home/dev/antigravity/Ownlyst-Studio-—-QuestPDF-&-Swiss-QR-for-Hisaabo/src/components/Ledger.tsx) | `/vault/ledger` |
| **Vault & Payments** | `Schedules` | `/schedules` | `Vault.tsx` (`subTab="schedules"`) | `/vault/schedules` |
| **Vault & Payments** | `Reconcile` | `/reconcile` | `Vault.tsx` -> [BankReconcilePanel.tsx](file:///home/dev/antigravity/Ownlyst-Studio-—-QuestPDF-&-Swiss-QR-for-Hisaabo/src/components/BankReconcilePanel.tsx) | `/vault/reconcile` |
| **Vault & Payments** | `Expenses` | `/expenses` | `Vault.tsx` -> [QuickExpenseDrawer.tsx](file:///home/dev/antigravity/Ownlyst-Studio-—-QuestPDF-&-Swiss-QR-for-Hisaabo/src/components/QuickExpenseDrawer.tsx) | `/vault/expenses` |
| **Parties & GST** | `Parties` | `/parties` | [Parties.tsx](file:///home/dev/antigravity/Ownlyst-Studio-—-QuestPDF-&-Swiss-QR-for-Hisaabo/src/components/Parties.tsx) | `/parties/list` |
| **Parties & GST** | `GSTR-1/3B` | `/gst` | `Parties.tsx` (`subTab="gst"`) | `/parties/gst`, `/parties/gstr` |
| **Items & HSN/SAC** | `Products` | `/products` | [Items.tsx](file:///home/dev/antigravity/Ownlyst-Studio-—-QuestPDF-&-Swiss-QR-for-Hisaabo/src/components/Items.tsx) | `/items`, `/items/products` |
| **Items & HSN/SAC** | `Services` | `/services` | `Items.tsx` (`catFilter="Service"`) | `/items/services` |
| **Items & HSN/SAC** | `Expenses` | `/item-expenses` | `Items.tsx` (`catFilter="Expense"`) | `/items/expenses` |
| **Items & HSN/SAC** | `HSN / SAC Codes` | `/hsn` | `Items.tsx` (`tab="hsn"`) | `/items/hsn` |
| **Reports & Alerts** | *(Leaf view)* | `/reports` | [Reports.tsx](file:///home/dev/antigravity/Ownlyst-Studio-—-QuestPDF-&-Swiss-QR-for-Hisaabo/src/components/Reports.tsx) | — |
| **Profile & Hisaabo** | `Business Profile` | `/profile` | [Profile.tsx](file:///home/dev/antigravity/Ownlyst-Studio-—-QuestPDF-&-Swiss-QR-for-Hisaabo/src/components/Profile.tsx) | `/settings` |
| **Profile & Hisaabo** | `Receive & Sync QR` | `/receive` | [ReceiveSync.tsx](file:///home/dev/antigravity/Ownlyst-Studio-—-QuestPDF-&-Swiss-QR-for-Hisaabo/src/components/ReceiveSync.tsx) | `/reverse`, `/scan` |
| *(Standalone)* | Public Shared Invoice | `?share=...` / `#share=...` | [SharedInvoice.tsx](file:///home/dev/antigravity/Ownlyst-Studio-—-QuestPDF-&-Swiss-QR-for-Hisaabo/src/components/SharedInvoice.tsx) | — |

### Accordion & Drawer Mechanics
- **Single-Open Accordion**: Clicking a parent item with sub-categories sets `expandedNavGroups` exclusively (`{ [item.id]: !prev[item.id] }`), expanding its nested tree while collapsing other groups; clicking an open parent shrinks it shut.
- **Chevron Indicators**: Expandable parents render `ChevronDown` when open and `ChevronRight` when collapsed (`w-3.5 h-3.5 text-[#737373]`).
- **Indented Tree Guide**: Sub-categories sit inside `ml-5 pl-2.5 mt-0.5 mb-1 border-l border-[#E2E2DC] space-y-0.5`.
- **Desktop vs Mobile Switching**: Clicking a sub-category updates URL via `history.pushState` / `replaceState`, syncs `popstate` + `hashchange`, and closes the mobile drawer (`setMobileNavOpen(false)`). Clicking a parent with children inside the mobile drawer toggles the accordion without closing the drawer prematurely.

---

## 5. Layout Shell, Grid & Responsive Breakpoints

### Desktop App Shell (`lg:` ≥ `1024px`)
- **Viewport Lock**: `h-dvh w-screen overflow-hidden flex bg-[#F4F4F1] text-[#111111]`
- **Left Sidebar**: `hidden lg:flex lg:w-[240px] shrink-0 flex-col bg-[#FAFAF8] border-r border-[#E2E2DC]`
  - Top Brand Header: `h-14 px-5 border-b border-[#E2E2DC]`
  - Middle Scrollable Accordion Nav: `flex-1 p-3 space-y-1 overflow-y-auto`
  - Bottom Workspace Footer: `p-4 border-t border-[#E2E2DC] text-[11px] text-[#737373]` with live tabular summary (`{vaultEntries.length} vault · {schedules.length} schedules · {hsnCodes.length} HSN`)
- **Top Application Header**: `h-12 lg:h-14 px-3 sm:px-5 bg-white border-b border-[#E2E2DC] flex items-center justify-between`
  - Left: Mobile hamburger (`lg:hidden min-w-[44px] min-h-[44px]`) + `Ownlyst / {currentNav.breadcrumb}`
  - Right: Primary `Export PDF` button (`bg-[#D92027] hover:bg-[#B91C1C] min-h-[40px]`)

### Mobile Navigation Architecture (`< 1024px`)
- **Slide-Over Drawer (`mobileNavOpen`)**: `w-[260px] bg-[#FAFAF8] border-r border-[#E2E2DC]` over `bg-[#111111]/40` backdrop; `min-h-[44px]` parent items and `min-h-[36px]` sub-items.
- **Fixed Bottom Bar (`lg:hidden`)**: `fixed bottom-0 inset-x-0 z-40 h-14 bg-white border-t border-[#E2E2DC] grid grid-cols-5` displaying the 5 `mobilePrimary` groups (`Studio`, `Vault`, `Parties`, `Items`, `Settings`) with `10px` labels and `w-4 h-4` icons.
- **Mobile Sub-Tab De-duplication**: Horizontal desktop tab switchers in `Vault.tsx`, `Parties.tsx`, and `Items.tsx` use `hidden lg:flex` so mobile users navigate via the drawer accordion without duplicate tab strips.
- **Studio Pane Switcher (`< xl`, `< 1280px`)**: `xl:hidden` 2-button toggle switching between `Edit Form & QuestPDF` and `Live A4 & QR Preview`.

### Content Container Widths
- **Studio Split Workspace**: `xl:grid xl:grid-cols-[460px_1fr]` (`460px` scrollable editor pane + flexible A4 preview canvas).
- **Operational Pages**:
  - `Profile.tsx`: `max-w-[1160px]` (`grid-cols-1 lg:grid-cols-12`, `7/5` split + `lg:col-span-12` full-width numbering grid)
  - `Items.tsx`: `max-w-[1280px]`
  - `Vault.tsx`, `Ledger.tsx`, `Parties.tsx`, `Reports.tsx`, `ReceiveSync.tsx`: `max-w-[1320px]` (or `max-w-[1280px]` in `Vault.tsx`) with `p-4 sm:p-6 pb-24 lg:pb-6`.

---

## 6. Component Specifications

### Navigation & Header Controls
- **Sub-Tab Switcher Track (Desktop)**: `hidden lg:flex items-center gap-1 p-0.5 bg-[#ECECE8] border border-[#E2E2DC]`; active tab `bg-white text-[#111111]`, inactive `text-[#525252]`.
- **Page Header Pattern**: `flex items-end justify-between gap-4 flex-wrap pb-4 border-b border-[#E2E2DC]` pairing `h1` + muted `text-sm text-[#525252]` subtitle on the left with action controls/tab track on the right.

### Forms, Selects & Pickers
- **Standard Input**: `bg-white border border-[#E2E2DC] focus:border-[#111111] px-2.5 py-2 text-xs focus:outline-none` (or `border-[#D92027]` on validation error).
- **Single-Line Truncating Selects** (e.g., HSN/SAC picker in `Items.tsx`): Fixed height `h-10` with `truncate` and capped `<option>` descriptions (`≤ 28 chars + …`) to prevent multi-line text clipping.
- **Shared Form Primitives (`src/components/shared/`)**:
  - `DateInputWithPicker.tsx`: Structured ISO date field with accessible calendar trigger.
  - `InvoiceTotalsSummary.tsx`: Subtotal, GST split (`CGST`/`SGST`/`IGST`), TDS deduction, net payable, and `tabular-nums` alignment.
  - `DoubleEntryMirrorCards.tsx`: Side-by-side Sender (AR) vs Recipient (AP) balanced journal debit/credit tables.

### Studio Editor (`InvoiceFormInspector.tsx` & `QuestPdfCodeEditor.tsx`)
- **Document Type Pill Strip**: Compact `min-h-[32px] text-[11px]` buttons for `Invoice`, `Quote`, `PO`, `Proforma`, `Credit Note` + `More…` dropdown (`Delivery Challan`, `Debit Note`, `Sales Return`, `Purchase Return`), paired with contextual one-click workflow actions (`Convert to Tax Invoice`, `Issue Credit Note`) and a counterparty mirror indicator.
- **Sequence Numbering**: Driven by `BusinessProfile.documentNumbering` in `Profile.tsx` using Hisaabo's `${PREFIX}-${counter.padStart(5, '0')}` format (editable prefix + next `#` per document category, auto-incremented on Vault save).

### Vault, Reconciler, Schedules & Profile Panels
- **Vault Table (`Vault.tsx`)**: Clean 5-column layout (`Invoice · Status`, `Ledger Side`, `Counterparty`, `Due Date`, `Amount`) with clickable invoice numbers opening Studio, inline payment drawer (`colSpan={5}`), and global `Export` / `CA Handoff (.zip)` / `Import CSV` / `Restore` actions in the header.
- **Bank CSV Reconciler (`BankReconcilePanel.tsx`) & Expenses (`QuickExpenseDrawer.tsx`)**: Rendered inside the primary page container for uniform edge alignment, highlighting high-confidence matches in `bg-[#F0FDF4] border-[#DCFCE7]`.
- **Recurring Schedules (`Vault.tsx`)**: Divided list rows (`p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4`) with status color coding (`#15803D` Active vs `#737373` Paused).

### Modals, Drawers & Notifications
- **Modal Backdrop & Container** (`ProtectShareModal.tsx`, `CaHandoffModal.tsx`): `fixed inset-0 z-50 bg-[#111111]/45 flex items-end sm:items-center justify-center sm:p-4` (`max-h-[92dvh] shadow-xl pb-safe`), bottom-sheet presentation on mobile and centered dialog on `sm:`+, closed via backdrop click, close button, or Escape (`useDismissableLayer`).
- **Toast Notification (`App.tsx`)**: `fixed bottom-16 lg:bottom-5 right-4 lg:right-5 z-50 bg-[#111111] text-white px-4 py-2.5 text-xs font-medium shadow-lg border border-[#262626]`, auto-dismissed after `3200ms`.

---

## 7. A4 Document Canvas, Print Surface & QR Code Design

Implemented in [src/components/A4DocumentCanvas.tsx](file:///home/dev/antigravity/Ownlyst-Studio-—-QuestPDF-&-Swiss-QR-for-Hisaabo/src/components/A4DocumentCanvas.tsx), [src/plugins/swissqr/svg.ts](file:///home/dev/antigravity/Ownlyst-Studio-—-QuestPDF-&-Swiss-QR-for-Hisaabo/src/plugins/swissqr/svg.ts), and [src/plugins/swissqr/raster-web.ts](file:///home/dev/antigravity/Ownlyst-Studio-—-QuestPDF-&-Swiss-QR-for-Hisaabo/src/plugins/swissqr/raster-web.ts):

- **Canvas Backdrop**: `.studio-grid-bg` (`#ECECE8` with `1px` `rgba(17,17,17,0.045)` grid every `24px`).
- **A4 Paper Dimensions**: Fixed `794px × 1123px` (96 DPI A4 equivalent) scaled with CSS `transform: scale(${zoom})` (`transformOrigin: top left`); defaults to `0.4` on `< 640px` and `0.74` on desktop, adjustable from `36%` to `115%`.
- **Paper Elevation**: `bg-white border border-[#D4D4CE] shadow-[0_14px_40px_rgba(17,17,17,0.08)]`.
- **Accent Bar & Header**: Top `4px` full-width rule colored by `ast.config.accentColor` (swatches: Swiss Red `#D92027`, Carbon Black `#111111`, Cobalt Slate `#1D4ED8`, Forest Pine `#15803D`).
- **Swiss-Style Bottom Payment Slip (`105mm` = `397px`)**:
  - Top horizontal dashed separator `.swiss-perforation-h` (`1px dashed #111111`)
  - Left Receipt column `234px` separated by vertical dashed `.swiss-perforation-v` (`1px dashed #111111`)
  - Payment Part displays `174px × 174px` QR matrix + `Amount` (`tabular-nums`), payee (`UPI` VPA & GSTIN), recipient, and INR amount-in-words.
- **QR Code Center Emblem**:
  - `boxSize = 0.165 × totalSize`, white quiet frame + `#EB0000` square (`innerSize = 0.82 × boxSize`) + Ownlyst white interlocking chevron logo (`pad = 0.125 × innerSize`).
  - Uses error-correction fallback (`H` -> `M` -> `L`); omits center emblem automatically at Level `L` (7% recovery) to guarantee scannability.
- **Print Stylesheet (`@media print`)**: Hides chrome and isolates `#a4-print-surface` at exact physical `210mm × 297mm` with `box-shadow: none !important`.

---

## 8. Accessibility, Focus & Engineering Quality Gates

- **Focus Ring**: Global `:focus-visible` rule applies `outline: 2px solid #D92027; outline-offset: 2px;` across interactive controls.
- **ARIA Semantics**: `aria-current="page"` on active nav items, `aria-expanded` on accordion parents and action menus, `aria-pressed` on toggle tabs, `role="dialog"` + `aria-modal="true"` on drawers/modals, `role="status"` on toasts.
- **Automated Verification (`package.json`)**:
  - `pnpm fonts:check` (`scripts/check-fonts.mjs`) enforces that `public/fonts/sora-latin-wght-normal.woff2` exists with valid `wOF2` header bytes, `index.html` loads zero external Google Fonts, `src/index.css` declares `@font-face` for `Sora`, and `dist/client/fonts/sora-latin-wght-normal.woff2` is emitted on build.
  - `pnpm preflight` runs `oxlint --deny-warnings`, `tsc --noEmit`, `vite build`, `tsup`, `pnpm fonts:check`, `node --test`, `licenses:check`, and `security:scan`.
