# LiveJobs Pro - Comprehensive UI/UX Design Specification & Prompt

Use this hyper-detailed prompt to instruct an AI or developer to build the exact "LiveJobs Pro" interface. Every margin, padding, shadow, gradient, and behavior is specified.

---

## 1. Global Theming & Architecture
- **Color Palette:**
  - **Background (Main App):** `#F3F4F6` (Light grayish-blue)
  - **Sidebar Background:** `#111317` (Deep dark gray/black)
  - **Text (Headings):** `#111317` (Near black)
  - **Text (Muted/Secondary):** `#6B7280` (Medium gray)
  - **Accents:** 
    - Purple: `#7C3AED`
    - Blue: `#3B82F6`
    - Green: `#10B981`
    - Orange: `#F97316`
    - Lime (Pro Banner): `#C4F135`
- **Typography:** Google Fonts "Inter" (Weights: 400, 500, 600, 700, 800, 900).
- **Layout:** CSS Flexbox/Grid. A fixed `250px` sidebar on the left, and a `1fr` scrollable main content area on the right.

---

## 2. Left Sidebar (Dark Neo-Brutalism)
- **Container:** `width: 250px`, `height: 100vh`, `position: sticky`, `top: 0`. Background: `#111317`. Border-right: `1px solid rgba(255,255,255,0.05)`. Padding: `24px 16px`.
- **Logo Area:** Flex row. An icon box (blue rounded square `rx="2"`) with white "LJ" text inside. Next to it, `<h1>LiveJobs Pro</h1>` in font-size `18px`, `font-weight: 800`, color `#FFF`.
- **Navigation Menu:** Flex column with `gap: 6px`. 
  - Each link (`<a>` or `<button>`): `padding: 11px 16px`, `border-radius: 12px`, `font-size: 13.5px`, `font-weight: 600`.
  - Default State: Text color `#9CA3AF`, transparent background. Icon on the left.
  - Hover State: Text color `#F3F4F6`, background `rgba(255,255,255,0.04)`.
  - Active State ("Dashboard"): Text color `#111317`, background `#FFFFFF`, shadow `0 4px 12px rgba(0,0,0,0.05)`.
- **"LIVE" Badge:** Inside the active Dashboard link on the far right, a tiny pill: `background: #C4F135`, `color: #111317`, `font-size: 10px`, `font-weight: 700`, `padding: 2px 7px`, `border-radius: 6px`.
- **Pro Upgrade Banner:** Pushed to the bottom (`margin-top: auto`). Background: `#C4F135`. `padding: 16px`, `border-radius: 16px`. Contains "UPGRADE TO PRO" (`font-size: 13.5px`, `font-weight: 800`), a tiny description, and an "Upgrade Now" dark button (`background: #111317`, `color: #C4F135`, `border-radius: 8px`).

---

## 3. Top Header & Glass Action Buttons
- **Container:** Flex row, `justify-content: space-between`, `align-items: flex-end`, `padding: 24px 32px 0`.
- **Left Side (Titles):** 
  - Main Title: "Jobs Dashboard" (`font-size: 28px`, `font-weight: 900`, `letter-spacing: -0.03em`, color `#111317`).
  - Subtitle: "Take control of your job search today!" (`font-size: 13px`, color `#6B7280`).
- **Right Side (Buttons):** Flex row, `gap: 10px`.
  - **Glass Action Buttons:** Used for "15 June, 2026" (with calendar icon) and "Today" (with caret down icon). 
  - **Button CSS:** `background: #FFFFFF`, `border: 1px solid rgba(0,0,0,0.04)`, `border-radius: 10px`, `padding: 8px 14px`, `box-shadow: 0 2px 10px rgba(0,0,0,0.03)`. Hover: `transform: translateY(-1px)`, increase shadow.

---

