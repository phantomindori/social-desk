# Phantom Command — Social Desk design system

Source of truth: the supplied Google Stitch export, `phantom_command/DESIGN.md`, plus its six rendered screens.

## Color tokens

| Token | Value |
|---|---|
| Canvas / surface | `#131317` |
| Surface lowest | `#0e0e12` |
| Surface low | `#1b1b1f` |
| Surface container | `#1f1f24` |
| Surface container high | `#2a292e` |
| Surface container highest | `#353439` |
| Primary / lavender | `#d0bcff` |
| Primary container | `#a078ff` |
| Secondary | `#c0c1ff` |
| On surface | `#e4e1e7` |
| On surface variant | `#cbc3d7` |
| Outline | `#958ea0` |
| Outline variant | `#494454` |
| Success | `#76d6a0` |
| Warning | `#e8b96b` |
| Error | `#ffb4ab` |

## Typography

- **Inter** for display, headings, body copy, and interface labels.
- **JetBrains Mono** for telemetry, KPI values, timestamps, status metadata, and compact system labels.
- Headings use tight tracking (-0.01em to -0.03em); numeric values use tabular figures.

## Layout and spacing

- Desktop sidebar: 240px fixed rail; fluid 12-column workspace at 1280px and above.
- Desktop page gutters: 32px; component gutters: 20px.
- Tablet: compact/collapsible navigation and two-column metric layouts.
- Mobile: 16px outer gutters and stacked content modules.
- Spacing scale: 4px, 8px, 16px, 24px, 40px.

## Surfaces, shapes, and elevation

- Canvas `#131317`, navigation rail `#111118`, cards `#1f1f24`.
- Card radius 16px; control radius 8px; modal radius 24px.
- 1px low-opacity borders; violet focus/hover borders and restrained ambient glow.
- Glass blur is reserved for floating command and modal surfaces, not ordinary cards.

## Components and states

- Primary action: violet/lavender fill; secondary action: elevated dark surface with subtle border; ghost action: transparent.
- Status badges: Draft (neutral), Needs approval (amber), Scheduled (blue), Posted (green).
- Inputs use recessed dark surfaces and violet focus rings.
- Loading: skeletons and inline spinners. Empty: concise explanation and recovery action. Error: clear message and retry.
- The user must explicitly approve a post before scheduling. Approval and scheduling are separate actions; nothing is auto-published.
- Account connection buttons open a labelled local sample authorization dialog. Never collect real credentials.

## Design intent

Dark minimalism, generous negative space, precise telemetry, restrained glassmorphism, and violet focal points create a calm creative command center. Avoid excessive neon saturation.
