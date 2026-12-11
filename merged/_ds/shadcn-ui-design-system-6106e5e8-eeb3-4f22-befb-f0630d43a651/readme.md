# shadcn/ui Design System

A design system recreated from **shadcn/ui**, the open-source (MIT) collection of copy-paste React components ("The Foundation for your Design System"). It's built on Radix UI / Base UI primitives and Tailwind CSS v4, and ships through a CLI and registry (`pnpm dlx shadcn@latest add button`). The canonical style here is **new-york-v4** with the **neutral** base color, which is what ui.shadcn.com itself uses.

## Sources
- Codebase: `ui-main/` (a local mount of github.com/shadcn-ui/ui). Main paths used:
  - `apps/v4/app/globals.css` for tokens (light and `.dark`), the radius scale and utilities
  - `apps/v4/registry/new-york-v4/ui/*.tsx` for the component inventory (62 files) and exact classes
  - `apps/v4/lib/fonts.ts` for Geist and Geist Mono (via `next/font/google`)
  - `apps/v4/components/site-header.tsx`, `page-header.tsx`, `docs-sidebar.tsx` and `app/(app)/(root)/page.tsx` for the website
  - `apps/v4/app/(app)/examples/dashboard/*` and `registry/new-york-v4/blocks/login-01` for the dashboard kit
  - `apps/v4/components/icons.tsx` for the logo (two-stroke slash)
  - `apps/v4/public/avatars`, `public/images` for imagery
- Live site: https://ui.shadcn.com

The repo also defines alternate styles (vega, nova, lyra, maia, mira, luma, sera, rhea). This system covers only new-york-v4 plus the site theme.

## Products represented
1. **ui.shadcn.com**: the docs and marketing website, i.e. the home hero with its card mosaic, and the docs with sidebar, preview/code tabs and TOC. See `ui_kits/website/`.
2. **Examples / Blocks**: app-shell showcases built from the components, for example dashboard-01 and login-01. See `ui_kits/dashboard/`.

---

## CONTENT FUNDAMENTALS
- **Voice:** plain, confident and developer-to-developer. It's short and declarative, e.g. "Composable, accessible components with thoughtful defaults." "Build your own component library with code you can customize, extend, and make your own."
- **Person:** "you/your" for the reader ("Enter your email below to login to your account"). The product rarely says "we" and uses "I" only in the author's changelog posts.
- **Casing:**
  - Headings and page titles use Title Case ("The Foundation for your Design System", "Login to your account", "Create an account").
  - Buttons use Title Case, 1–2 words: "Get Started", "View Components", "Quick Create", "Add Section", "Save changes".
  - Menu items are short nouns: "Profile", "Billing", "Log out", "Make a copy".
- **Descriptions:** one sentence in muted foreground that explains what or why ("Displays a button or a component that looks like a button.", "Choose what you want to be notified about."). No trailing flourish.
- **Keyboard hints:** shortcuts appear as glyphs such as ⌘K, ⇧⌘P and ⌘B, shown in `Kbd` or `MenuShortcut`.
- **Demo data:** neutral and realistic. Examples: "Acme Inc.", "m@example.com", "Eddie Lake", "$1,250.00", "+12.5%", "Visitors for the last 6 months".
- **Emoji:** not used in UI copy. Unicode is used only for keyboard glyphs (⌘ ⇧ ⌥).
- **Vibe:** understated and utilitarian. The components are the content, and marketing flourish is minimal.

## VISUAL FOUNDATIONS
- **Color:**
  - Achromatic. The whole UI is Tailwind neutral in oklch: pure black primary on white, 0.97 grey for secondary, muted and accent, and 0.922 for borders.
  - The only chroma is destructive red (`oklch(.577 .245 27)`) and the charts, which use blue 300→800.
  - Dark mode inverts: background 0.145, card 0.205, primary 0.922, and borders become white at 10%.
- **Type:**
  - Geist everywhere (sans and heading); Geist Mono for code.
  - UI base is 14px/20px (`text-sm`); inputs are 16px on mobile and 14px from md up.
  - Headings are weight 600 with tight tracking. The hero is 48px, leading 1.1, tracking-tighter (-0.05em).
  - Numbers use `tabular-nums`. `font-synthesis-weight: none`.