## 4. Domain Navigation Pills (Glassmorphism)
- **Container:** Horizontal scrolling row (`overflow-x: auto`), hidden scrollbar. `padding: 20px 32px 0`.
- **Nav Wrapper:** `display: inline-flex`, `gap: 12px`, `padding: 8px 12px`, `background: #FFFFFF`, `border-radius: 16px`, `box-shadow: 0 4px 20px rgba(0,0,0,0.02)`, `border: 1px solid rgba(0,0,0,0.03)`.
- **Default Pill:** `padding: 10px 20px`, `font-size: 14px`, `font-weight: 700`, `border-radius: 12px`, `color: #6B7280`. Background transparent.
- **Active Pill (e.g., AI / ML):** `background: rgba(124, 58, 237, 0.08)`, `border: 1px solid #7C3AED`, `color: #7C3AED`, `box-shadow: 0 4px 12px rgba(124, 58, 237, 0.15)`.

---

## 5. KPI Metrics Row (The 3 Colored Glass Cards)
- **Container:** Flex row, 3 equal columns (`flex: 1`), `gap: 16px`, `padding: 20px 32px 0`.
- **Base Card CSS:** `background: #FFFFFF`, `border-radius: 20px`, `padding: 24px`, `position: relative`, `overflow: hidden`, `box-shadow: 0 8px 30px rgba(0,0,0,0.04)`.
- **Card 1 (Active Roles - Blue):**
  - **Border & Gradient:** `border: 1px solid rgba(96,165,250,0.3)`, `background: linear-gradient(180deg, #fff 0%, rgba(96,165,250,0.05) 100%)`.
  - **Top-Right Icon Box:** Absolute positioned at `top: 24px`, `right: 24px`. `width: 48px`, `height: 48px`, `border-radius: 14px`, `box-shadow: 0 8px 20px rgba(0,0,0,0.08)`, `background: #fff`. Blue Lightning SVG icon centered inside.
  - **Text:** Title "ACTIVE ROLES" (`12px`, `800`, uppercase, `#6B7280`). Large Value "4" (`48px`, `800`, `#3B82F6`). Subtext "↑ 12% vs last week".
  - **Sparkline Chart:** Absolute positioned at `bottom: 20px`, `right: 20px`. A blue SVG curved path `path d="..."` simulating a small graph, ending in a blue dot.
- **Card 2 (Saved Openings - Orange):**
  - **Border & Gradient:** `border: 1px solid rgba(251,146,60,0.3)`, `background: linear-gradient(180deg, #fff 0%, rgba(251,146,60,0.05) 100%)`.
  - **Top-Right Icon Box:** Same geometry as Card 1, but with an Orange Bookmark SVG.
  - **Text:** Large Value "1" (`#F97316`).
- **Card 3 (Wellness Match Index - Green):**
  - **Border & Gradient:** `border: 1px solid rgba(52,211,153,0.3)`, `background: linear-gradient(180deg, #fff 0%, rgba(52,211,153,0.05) 100%)`.
  - **Top-Right Icon Box:** Green Activity/Pulse SVG.
  - **Text:** Large Value "92%" (`#10B981`).
  - **Dot Matrix Decorator:** A `display: grid` of 5x5 tiny dots (25 total). Some dots are solid green, others are `rgba(48,209,88,0.15)` to simulate an abstract wellness meter.

---

## 6. Job Statistics Overview (Massive Analytics Card)
- **Container Card:** `background: linear-gradient(180deg, #ffffff 0%, rgba(124, 58, 237, 0.03) 100%)`, `border-radius: 24px`, `padding: 32px`, `border: 1px solid rgba(124, 58, 237, 0.2)`, `box-shadow: 0 12px 40px rgba(124, 58, 237, 0.08)`.
- **Header:** "JOB STATISTICS OVERVIEW" (`font-size: 13px`, `font-weight: 800`, uppercase, `#7C3AED`). Next to it, a "Monthly" dropdown button.
- **Top Metrics Row:** 3 floating boxes (`background: #fff`, `border-radius: 12px`, `padding: 16px 20px`, shadow). Inside each:
  - Box 1: Green rounded icon box (`#10B981`), Briefcase SVG. Text: "2.6k Aggregated Jobs".
  - Box 2: Purple rounded icon box (`#8B5CF6`), Shield SVG. Text: "1.2k Verified Posts".
  - Box 3: Blue rounded icon box (`#3B82F6`), Bookmark SVG. Text: "500 Saved Reviews".
