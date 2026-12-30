# Design System 2.0 — Yuvanika Studio Revamp

**Version:** 2.0  
**Status:** Implemented & Verified  
**Brand Positioning:** Yuvanika Studio — We Make Brands Impossible to Ignore.

---

## 1. Light Mode Colour Palette (Default)
- **Main Background (`--bg-canvas`):** `#FFFFFF`
- **Secondary Background (`--bg-subtle`):** `#F7F8F5`
- **Card Background (`--bg-surface`):** `#FFFFFF`
- **Primary Text (`--text-primary`):** `#17191C`
- **Secondary Text (`--text-secondary`):** `#62666D`
- **Muted Text (`--text-muted`):** `#8E9299`
- **Accent (`--brand-accent`):** `#A6D936` (Lime)
- **Border Subtlety (`--border-subtle`):** `#E7E9E5`
- **Border Strong (`--border-strong`):** `#D1D5CD`

---

## 2. Dark Mode Colour Palette
- **Main Background (`--bg-canvas`):** `#0B0D10`
- **Secondary Background (`--bg-subtle`):** `#12151A`
- **Card Background (`--bg-surface`):** `#171B21`
- **Primary Text (`--text-primary`):** `#F5F5F0`
- **Secondary Text (`--text-secondary`):** `#A1A1AA`
- **Muted Text (`--text-muted`):** `#71717A`
- **Accent (`--brand-accent`):** `#C6F45B` (Lime)
- **Border Subtlety (`--border-subtle`):** `#292E35`
- **Border Strong (`--border-strong`):** `#3F4652`

---

## 3. Typography
- **Headings (`.font-display`):** Space Grotesk (tight letter-spacing, authoritative weight).
- **Body (`.font-sans`):** Inter (optimized legibility, antialiased).
- **Monospace (`.font-mono-code`):** JetBrains Mono (technical specifications, prices, reference codes).

---

## 4. Spacing & Containers
- **Agency Container (`.agency-container`):** Responsive maximum width (`80rem`) with fluid horizontal padding (`1rem` to `2rem`).
- **Agency Section (`.agency-section`):** Vertical padding rhythm (`3.5rem` to `4.5rem`).

---

## 5. Buttons
- **Primary:** Accent lime background (`#A6D936` / `#C6F45B`) with dark text, high-impact interactive state.
- **Dark:** Primary text background with canvas text color.
- **Secondary:** Surface background with subtle border and text color.
- **Ghost:** Transparent background with secondary text and hover states.

---

## 6. Cards (`.sleek-card`)
- Surface background (`--bg-surface`), border subtlety (`--border-subtle`), and soft shadow elevation. Theme-aware and adapts instantly when switching modes.

---

## 7. Navigation
- Sticky header with backdrop blur, brand lockup, primary service dropdowns, page links, and the reusable `ThemeToggle` component.

---

## 8. Theme Switching & Persistence
- **Default Behavior:** Light Mode is strictly the default for first-time visitors, ignoring operating system dark preferences.
- **Persistence:** User selections are stored in `localStorage` (`yuvanika_theme`) and applied synchronously via an inline script in `layout.tsx` to prevent hydration flashes.

---

## 9. Animation & Motion Rules
- Subtle reveal animations, gentle hover elevations, and smooth theme color transitions (`0.25s ease`).
- Respects `prefers-reduced-motion`.

---

## 10. Responsive Breakpoints
- Mobile-first breakpoints (`sm`: 640px, `md`: 768px, `lg`: 1024px, `xl`: 1280px) ensuring flawless mobile navigation drawers and tablet/desktop grids.
