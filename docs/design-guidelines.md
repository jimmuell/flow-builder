Design Guidelines: Visual Flow Builder
Design Approach
Pattern: Design System-Based (Linear/Notion/Figma-inspired productivity tool)

Core Principles: Clarity over decoration • Spatial efficiency • Consistent patterns • Progressive disclosure

Typography
Font: Inter (Google Fonts) → system fallback

Headers: 600 weight, -0.02em tracking
Page titles: text-2xl (24px)
Sections: text-lg (18px)
Cards: text-base (16px)
Body: 400-500 weight
Primary: text-sm (14px)
Secondary: text-xs (12px)
Buttons: text-sm (14px), 500 weight
Monospace: 'Roboto Mono' for node IDs/technical data
Hierarchy: Use weight (400/500/600) over size • Line-height: 1.5 body, 1.2 headings • Tighten tracking for large text

Layout & Spacing
Standard Units: 2, 4, 8, 12, 16, 24 (Tailwind)

Micro: gap-2, p-2 (8px) - tight groups, icon-text
Standard: gap-4, p-4 (16px) - component padding, forms
Section: gap-8, py-8 (32px) - component separation
Page: p-12, py-16 (48-64px) - major breaks
Containers:

Canvas: Fixed sidebars (320px) + flex center
Dashboard: max-w-7xl mx-auto px-8
Panels: Sidebar 320px, Inspector 360px, Properties 280px
Forms: Single column, max-w-md
Components
Top Navigation (h-16, fixed)
Logo (left, w-32) • Breadcrumbs (center-left, text-sm)
Actions (right, gap-3): Save/Preview/Publish buttons
Profile (far right, w-10 h-10 rounded-full) • border-b
Sidebar Navigation (w-64)
Items: px-4 py-2.5, rounded-lg, gap-3 icon-text
Headers: px-4 py-2, text-xs uppercase tracking-wide
Collapsible sections with chevrons
Canvas Layout
Left toolbar: w-20, icon-only, vertical stack
Main canvas: flex-1, dotted grid background
Right panel: w-80, collapsible inspector
Bottom: h-12, zoom controls + minimap
Flow Card
rounded-xl p-6 border hover:elevation
├─ Header: flex justify-between mb-4
│  ├─ Title: text-lg font-semibold truncate
│  └─ Menu: w-8 h-8 icon button
├─ Metadata: flex gap-4 text-xs (dates, step count)
├─ Stats: grid grid-cols-3 gap-4 mt-4 (views, submissions, completion)
└─ Actions: mt-6 flex gap-2 (edit, duplicate, preview)
Empty State
max-w-md mx-auto text-center py-24
├─ Icon: w-24 h-24 mb-6 (Heroicons)
├─ Heading: text-xl font-semibold mb-2
├─ Description: text-sm mb-8
└─ CTA: rounded-lg px-6 py-3
Node Card (w-80, rounded-lg, border-2)
├─ Header: h-12 px-4 (icon + label, drag handle, menu)
├─ Content: p-4
│  ├─ Question: text-base font-medium mb-2
│  ├─ Type: text-xs
│  └─ Options preview
└─ Ports: w-4 h-4 rounded-full (top input, bottom outputs)
Node Types:

Start: Rounded-full (w-48 h-16)
Form: Standard card, type-specific icons
Logic: Diamond shape, centered condition
End: Rounded, success messaging
Connections: 2px bezier curves • 3px on hover • Animated flow in preview

Toolbar Panels
Left (Node palette): gap-2 grid, items w-16 h-16, icon w-8 h-8, label text-xs

Right (Properties): Sticky sections • space-y-4 form groups • flex flex-col gap-1.5 label-input pairs

Form Elements
Input: h-10 px-3 rounded-lg border focus:ring Select: h-10 appearance-none pr-10 (chevron right) Toggle: w-11 h-6 rounded-full, inner w-5 h-5, 200ms transition Multi-option: Draggable items (flex gap-2 p-3 rounded-lg) + add button (dashed border)

States:

Error: border-red, text-red-600 helper
Labels: text-sm font-medium, space-y-1.5
Preview Mode
max-w-2xl mx-auto py-16
└─ Card: rounded-2xl p-8 shadow-2xl
   ├─ Progress bar (top)
   ├─ Question: text-2xl font-semibold mb-8
   ├─ Description: text-base mb-6
   ├─ Input area (matches form styling)
   └─ Navigation: w-full h-12 buttons
Modals & Overlays
Modal:

Backdrop: fixed inset-0 backdrop-blur-sm
Container: max-w-lg mx-auto mt-24 rounded-xl p-6
Header: text-lg font-semibold, close w-8 h-8
Footer: flex justify-end gap-3 mt-6
Context Menu: min-w-48 rounded-lg p-2 shadow-xl • Items px-3 py-2 rounded-md (w-4 h-4 icon + text-sm)

Tooltip: px-3 py-1.5 rounded-md text-xs • 200ms delay • positioned with arrow

Icons (Heroicons outline)
Sizes: w-4 h-4 (inline/compact) • w-5 h-5 (default) • w-6 h-6 (toolbar) • w-8 h-8 (primary)

Common: ChevronRight/Down, Bars3, XMark, PlusCircle, TrashIcon, PencilSquare, DocumentDuplicate, RectangleGroup, QuestionMarkCircle, CheckCircle, EyeIcon, PlayIcon, CloudArrowUp, Cog6Tooth

Interactions
Drag: cursor-grab • active: cursor-grabbing • drop zones: dashed border • ghost: 50% opacity

Hover: Cards scale-[1.02] + shadow • Buttons opacity-90 • Text underline

Loading: Spinner w-5 h-5 animate-spin • Skeleton pulse • Progress h-1 rounded-full

Focus: focus:ring-2 focus:ring-offset-2 • No default outline • Visible keyboard indicators

Responsive (Mobile → Tablet md:768 → Desktop lg:1024 → Large xl:1280)
Breakpoints:

Mobile: Stack panels, collapsible sidebars
Tablet: 2-col grid, canvas with bottom panel
Desktop: 3-panel layout, multi-col grids
Large: Wider containers, comfortable spacing
Canvas: Mobile view-only • Tablet bottom toolbar + overlay panel • Desktop full-featured

Grid: grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4

Animation
Use sparingly - Only when aiding understanding

Allowed:

Panel slide: 200ms ease
Connection draw: Animated bezier on create
Modal fade: 150ms opacity + scale
Preview steps: 300ms slide
Avoid: Continuous animations (except spinners), parallax, decorative motion, auto-play

Accessibility
Keyboard:

All interactive: Focusable with visible rings
Canvas: Arrow keys between nodes
Modals: Focus trap, ESC close
Shortcuts: Ctrl/Cmd+S (save), Ctrl/Cmd+Z (undo)
Screen Readers:

Semantic HTML: nav, main, aside, article
ARIA labels for icon-only buttons
Roles: dialog, menuitem
Live regions: aria-live="polite"
Forms:

Label-input: for/id matching
Required: aria-required="true"
Errors: aria-describedby
No placeholder-only labels
Images
No hero images - Productivity tool only

Allowed: Icon library assets • Simple line-art empty states • Circular avatars (40x40px)

Screenshots (onboarding only): Bordered, rounded-lg, shadow within modals/empty states