- **Stacked Bar Chart:**
  - A flex row of 7 columns (Jun through Dec).
  - **Grid Lines:** Absolute positioned dashed horizontal lines behind the chart bars.
  - **Bar Columns:** `height: 200px`, `flex-direction: column`, `justify-content: flex-end`, `gap: 4px`.
  - **Segments:** Each bar is made of 3 stacked `div`s (`width: 40px`, `border-radius: 6px`).
    - Top segment: Green gradient (`#84CC16` to `#65A30D`).
    - Middle segment: Purple gradient (`#A855F7` to `#7E22CE`).
    - Bottom segment: Blue gradient (`#60A5FA` to `#2563EB`).
  - **X-Axis Labels:** Text below each column ("Jun", "Jul", etc.) in `font-size: 12px`, `#6B7280`.

---

## 7. The Job Listing Grid & Job Cards
- **Grid Layout:** `display: grid`, `grid-template-columns: repeat(3, 1fr)`, `gap: 20px`.
- **Card Container:** `background: #FFFFFF`, `border-radius: 20px`, `padding: 24px`, `position: relative`, `box-shadow: 0 4px 20px rgba(0,0,0,0.03)`. Hover effect: `transform: translateY(-4px)`, increase shadow to `0 12px 30px rgba(0,0,0,0.08)`. Transition `0.3s ease`.
- **Top Header Area:**
  - **Company Logo:** A floating square box pulled up slightly outside the card (`margin-top: -12px`). `width: 48px`, `height: 48px`, `border-radius: 12px`, `box-shadow: 0 4px 12px rgba(0,0,0,0.08)`, `background: #fff`.
  - **Company Name & Badge:** Next to the logo, text in `font-size: 13.5px`. A small "Verified" badge (Green checkmark, light green background, rounded borders).
  - **Bookmark Button:** Absolute positioned top right (`top: 24px`, `right: 24px`). Circular white button, soft shadow, icon inside.
- **Card Body:**
  - **Job Title:** `font-size: 18px`, `font-weight: 800`, `line-height: 1.3`, color `#111317`.
  - **Location:** `font-size: 12px`, color `#6B7280`, accompanied by a Map Pin SVG.
  - **Description:** `font-size: 13px`, `line-height: 1.5`, color `#4B5563`, clamped to 3 lines (`-webkit-line-clamp: 3`).
- **Tags Area:** Flex row wrapped. Tags like "Full-time", "Senior" inside rounded pills (`border-radius: 8px`, `font-size: 11px`, `padding: 4px 10px`). Example style for Senior: Orange text, faint orange background.
- **Card Footer:**
  - Flex row, `justify-content: space-between`, `align-items: center`, `border-top: 1px dashed rgba(0,0,0,0.08)`, `padding-top: 16px`.
  - **Posted Time:** "Posted 2 days ago" (`font-size: 11.5px`, `#9CA3AF`).
  - **Apply Button:** `background: linear-gradient(135deg, #60A5FA, #D8B4FE)`, `color: #000`, `font-weight: 800`, `padding: 10px 18px`, `border-radius: 12px`. Hover: `box-shadow: 0 4px 14px rgba(216,180,254,0.4)`.

---

## 8. Data Fetching / Loader Overlay
- When the API is fetching jobs, cover the main content area (or the entire screen) with an overlay.
- **Overlay CSS:** `position: fixed`, `top: 0`, `left: 0`, `width: 100%`, `height: 100%`, `background: rgba(255,255,255,0.4)`, `backdrop-filter: blur(4px)`, `z-index: 9999`, `display: flex`, `align-items: center`, `justify-content: center`.
- **Spinner CSS:** `width: 50px`, `height: 50px`, `border: 4px solid rgba(124, 58, 237, 0.2)`, `border-top-color: #7C3AED`, `border-radius: 50%`. Animation: `spin 1s linear infinite`.