- **Spacing:** 4px base (`--spacing: .25rem`). Cards use a 24px inset (py-6/px-6, gap-6). Controls use h-9 (36px), sm 32px, lg 40px and xs 24px. Menu items use `py-1.5 px-2`.
- **Radii:**
  - The base is `--radius: 0.625rem` (10px) and the scale derives from it: sm 6px, md 8px, lg 10px, xl 14px, 2xl 18px.
  - Buttons and inputs use md; cards use xl; dialogs use lg.
  - Badges, switches and avatars are fully round. Checkboxes are exactly 4px.
- **Borders:** 1px `--border` hairlines everywhere; outlines are a default of `*`. Inputs use `--input`. Empty states and idle attachments use dashed borders.
- **Shadows:** very soft. `shadow-xs` on inputs and outline buttons, `shadow-sm` on cards, `shadow-md` on menus and popovers, `shadow-lg` on dialogs and sheets. There are no coloured shadows and no inner shadows.
- **Focus:** a 3px ring at `ring/50` plus the border changing to `--ring`. Invalid state is a `destructive/20` ring with a destructive border.
- **Hover:**
  - Filled buttons fade to 90% (secondary to 80%).
  - Ghost and outline buttons fill with `--accent`.
  - Table rows use `muted/50`; links underline.
  - On mobile, pressed links and buttons drop to 60% opacity.
- **Press:** no scale or shrink effect.
- **Backgrounds:** flat white or near-black. The only gradient is `section-soft` (background→surface/40), plus dashboard KPI cards with a subtle `bg-gradient-to-t` from primary/5. There are no images, patterns or textures behind UI.
- **Transparency and blur:** overlays are `black/50` with no blur. The dashboard header is `bg-background/90`. Dark mode uses translucent white borders.
- **Motion:**
  - tw-animate-css: overlays fade in/out (fade-in-0), popovers zoom from 95% with a 2-unit slide from their side, and sheets slide in 300ms ease-in-out.
  - Durations are 100–200ms; nothing bounces.
  - Skeletons pulse, spinners rotate, accordion chevrons rotate 180°.
- **Cards:** white card, 1px border, rounded-xl, shadow-sm, 24px padding, a title at 16px/600 with leading-none, and a muted 14px description.
- **Layout:**
  - Sticky header at 56px on the site and 48px in apps.
  - Container max 1400px (1536 at 3xl).
  - Docs sidebar is 288px; app sidebar is 256px (48px when collapsed).
- **Imagery:** product screenshots in matched light/dark pairs, and avatars in grayscale.

## ICONOGRAPHY
- **Library:**
  - new-york-v4 uses **Lucide** (`lucide-react`): 24px grid, 2px stroke, round caps and joins, sized `size-4` (16px) inside controls.
  - The dashboard example uses Tabler icons and the site header uses Hugeicons; both have similar weight and stroke.
- **In this system:** `components/lib/Icon.jsx` inlines Lucide path data (ISC) for about 60 glyphs used by the components and kits (`<Icon name="search" />`). For more icons, link Lucide from a CDN (`https://unpkg.com/lucide-static/icons/<name>.svg`).
- **Placement:** icons are muted-foreground inside menus and selects, `currentColor` elsewhere, and never filled (the exception is the radio dot).
- **No icon font, no PNG icons, no emoji.** Keyboard glyphs are Unicode.
- **Logo:** `assets/logo.svg`, two parallel diagonal strokes in `currentColor`. It's paired with the "shadcn/ui" wordmark set in Geist 600.

---

## Index
- `styles.css`: the entry point (imports only)
- `tokens/`: `fonts.css`, `colors.css` (light and `.dark`), `typography.css`, `spacing.css` (spacing, radius, layout), `effects.css` (shadows, rings, motion), `base.css`
- `components/components.css`: class-level CSS for every component (`.ui-*`)
- `guidelines/`: foundation specimen cards (Colors, Type, Spacing, Brand)
- `assets/`: `logo.svg`, `avatars/`, `images/` (site screenshots), `placeholder.svg`, favicons
- `ui_kits/website/`: ui.shadcn.com home and docs
- `ui_kits/dashboard/`: dashboard-01 and login-01
- `ui_kits/education/`: the Acme Academy education ERP (dashboard, students, gradebook, courses, timetable, admissions wizard). It's composed from this system, with no source product behind it.
- `SKILL.md`: an Agent Skill manifest

