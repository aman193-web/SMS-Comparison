# Dasmesh Portal — Color Theme

**Base:** shadcn/ui · style `new-york-v4` · base color `neutral`
**Theme name:** Dasmesh Green (custom primary on shadcn neutral)
**Fonts:** Geist (UI), Geist Mono (IDs, times, codes)

Use `dasmesh-theme.css` as-is in `globals.css`. Variable names are standard shadcn/ui, so components need no changes.

## Core palette

| Token | Hex | Use |
|---|---|---|
| `--primary` | `#054431` | Primary buttons, active nav, focus ring, links |
| `--primary-foreground` | `#FFFFFF` | Text on primary |
| `--background` | `#F2F4F5` | App background |
| `--card` | `#FFFFFF` | Cards, panels, inputs, sidebar |
| `--foreground` | `#111827` | Body text |
| `--muted` | `#F4F5F7` | Table headers, chips, hover |
| `--muted-foreground` | `#6B7280` | Secondary text, labels |
| `--border` | `#E3E6EA` | Hairlines, card borders |
| `--input` | `#D5D9DF` | Input borders |
| `--sidebar-accent` | `#054431` @ 9% on white | Active sidebar item bg |
| `--destructive` | `oklch(0.577 0.245 27.3)` ≈ `#E7000B` | Delete, errors |

## Status colors

| Token | Value | Use |
|---|---|---|
| `--success` | `#00B894` | Present, done |
| `--success-soft` / `--success-ink` | 13% tint / dark mix | “Acknowledged”, “Submitted” badges |
| `--info` | `#3B82F6` | Holiday, half day |
| Warning (bg / text) | `oklch(0.96 0.05 85)` / `oklch(0.45 0.10 60)` | “To acknowledge”, “Pending”, due dates |
| Danger (bg / text) | `oklch(0.96 0.03 27)` / `oklch(0.50 0.20 27)` | “Important”, “Overdue”, absent |
| Unread dot | `oklch(0.56 0.19 255)` | New / unread indicator |

## Charts
`--chart-1` `#054431` · `--chart-2` `#00B894` · `--chart-3` `#3B82F6` · `--chart-4` `#9CA3AF` · `--chart-5` `#111827`

## Shape & elevation
Radius base 10px (buttons/inputs 8px, cards 14px, badges full). Shadows: cards `0 1px 2px rgba(0,0,0,.04)`, menus `shadow-md`, dialogs `shadow-lg`.