### Components
- **actions/:** Button, ButtonGroup (ButtonGroupText), Toggle, ToggleGroup
- **forms/:** Input, Textarea, Label, Checkbox, RadioGroup (RadioGroupItem), Switch, Select, NativeSelect, Slider, InputGroup (InputGroupAddon, InputGroupInput, InputGroupText), InputOTP, Field (FieldSet, FieldLegend, FieldGroup, FieldContent, FieldLabel, FieldTitle, FieldDescription, FieldError, FieldSeparator), Combobox, Calendar
- **display/:** Badge, Card (CardHeader, CardTitle, CardDescription, CardAction, CardContent, CardFooter), Avatar (AvatarGroup), Table (TableHeader, TableBody, TableFooter, TableRow, TableHead, TableCell, TableCaption), Separator, Kbd (KbdGroup), Item (ItemGroup, ItemMedia, ItemContent, ItemTitle, ItemDescription, ItemActions), Empty (EmptyHeader, EmptyMedia, EmptyTitle, EmptyDescription, EmptyContent), AspectRatio, ScrollArea, Carousel, Resizable (ResizablePanelGroup), Chart
- **feedback/:** Alert (AlertTitle, AlertDescription), Skeleton, Progress, Spinner, Toaster (Sonner; `toast()`)
- **overlays/:** Dialog, AlertDialog, Sheet, Drawer, Popover, HoverCard, Tooltip, DropdownMenu, ContextMenu, Menubar, Command (CommandDialog)
- **navigation/:** Tabs, Accordion, Collapsible, Breadcrumb, Pagination, NavigationMenu, Sidebar (SidebarProvider, SidebarHeader, SidebarContent, SidebarFooter, SidebarGroup, SidebarMenu, SidebarMenuItem, SidebarMenuButton, SidebarMenuSub, SidebarMenuSubButton, SidebarMenuBadge, SidebarInset, SidebarTrigger, SidebarSeparator)
- **chat/:** Bubble (BubbleGroup, BubbleContent, BubbleReactions), Message (MessageGroup, MessageAvatar, MessageContent, MessageHeader, MessageFooter), MessageScroller, Attachment, Marker
- **data/ (ERP additions):** DataTable, TreeView, Timeline, Schedule, Kanban
- **forms/ additions:** MultiSelect, DatePicker, FileUpload
- **navigation/ addition:** Stepper
- **lib/:** Icon, DirectionProvider

Coverage notes:
- `form.tsx` (a react-hook-form wrapper) is represented by **Field**.
- `direction.tsx` is **DirectionProvider**.
- `sonner.tsx` is **Toaster**.

Components are cosmetic recreations: they use React state instead of Radix, and `contained` props render overlays inside a preview.

### Intentional additions
- **Icon:** the registry imports lucide-react; the bundle can't use npm, so Lucide paths are inlined here.
- **Additions for ERP and education products:** the source registry doesn't include these. They're built only from existing tokens and class patterns (1px border, rounded-lg frame, muted header, h-8 toolbar controls, dashed outline filter buttons as in the source's tasks example).
  - **DataTable:** sort, search, facet filters, selection, column visibility, pagination, inline edit. It generalizes the source's TanStack data-table recipe (`examples/tasks`).
  - **DatePicker:** the source `date-picker-demo` pattern (Popover + Calendar) as one component.
  - **MultiSelect:** Command-in-Popover with chips.
  - **FileUpload:** a dashed dropzone plus the Attachment component.
  - **Stepper:** for multi-step admissions and onboarding.
  - **Timeline:** activity feeds.
  - **TreeView:** course modules and org units.
  - **Schedule:** a weekly timetable.
  - **Kanban:** a grading or task board.
  - **Chart** gained `pie` and `donut` types, matching the source's `chart-pie-*` examples.
