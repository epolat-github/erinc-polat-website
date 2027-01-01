---
name: Erinç Polat Portfolio
description: A modern, evidence-led portfolio for a multidisciplinary software developer.
colors:
  canvas: "#FFFFFF"
  surface-dark: "#111827"
  ink: "#111827"
  primary-green: "#3CCF91"
  primary-text: "#3CCF91"
  secondary-brick: "#B94E3A"
  supporting-text: "#5E6673"
  soft-surface: "#F0F3F6"
  subtle-surface: "#F6F8FA"
  field-border: "#D8DEE8"
typography:
  display:
    fontFamily: "Roboto, sans-serif"
    fontSize: "clamp(3rem, 8vw, 8rem)"
    fontWeight: 700
    lineHeight: 1
  headline:
    fontFamily: "Oswald, sans-serif"
    fontSize: "clamp(2rem, 4vw, 3rem)"
    fontWeight: 600
    lineHeight: 1.2
  title:
    fontFamily: "Roboto, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 700
    lineHeight: 1.3
  body:
    fontFamily: "Roboto, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.5
  navigation:
    fontFamily: "Barlow Semi Condensed, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.2
    letterSpacing: "1.3px"
rounded:
  sm: "12px"
  md: "16px"
spacing:
  tiny: "16px"
  small: "32px"
  medium: "64px"
  big: "96px"
components:
  button-accent:
    backgroundColor: "{colors.primary-green}"
    textColor: "{colors.canvas}"
    height: "40px"
    padding: "8px 24px"
    boxShadow: "none"
  button-submit:
    backgroundColor: "{colors.primary-green}"
    textColor: "{colors.canvas}"
    rounded: "{rounded.sm}"
    height: "45px"
    boxShadow: "none"
  project-card:
    backgroundColor: "{colors.subtle-surface}"
    rounded: "{rounded.md}"
    padding: "{spacing.tiny}"
  form-field:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    padding: "8px 16px"
---

# Design System: Erinç Polat Portfolio

## Overview

**Creative North Star: “Quiet technical confidence.”**

The interface is a clean, contemporary, light-first portfolio that earns attention through project imagery, generous whitespace, clear typography, and restrained motion. It should feel modern and technically capable without resembling a generic software dashboard or relying on visual hype.

The interface uses the exact primary green (#3CCF91) for actions, emphasis, links, and focus. The geometric POLAT logo pairs navy with primary green; its small icon variants and favicon share the same green accent. White remains dominant so the work stays central and the identity feels established rather than loud.

**Key Characteristics:**

- Spacious, image-led compositions with strong text hierarchy.
- Primary green for actions and emphasis, with restrained brick signals against white.
- Softly rounded project surfaces with subtle, low-contrast depth.
- Purposeful reveal and scroll motion that never competes with the work.
- Consistent Turkish and English layouts.

## Colors

The palette pairs fresh green with entrepreneurial brick, crisp ink typography, and quiet blue-gray surfaces.

### Primary

- **Primary Green** (`#3CCF91`): Primary action fills and decorative emphasis. Use white text on filled surfaces; use green (`#3CCF91`) for links, headline emphasis, and focus rings.
- **Entrepreneurial Brick** (`#B94E3A`): Selected highlights and restrained secondary accents. Use white text when it carries normal-sized text.

### Neutral

- **Canvas White** (`#FFFFFF`): Main page and card background.
- **Authority Ink** (`#111827`): Headings, primary text, and reserved dark surfaces.
- **Supporting Slate** (`#5E6673`): Secondary and explanatory text on white.
- **Soft Surface** (`#F0F3F6`): Secondary actions, image framing, chips, and quiet card surfaces.
- **Field Border** (`#D8DEE8`): Default form-field and quiet component boundary.

### Named Rules

The user pins all primary-green text, fills, hover fills, and focus rings to exactly `#3CCF91`; do not substitute a darker shade. This chosen green on light surfaces and white labels on green buttons are explicit user preferences that override the general contrast target.

**The Green Leads Rule.** Green owns the logo accent, actions, links, focus, and primary emphasis. Brick is a controlled signal for selected highlights; it never competes with green as a second primary CTA color.

**The Contrast Rule.** Use white on primary green and brick. Use green (`#3CCF91`) for text and focus on light surfaces. Supporting Slate is only used on white or equivalently light surfaces; Authority Ink carries primary text.

### Semantic UI Colors

Use the named `semanticColors` export from `src/utils/colors.ts` for functional UI colors. The default `colors` export remains compatible with existing brand and decorative consumers. `src/utils/theme.ts` maps these roles to MUI palette values; `CssBaseline` must render inside `ThemeProvider` so document defaults use the same palette.

| Role | Token | Value | MUI mapping |
| --- | --- | --- | --- |
| Page / field background | `background` | `#FFFFFF` | `background.default`, `background.paper` |
| Cards / gallery / icon surfaces | `surface` | `#F0F3F6` | Direct token in component styles |
| Process cards / project card media | `surfaceSubtle` | `#F6F8FA` | Direct token in component styles |
| Primary text | `textPrimary` | `#111827` | `text.primary` |
| Muted text | `textMuted` | `#5E6673` | `text.secondary` |
| Field borders / dividers | `border` | `#D8DEE8` | `divider` |
| Primary action / text | `actionPrimary`, `onActionPrimary` | `#3CCF91`, `#FFFFFF` | `primary.main`, `primary.contrastText` |
| Primary link / emphasis text | `actionPrimaryText` | `#3CCF91` | Direct token in component styles |
| Secondary action / text | `actionSecondary`, `onActionSecondary` | `#B94E3A`, `#FFFFFF` | `secondary.main`, `secondary.contrastText` |
| Keyboard focus | `focusRing` | `#3CCF91` | 3px outline, 3px offset on `MuiButtonBase` |

Example: `import { semanticColors } from "@/utils/colors";` followed by `<Stack sx={{ bgcolor: semanticColors.surface, color: semanticColors.textPrimary }} />`. Prefer semantic roles over literal colors, `lightgray` or unrelated MUI gray indices. Forms keep MUI's `error.main` role for validation. The expanding-dot CTA retains its documented brick focus outline.

**Theme scope:** light only. MUI uses `palette.mode: "light"` and the document declares `colorScheme: "light"`. Dark mode and automatic system-theme switching are outside the current scope.

## Typography

**Display Font:** Roboto, sans-serif  
**Heading Font:** Oswald, sans-serif  
**Body Font:** Roboto, sans-serif  
**Navigation Font:** Barlow Semi Condensed, sans-serif

**Character:** Roboto keeps technical and project content direct and readable. Oswald gives selected section and footer headings a more authored editorial voice, while Barlow Semi Condensed makes the navigation compact and distinctive.

### Hierarchy

- **Display** (700, `clamp(3rem, 8vw, 8rem)`, 1): Name-level hero statements only.
- **Headline** (600, `clamp(2rem, 4vw, 3rem)`, 1.2): Major section and contact statements.
- **Title** (700, `1.5rem`, 1.3): Project and card titles.
- **Body** (400, `1rem`, 1.5): Explanatory copy and project descriptions.
- **Navigation** (400, `1rem`, `1.3px` tracking): Primary navigation labels.

## Layout

Use MUI's centered `lg` containers for primary content. The spatial rhythm follows four large MUI-based steps: 16px, 32px, 64px, and 96px. Sections should breathe on desktop and collapse deliberately on mobile rather than merely shrinking. Project imagery receives visual priority, and text blocks remain left-aligned except where footer composition calls for centered copy.

## Elevation & Depth

The system is flat by default. Depth appears selectively through soft multi-layer shadows on bento-style surfaces, a translucent blurred fixed navigation bar, image overlap, and motion. Avoid generic heavy card shadows.

### Shadow Vocabulary

- **Bento Ambient:** `0 0 0 1px rgba(0,0,0,.03), 0 2px 4px rgba(0,0,0,.05), 0 12px 24px rgba(0,0,0,.05)` for large feature surfaces.
- **Menu Lift:** `0 10px 15px -3px rgba(0,0,0,.1)` for the mobile navigation menu.

### Named Rules

**Flat by default.** Use shadow only to clarify layering, interaction, or a featured composition.

**No button shadows.** Buttons, including CTAs, navigation buttons, and icon buttons, must remain shadow-free in default, hover, pressed, focused, and disabled states. Do not use colored halos or elevation to attract attention to an action. Use color, contrast, borders, and spacing; retain visible focus outlines. This user preference also applies to future components and overrides generic button-elevation examples.

## Shapes

Cards and form fields use soft 12–16px corners. Project image surfaces use 16px corners; bento panels and the contact submit button use 12px. Circular geometry is reserved for icon controls and avatars. Avoid thick decorative borders and excessive pill shapes.

## Components

### AnalyticsTracker

- **Path / import:** `src/components/AnalyticsTracker/index.tsx` / `@/components/AnalyticsTracker` (default export).
- **Purpose:** Renderless GA4 interaction tracking, mounted once inside `NextIntlClientProvider` in the locale layout. No props; usage: `<AnalyticsTracker />`. GoogleAnalytics initializes before the tracker. Native links, keyboard activation, modified clicks and middle clicks retain their behavior.
- **Click markers:** Add `data-analytics-event="contact_cta_click"` with `data-analytics-location`, `data-analytics-event="project_click"` with `data-analytics-project` (slug) and `data-analytics-location`, or `data-analytics-event="project_visit_click"` with `data-analytics-project` to the existing link. Example: `<AnimatedTextLink href="/tr#contact" data-analytics-event="contact_cta_click" data-analytics-location="navbar_cta">Contact</AnimatedTextLink>`. Locations in use include `navbar_cta`, `navbar_desktop_menu`, `navbar_mobile_menu` and `contact_email`. Only these three click event names are handled. No duplicate page views, scroll or automatic form events are emitted.
- **Section markers:** `data-analytics-section="works"` on the home projects heading and `data-analytics-section="contact"` on the form heading trigger `section_view` when at least half the heading is visible in an active tab. Each section is counted once per page visit, including React effect re-runs; navigating away and back starts a new visit. Observers support streamed content and clean up on navigation/unmount.
- **Parameters / debugging:** `src/utils/analytics.ts` sends GA4 events using `sendGAEvent("event", name, parameters)` and adds `site_locale` (content language). Add `?analytics_debug=1` to the current page URL to attach `debug_mode: true` to custom events for DebugView; this flag is not persisted across navigation. Only curated metadata is sent, never form content. Analytics failures do not interrupt the UI.
- **MyWorkCard analytics:** Optional `analyticsLocation` (`"home_works" | "project_list"`, default `"home_works"`) identifies the card placement; `project_slug` comes from the required project `href`. Usage: `<MyWorkCard title={title} description={summary} images={images} href="/projects/fitnlit" analyticsLocation="project_list" />`.
- **ContactForm analytics:** `generate_lead` fires only after the server returns success; `contact_form_error` carries only `error_type` (`client_validation`, `validation_error`, `delivery_error`, or `unexpected_error`). The old pre-result `contact_email` event is removed. No additional configuration props.

### ConsentBanner

- **Path / import:** `src/components/ConsentBanner/index.tsx` / `@/components/ConsentBanner` (default export). Helpers in `src/utils/consent.ts`.
- **Purpose:** Google Consent Mode v2 choice for analytics cookies. No props; usage: `<ConsentBanner />`, mounted once in the locale layout after the page content. `consentDefaultScript` runs as a `beforeInteractive` script before `GoogleAnalytics`, setting `analytics_storage`, `ad_storage`, `ad_user_data` and `ad_personalization` to `denied` (or restoring a stored `granted` analytics choice), so GA writes no cookies before the visitor accepts. The consent script and `GoogleAnalytics` render only when `VERCEL_ENV === "production"`; the banner still renders elsewhere so it can be tested, and analytics calls only log a dev warning.
- **Behavior:** Shown when `localStorage["analytics_consent"]` is unset. Accept/Reject store `granted`/`denied` and push `gtag("consent", "update", { analytics_storage })` through `sendGAEvent`. `openConsentSettings()` dispatches `open-consent-settings` to reopen it; the Footer's "Cookie settings" control uses this. Storage failures are ignored and the choice applies to the current page view.
- **Appearance:** Fixed bottom-left panel (16px insets below 600px; 24px insets and 480px max width above). It uses the navbar's translucent glass: 90% white with a 24px backdrop blur, a 1px Field Border at 80% alpha, a 16px radius, and the Menu Lift shadow (`0 10px 24px -3px` ink at 12%) to separate it from the page. A 40px rounded tile (12px radius, green at 12% alpha) holds a cookie icon beside a 16px semibold title (`consent_banner.label`) and 14px muted message.
- **Buttons:** Equal-width, 44px pill buttons with no shadow. Reject uses the navbar pill surface (Soft Surface at 80%, Field Border at 60%). Accept is primary green.
- **Motion:** Enters and exits with a 16px rise and fade over 320ms, using `AnimatePresence`. Reduced motion uses a 150ms fade without movement.
- **Privacy link:** `consent_banner.message` ends with a `<link>` rich-text tag that `t.rich` renders as an MUI `Link` with the locale-aware `@/i18n/routing` `Link` to `/privacy`. It uses semibold ink text and an underline at 35% alpha that becomes solid on hover. The panel stays open on the privacy page until the visitor chooses.
- **Accessibility:** A `section` labelled by its visible title (a paragraph, so it adds no heading to the page outline). It does not trap focus. Copy lives under matching `consent_banner` keys in both locales.

```tsx
import ConsentBanner from "@/components/ConsentBanner";
import { openConsentSettings } from "@/utils/consent";

<ConsentBanner />
<ButtonBase onClick={openConsentSettings}>{t("cookie_settings")}</ButtonBase>
```

### JsonLd

- **Path / import:** `src/components/JsonLd/index.tsx` / `@/components/JsonLd` (default export). Data builders in `src/utils/structuredData.ts`.
- **Purpose:** Server-rendered schema.org JSON-LD `<script>`; `<` is escaped. Prop: `data` (object).
- **Current usage:** Home renders `homeStructuredData(locale, jobTitle)` (`Person`, `WebSite`, `ProfilePage` in one `@graph`); project details render `projectStructuredData({ locale, project, homeLabel, projectsLabel })` (`CreativeWork` + `BreadcrumbList`). `jobTitle` and the breadcrumb home label come from `structured_data` keys in both locales; the projects label reuses `projects.title`. `Person.sameAs` must stay in sync with the ContactForm profile links, and `knowsAbout` mirrors only services shown on the site.

```tsx
<JsonLd data={homeStructuredData(locale, t("job_title"))} />
```

### StickyColumn

- **Path / import:** `src/components/StickyColumn/index.tsx` / `@/components/StickyColumn` (default export, client component).
- **Purpose:** A MUI `Stack` for sticky side columns whose content may be taller than the viewport. Set `position: sticky` and the responsive `top` through `sx` as usual. When the column fits below that `top`, it behaves like plain sticky. When it does not, it overrides `top` with a negative value so the column scrolls with the page until its bottom is visible and then sticks there, keeping the last items (for example a CTA) reachable. Recomputes on resize and content size changes; does nothing where `position` is not `sticky`.
- **Props:** all `StackProps`; `bottomGap` (number, px, default `24`) is the space kept below the column in the tall case.
- **Layout note:** inside a flex row, give the column `alignSelf: "flex-start"`, otherwise the row stretches it to the sibling's height and sticky has no effect.
- **Current usage:** project details column in `src/app/[locale]/projects/[slug]/page.tsx`.

```tsx
<StickyColumn sx={{ position: { md: "sticky" }, top: { md: "1rem", lg: "5rem" }, alignSelf: { md: "flex-start" } }}>
    {details}
</StickyColumn>
```

### SmoothAnchorScroll

- **Path / import:** `src/components/SmoothAnchorScroll/index.tsx` / `@/components/SmoothAnchorScroll` (default export, client component, renders nothing). Helpers in `src/utils/scroll.ts`.
- **Purpose:** One delegated capture-phase click listener that makes in-page anchor links glide to their section with `glideToId`. It handles plain `#id` anchors and locale links such as `/tr#about` while already on that page, so links stay native (server components included) and need no per-link handlers. Clicks to another page, modified clicks, middle clicks, `target="_blank"` and download links are left alone; Next.js Link skips the clicks it prevents. `glideToId` waits for a closing MUI menu to release its scroll lock, scrolls smoothly unless the visitor prefers reduced motion, and pushes `#id` into the address. `glideToTop` is used by the Navbar logo on the home page. No props.
- **Current usage:** mounted once in the locale layout next to `AnalyticsTracker`.

```tsx
<SmoothAnchorScroll />
```

### Buttons

- **Elevation:** No box shadows in any state. MUI buttons use `disableElevation` by default; component-level styles must not reintroduce shadows.
- **Primary CTA:** Primary Green background with white text, 40px height, compact rectangular shape.
- **Submit CTA:** Primary Green background with white text, 12px radius, 45px height.
- **Secondary CTA:** Soft Surface background with Authority Ink text and a Field Border hover.
- **Focus:** `MuiButtonBase` supplies a visible 3px `semanticColors.focusRing` outline with a 3px offset; component-specific focus treatments may override it without removing visibility.

### PillButton

- **Path / import:** `src/components/PillButton/index.tsx` / `@/components/PillButton` (default export).
- **Purpose:** The standard CTA of the redesigned home page and the navbar. Borderless, shadow-free pill: 44px minimum height, 16px text at weight 550.
- **Props:** required `children`; `variant` (`"primary"` green, `"dark"` ink, `"light"` white; default `"primary"`); optional `icon` after the label; `sx` and the other MUI Button props (`href`, `LinkComponent`, `onClick`, `data-*`). `color`, `size`, `startIcon` and `endIcon` are not accepted.
- **Motion:** On a pointer, dark and light turn primary green over 200ms and the icon rolls down once. Press scales to 0.97. Reduced motion removes the roll and the scale.
- **Current usage:** navbar contact CTA (`light` over the black hero, `dark` in the capsule and on other pages) and the hero CTA (`primary`).

```tsx
<PillButton variant="dark" LinkComponent={Link} href="/#contact" icon={<ArrowDownwardIcon sx={{ fontSize: 16 }} />}>
    {t("cta_button_text")}
</PillButton>
```

### InteractiveHoverButton

A compact, shadow-free CTA with a pulsing dot that expands to fill the button on hover or keyboard focus. Reuse this component when a similar animated CTA is requested.

- **Path / import:** `src/components/InteractiveHoverButton/index.tsx` / `@/components/InteractiveHoverButton` (default export).
- **Appearance:** 36px minimum height, pill shape, white resting background, Entrepreneurial Brick text, border, and dot. On interaction, the brick dot fills the button and white text appears with an icon.
- **Motion:** A gentle 2-second dot pulse at rest; 550ms fill transition with the replacement label appearing after a 150ms delay. Pulse stops during interaction. Reduced-motion preferences disable pulse and transitions.
- **Props:** `children` supplies the label; `icon` replaces the default right arrow (use a downward arrow for a link to a lower page section); `pulse` defaults to `true` and can be disabled. Standard MUI Button props are supported, including `href`, `LinkComponent`, `onClick`, `disabled`, `type`, and `sx`; `startIcon` and `endIcon` are replaced by `icon`.
- **Accessibility:** Keyboard focus triggers the effect and retains a visible outline. The duplicate animated label and icon are hidden from assistive technology. The default button type is `button`.
- **Current usage:** only the unmounted NavbarLegacy; the navbar uses PillButton.

```tsx
import ArrowDownwardIcon from "@mui/icons-material/ArrowDownward";
import InteractiveHoverButton from "@/components/InteractiveHoverButton";
import { Link } from "@/i18n/routing";

<InteractiveHoverButton
    LinkComponent={Link}
    href="/#contact"
    icon={<ArrowDownwardIcon sx={{ fontSize: 18 }} />}
>
    {t("cta_button_text")}
</InteractiveHoverButton>
```

### AnimatedTextLink

A reusable text CTA with a left-to-right underline and subtle horizontal icon motion. Reuse it for this treatment rather than copying the styles into sections.

- **Path / import:** `src/components/AnimatedTextLink/index.tsx` / `@/components/AnimatedTextLink` (default export; named type `AnimatedTextLinkProps`).
- **Appearance:** Unfilled, intrinsic-width link with 16px semibold green text, a default 20px right arrow, 10px text/icon gap, and a 44px minimum height.
- **Props:** Required `children` (link label/content) and `href` (destination); optional `icon` replaces the default right arrow, or `icon={null}` hides it. Standard MUI Link props are accepted except `underline`, which is owned by the animation; `sx` supports object, function and array overrides applied after the defaults. Use `target`, `rel` and accessible labels as appropriate for the destination.
- **Motion:** A 2px underline grows from the left over 280ms on hover or keyboard focus. The icon moves 3px horizontally and back in a repeating 1600ms ease-in-out cycle while hovered/focused and returns to rest afterward. Reduced motion shows the underline immediately and disables icon movement.
- **Accessibility / composition:** A client component rendering a native link by default; labels remain available to assistive technology, the decorative icon wrapper is `aria-hidden`, and keyboard focus retains a 3px green outline with 3px offset. Server components can pass translated labels, destinations and icons as serializable/renderable props. No JavaScript animation state is required.
- **Current usage:** WhoAmISection project anchor (`href="#works"`) in both locales overrides `sx.color` with `semanticColors.actionSecondary` (brick). The underline and icon inherit this accent; the component default remains green and its focus ring remains green. The projects listing also reuses AnimatedTextLink in its closing contact section with the default green treatment and an explicit locale-prefixed home contact destination (`/${locale}#contact`).

```tsx
import AnimatedTextLink from "@/components/AnimatedTextLink";

<AnimatedTextLink href="#works">Explore my work</AnimatedTextLink>
<AnimatedTextLink href="/projects" icon={null}>All projects</AnimatedTextLink>
```

### ChevronIcon

- **Path / import:** `src/components/ChevronIcon/index.tsx` / `@/components/ChevronIcon` (default export, no props).
- **Purpose:** Thin 7×12px right chevron in the surrounding text color, for quiet text links on the home page. Pass it to AnimatedTextLink: `<AnimatedTextLink href="#works" icon={<ChevronIcon />}>{label}</AnimatedTextLink>`.

### FlowPattern

- **Path / import:** `src/components/FlowPattern/index.tsx` / `@/components/FlowPattern` (default export).
- **Purpose:** Full-section square grid with subtle, paired heartbeat pulses traveling left-to-right and top-to-bottom along selected grid lines. No props; usage: `<FlowPattern />` inside a positioned section. Place content in a sibling with `position: relative` and `zIndex: 1`; the decorative layer uses `zIndex: 0` and the section should use `isolation: isolate`.
- **Appearance:** Transparent surface with 1px green grid lines at 7.5% alpha. Cells are 64px below 900px and 96px above. An elliptical mask centered at 50% / 55% keeps the grid visible around the content and fades it toward all edges, following the supplied reference on the site's white background. An intersected vertical mask further fades the entire grid and its pulses below 40% of the section: 35% opacity at 60%, fully transparent from 76%. This keeps the capability divider lines distinct. The clipped layer spans the parent bounds and never intercepts pointer events or appears in the accessibility tree.
- **Motion:** Two horizontal and two vertical tracks align exactly with grid lines. Each sends paired 144px gradient segments, spaced 650ms apart, through a 10-second cycle: 4.8 seconds of forward travel followed by a pause. Tracks start at 0 / 4 seconds horizontally and 2 / 6 seconds vertically. Pulse peak alpha is 28%; the parent mask and traveling segment opacity keep the effect restrained. Only transforms and opacity animate; grid and foreground content remain stationary. Animation pauses offscreen and in hidden tabs. Reduced motion hides the pulse tracks and retains the static grid.
- **Current usage:** WhoAmISection covers its complete section with this layer; the former portrait-local DotPattern is removed. Other DotPattern consumers are unchanged.

```tsx
<Box component="section" sx={{ position: "relative", isolation: "isolate" }}>
    <FlowPattern />
    <Container sx={{ position: "relative", zIndex: 1 }}>{children}</Container>
</Box>
```

### Entrance and Floating Motion

Reuse these wrappers rather than duplicating their animation behavior:

- **FadeInItem** — `src/components/FadeInItem/index.tsx`: opacity entrance when 40% visible. Props: `children`, `delay`, `duration` (default 0.6 seconds), `once` (default true), and `style`. Reduced motion uses a 150ms fade without delay.
- **RevealItem** — `src/components/RevealItem/index.tsx`: clipped upward entrance. Props: `children`, `delay`, `duration` (default 0.6 seconds), `distance` (default `"50%"`), and `once` (default true). The legacy `rotate` prop is accepted but unused. Reduced motion removes translation and uses a 150ms fade without delay.
- **ScaleInBox** — `src/components/ScaleInBox/index.tsx`: gentle 0.96 → 1 scale and opacity entrance, with `cubic-bezier(0.16, 1, 0.3, 1)`. Props: `children`, `style`, `delay`, `duration` (default 0.6 seconds), `once` (default true), and `ready` (default true). Both viewport visibility and `ready` are required to reveal content. Reduced motion removes scaling and uses a 150ms fade without delay.
- **BouncingBox** — `src/components/BouncingBox/index.tsx`: a 6px ease-in-out floating cycle. Props: `children`, static CSS `style`, `delay` (default 0), and full-cycle `duration` (default 6 seconds). Animation pauses offscreen and while the document is hidden, preserving its phase. It is disabled below 900px and for reduced motion.

```tsx
<FadeInItem duration={0.6} delay={0.14}>{description}</FadeInItem>
<RevealItem duration={0.55} distance={10}>{action}</RevealItem>
<ScaleInBox ready={imageLoaded} duration={0.65}>{image}</ScaleInBox>
<BouncingBox duration={8}>{supportingImage}</BouncingBox>
```

**WelcomeSection** has its own scroll-driven scene and does not use these wrappers; see its entry below.

### Footer

- **Path / import:** `src/components/Footer/index.tsx` / `@/components/Footer` (default export).
- **Purpose:** Localized closing statement and copyright, followed by two underlined white controls with 44px hit areas. "Cookie settings" (`footer.cookie_settings`) reopens `ConsentBanner` via `openConsentSettings()`. "Privacy policy" (`footer.privacy`) is a locale-aware link to `/privacy`. The copyright and controls stack below 600px and sit in a row above.
- **Usage:** No props; `<Footer />`. Used by the home page, projects listing, project details and privacy page. Every page except home renders it after its `main` landmark, at full page width.
- **Motion:** Fixed 5% horizontal and 36px vertical padding keeps layout and text stable. Only the artwork scales horizontally from full width to its inset frame on scroll; reduced motion keeps it at its final scale. The closing statement and copyright render as paragraphs while retaining their existing typography. The closing statement reuses `FadeInItem`, including its delay-free 150ms reduced-motion fade.
- **Global motion:** There is no global `scroll-behavior: smooth` on `<html>`: it also animated Next.js's scroll reset on page changes and the browser's scroll restore on Back. In-page anchors glide through `SmoothAnchorScroll` and `src/utils/scroll.ts` (`glideToId`, `glideToTop`), instantly under `prefers-reduced-motion: reduce`. `global.css` disables `.scale-on-hover` enlargement under reduced motion. Programmatic home navigation uses CSS-controlled scroll behavior.

### Cards / Containers

- **ProcessCard** — `src/components/ProcessCard/index.tsx`: H3 title (visual H4), description and contained image on `semanticColors.surfaceSubtle` (`#F6F8FA`). Props: `title`, `description`, `imageUrl`, `alt`, optional `sizes` (defaults to the wider process column), optional `imagePosition` (`center` by default, or `bottom`), `mobileImageHeight` (image-area minimum height below 900px), and `mobileImageScale` (defaults to 1, anchored at the bottom below 900px). Usage: `<ProcessCard title={title} description={description} imageUrl="/services/design-fitlit.webp" alt={alt} imagePosition="bottom" />`. Padding is 16px below 600px and 32px above. Design and Development use `imagePosition="bottom"`: contained images align to the bottom, bottom padding stays zero at every breakpoint, and artwork is clipped to the card corners. Below 900px, Design uses a 360px image area and Development scales its image 1.35× with matching `sizes`; desktop sizing is unchanged. Improvement keeps centered imagery and its existing size. Image minimum height is 220px / 240px / 180px at xs / sm / md; cards grow with text. `ProcessSection` keeps a 750px desktop minimum and no fixed mobile height.
- **MyWorkCard** — `src/components/MyWorkCard/index.tsx`: card copy comes from the project data fields `name`, `role`, `highlight` and `stack` (see `src/types/project.type.ts`; `highlight` only states facts from the owner's CV, and `role` is omitted where it is not documented); a single full-width, locale-aware project link with contained imagery on `semanticColors.surfaceSubtle` (`#F6F8FA`), a 7:5 media frame capped at 400px, 16px corners and wrapping text. Props: `title` (the short project `name`), `description` (clamped to 3 lines), optional `role` and `highlight` (one line under the title; the highlight is emphasized after a middle dot), optional `stack` (2–3 technologies rendered with `ChipRow` at `size="small"` on the CTA row), `images` (`url`, `alt`), `href`, optional `animationDirection` (`left` by default, or `right`), optional `sizes` (Next Image source-size override), and optional `titleComponent` (`"h2" | "h3" | "h5"`, defaults to `"h3"` under the home section H2), and optional `entranceDelay` (seconds, defaults to 0; applies to translation and opacity, ignored for reduced motion), and optional `analyticsLocation` (`"home_works" | "project_list"`, defaults to `"home_works"`) for the `project_click` placement parameter. The title keeps its visual `h5` variant; the projects listing passes `titleComponent="h2"` under its page H1, while home cards use the default H3. The default `sizes` matches MyWorksSection: one column below 900px and two above with a 64px gutter; the project listing supplies its own sizing for its 600px breakpoint and 32px gutter. Entrance observes the stationary outer layout box with `useInView({ once: true, amount: "some", margin: "0px 0px -48px 0px" })`, using a fixed 48px bottom viewport inset rather than a percentage threshold. Once that box extends 48px into the viewport, the card enters from below over 700ms (40px desktop, 28px below 900px), with an 8px lateral offset on desktop following `animationDirection` and `cubic-bezier(0.22, 0.61, 0.36, 1)`. Opacity goes from 0 to 1 over 450ms as part of that entry. Once triggered, the sequence completes independently of scrolling and never resets. There is no separate image-scale entrance; imagery stays at its natural scale after arrival. Reduced motion shows the full card immediately without entrance movement or fading. Fine-pointer hover and keyboard focus scale imagery 1.02× and move the arrow 3px over 420ms with `cubic-bezier(0.22, 1, 0.36, 1)`; reduced motion disables these transforms/transitions. Only the media is clipped; the link's external 3px focus outline remains visible. The visual CTA is a noninteractive span, with no additional keyboard stop. Text has no minimum height below 900px and a 200px minimum above. Usage: `<MyWorkCard title={title} description={summary} images={images} href="/projects/fitnlit" titleComponent="h2" entranceDelay={0.32} animationDirection="left" />`.
- **SingleImageRow** — `src/components/ProjectDetails/SingleImageRow/index.tsx`: contained gallery image on `semanticColors.surfaceSubtle` (`#F6F8FA`, matching MyWorkCard) opening the existing fullscreen modal. Props: `imageUrl`, `alt`, optional `containerStyle` (`sx` override), `onImageOpen(imageUrl, previewUrl?)` to delegate to a shared viewer. Usage: `<SingleImageRow imageUrl={url} alt={alt} />`. Media height is `clamp(220px, 56vw, 640px)`. Source aspect ratio limits responsive download width to the actual contained image width. Clicking captures the loaded thumbnail for the modal preview. With `onImageOpen`, the row delegates opening and does not render its local modal.
- **MultipleImageRow** — `src/components/ProjectDetails/MultipleImageRow/index.tsx`: gallery images on `semanticColors.surfaceSubtle` (`#F6F8FA`, matching MyWorkCard) using the same fullscreen modal. Props: `images` (`url`, `alt`), optional `containerStyle` (`sx` override), `onImageOpen(imageUrl, previewUrl?)` to delegate to a shared viewer. Usage: `<MultipleImageRow images={images} />`. Below 600px images stack, each with height `clamp(220px, 75vw, 400px)`; above, they share a row with height `clamp(280px, 45vw, 640px)`. Each image’s responsive download width accounts for its source aspect ratio and frame height. Clicking captures the loaded thumbnail for the modal preview. With `onImageOpen`, the row delegates opening and does not render its local modal.
- **WelcomeSection responsive behavior:** `heroLayout` in `WelcomeSection/index.tsx` sizes text and products as one composition with CSS variables. The products take the height left under the text: low screens cut them off at the bottom edge, tall ones enlarge them (stage up to 2000px wide), and any remaining height is shared above, between and below. Up to a 6:5 aspect ratio the upright arrangement applies (window across the stage, larger phones lower down). The title scales from 40px to 104px. Below 900px the wall shows one screen per tile.
- **ContactHeader** — `src/components/ContactSection/ContactHeader/index.tsx`: localized contact introduction. One H2 holds both lines of the sentence: `contact_header.small_title` as a normal-case span and `contact_header.title` as an uppercase span, so the heading reads as a full sentence while each line keeps its look. Prop: `scrollYProgress` (`MotionValue<number>`). Usage: `<ContactHeader scrollYProgress={scrollYProgress} />`. Text occupies the available width and wraps long words under text scaling. A module-level `motion.create(Stack)` wrapper accepts the opacity and vertical `MotionValue`s directly, without type assertions. The email in `ContactForm` also wraps to avoid overflow.

- **Corner Style:** 12px for bento surfaces and 16px for project media.
- **Background:** White or Soft Surface, chosen to keep imagery primary.
- **Shadow Strategy:** Flat project cards; Bento Ambient only on feature panels.
- **Internal Padding:** 16px for compact content, 32px for feature-card text regions.

### Page and heading semantics

Home and project detail routes each render one `main` and one H1. The home H1 is the promise in `welcome_section.title`; the name stays in the page title, structured data and WhoAmISection. Home section titles use H2, with capability, process, project-card and contact-form titles at H3. The project listing keeps its H1 and H2 cards. Project details use the project name as H1 with the existing visual H3 treatment. Footer copy is paragraph text. No new props are added to these sections; usage remains `<WelcomeSection />`, `<ProcessSection />`, `<MyWorksSection />`, `<Footer />`.

### Server and Client Composition

- **Project details top spacing** — `src/app/[locale]/projects/[slug]/page.tsx`: the main content row uses 112px top padding below 900px to clear the fixed navbar’s initial 80px height and leave a 32px gap before the project title. Desktop retains 144px top padding. No new component or props; applies to every project and both locales.

- **Projects listing introduction** — `src/app/[locale]/projects/page.tsx`: server-rendered page header with a large Oswald H1 and introductory paragraph stacked at every viewport, separated by a 16px gap. Title sizes are 48px below 600px, 64px from 600px and 80px from 1200px, with weight 600, line-height 1.1 and -0.02em tracking; this is a page-specific heading treatment. Paragraph sizes are 18px / 20px / 22px at xs / sm / md, with a 48ch maximum width, line-height 1.5 and semanticColors.textMuted. No category row is rendered. Page top padding is 112px below 600px and 128px above, clearing the fixed navbar. The project grid follows with a 32px gap. No new reusable component or props; usage is built into Projects. Copy uses projects.title and projects.subtitle in both locales. Both texts reuse `RevealItem`: the title starts immediately (20px travel), the subtitle follows after 160ms (16px travel), each lasting 500ms. Listing cards use `entranceDelay={0.32}` to follow the text stagger after their existing viewport trigger. Reduced motion removes text translation and stagger delays, uses the shared 150ms text fade, and shows cards immediately.

- **Project details navigation and closing** — `src/app/[locale]/projects/[slug]/page.tsx`: an `AnimatedTextLink` back to `/${locale}/projects` (`project_details.back_to_projects`, decorative `←`, no trailing icon) sits above the H1. The details column is a `StickyColumn` with `alignSelf: flex-start` and `minHeight: 80vh` on desktop, 40% wide from 900px and 34% from 1200px, capped at 520px (about 60-70 characters per line); the gallery takes the remaining width, and `getProjectImageSizes` in `src/utils/projectImageSizes.ts` derives image `sizes` from the same shares (`DETAILS_SHARE`), so change both together: it keeps its own height instead of stretching to the gallery, and long copy grows instead of overflowing. After the gallery, a right-aligned `AnimatedTextLink` points to the next project in data order, wrapping to the first (`project_details.next_project` with `{title}`; `project_click` with location `project_detail_next`), followed by `<Footer />` outside `main`; the page container keeps 32px bottom padding below 900px and 96px above.

- **Projects listing and project details endings** — both pages end with the project grid or the next-project link and then `<Footer />`, whose artwork card ("Have a project in mind? Write to me.") is the closing contact call. The separate "Working on a similar product?" section was removed so the two calls no longer repeat.

- **Privacy page** — `src/app/[locale]/privacy/page.tsx`: a server-rendered KVKK/GDPR notice. No new component or props.
  - **Structure:** An `md` Container with the same top padding as the projects listing. The header holds an Oswald H1 (40px below 600px, 56px above), a muted "last updated" line and the intro. Each section follows as a `section` with a top border, a 24px bold H2, paragraphs and an optional bullet list. A closing line links the email as `mailto:`. Text is capped at 70ch with 1.7 line-height. `<Footer />` follows `main`.
  - **Content:** Lives under `privacy` in both locales. `sections` is an array of `{ title, paragraphs, items? }` read with `t.raw`, and `contact_line` uses an `<email>` rich-text tag.
  - **Updating:** When analytics, email or hosting services change, update the text and the `updated` date in both locales.
  - **Indexing:** The page is in the sitemap and covered by `yarn test:seo`.

- **ProcessSection** — `src/components/ProcessSection/index.tsx`: server-rendered H2 process heading and card layout with H3 ProcessCard titles with `getTranslations`. No props; usage: `<ProcessSection />`. `ProcessCard` also stays on the server.
- **WhoAmISection** — `src/components/WhoAmISection/index.tsx`: server-rendered, localized introduction for prospective clients. No props; usage: `<WhoAmISection />`. A two-part `h2`, short introduction, project anchor link, and portrait precede three open, divider-led service columns: end-to-end development, AI-powered products/automation, and agentic coding with human engineering oversight. No individual project examples or metrics appear here. Desktop uses a flexible text column and 320px square portrait; below 900px the portrait follows the introduction and project action, and service columns stack. The portrait caps at 360px on mobile. The sole action reuses `AnimatedTextLink` to link to `#works`, with a section-specific `semanticColors.actionSecondary` override for 16px semibold brick text, a 20px right arrow, and a 44px minimum height. A 2px underline scales from left to right over 280ms on hover or keyboard focus; the arrow moves 3px horizontally and back in a repeating 1600ms ease-in-out cycle during the same interaction. Leaving hover/focus returns it to rest. Reduced motion makes the underline immediate and disables arrow movement. The link retains a visible focus outline, intrinsic width and an unfilled surface. The contact CTA is omitted from this section. The section retains `id="about"`, adds a named section landmark and 96px anchor offset, and uses semantic color tokens. Entrance and portrait motion stay in the existing `FadeInItem` and `RevealItem` client components; `FlowPattern` supplies a full-section square grid fading toward all edges, with paired heartbeat pulses traveling left-to-right and top-to-bottom along grid lines, paused offscreen/in hidden tabs and static for reduced motion, replacing the portrait-local DotPattern; CTA interaction styles live in `AnimatedTextLink`; service copy is visible without entrance animation. Copy lives under matching `who_am_i_section` keys in both locale files.
- **MyWorksSection** — `src/components/MyWorksSection/index.tsx`: server-rendered selected project layout and localized summaries. No props; usage: `<MyWorksSection />`. The four home cards are picked by slug in `HOME_PROJECTS` (left: `fitnlit`, `quartiers`; right: `actio`, `jourlay`), independent of the data order that drives the projects list and next-project links; a missing slug fails the build. Full project data and locale selection stay on the server; cards receive serializable display props and `href`. Uses a single column below 900px, preserving the staggered two-column desktop layout above. Gaps are 32px below 900px and 64px above; top padding is 64px below 600px, 96px at 600–899px and 192px on desktop. The heading block has no minimum height on small screens. The project-list CTA reuses `AnimatedTextLink` with an explicitly locale-prefixed destination, giving one keyboard stop, visible focus and the shared underline/arrow treatment.
- **MyWorkCard** is an explicit client component for its entrance animation. Its required `href` is an unprefixed internal project path resolved through the existing locale-aware `Link`; it replaces the former navigation callback. This supports server composition and native link behavior. The project listing at `src/app/[locale]/projects/page.tsx` uses the same arrangement.
- **FadeInItem** and **RevealItem** explicitly declare their client boundary so server-rendered sections can pass content as children. Props, timings and reduced-motion behavior remain as documented above.

### Localization and Image Descriptions

- UI messages live in `src/locales/tr.json` and `src/locales/en.json` with matching keys and interpolation variables. The project-detail external CTA uses `project_details.visit_project` through server-side `getTranslations` with the route locale.
- **WelcomeSection** — `src/components/WelcomeSection/index.tsx`: no props; usage: `<WelcomeSection />`. Black full-viewport hero in a sticky scene with 1400px of extra scroll. Framer Motion (`useScroll` + `useTransform`) shrinks the hero into the middle of a 3×3 project wall (scale 0.42, 0.54 below 900px) while the text blurs out and the products move to the middle of the tile, where they show in full; the faded text also becomes `visibility: hidden`, so its links take no focus. Timings are fractions of the scene progress. Reduced motion keeps only the static black hero at one viewport height. Uses Inter (`src/utils/homeFont.ts`, home page only).
- **HeroStage** — `src/components/WelcomeSection/HeroStage/index.tsx`: the three featured products without a fade or captions. Three lights behind them breathe slowly (opacity 0.35 to 1, scale 0.9 to 1.15, over 5, 6.5 and 8 seconds each way); this is a CSS animation of opacity and transform only, paused off screen and still with reduced motion. No props; usage: `<HeroStage />` inside a box that sets its size and the `--window-width`, `--phone-width`, `--phone-top`, `--phone-inset` and `--stage-width` variables. Alt text comes from `welcome_section`.
- **ProjectWall** — `src/components/WelcomeSection/ProjectWall/index.tsx`: no props; usage: `<ProjectWall />` inside a positioned box that sets `--wall-gap` and `--wall-radius`. Eight decorative tiles (hidden from assistive technology) around the box. Images load on the first scroll or 2.5s after mount. Edit the `tiles` array to change a screen.
- `WhoAmISection` reads the portrait description from `who_am_i_section.portrait_alt`. Project feature and gallery image descriptions remain in their existing locale-specific `src/data/projects.tr.ts` and `src/data/projects.en.ts` records, describing the screen shown rather than repeating a generic image label. Cards, rows and modals receive the selected locale's `alt` unchanged.
- `FullScreenImageModal` preserves a supplied `alt`, including an intentional empty string; when absent it uses `accessibility.project_image`. The close control continues to use `accessibility.close_image`.
- **Navbar** — `src/components/Navbar/index.tsx`: no props; usage: `<Navbar />`. **Capsule:** the header is a transparent, click-through wrapper fixed 16px from the top; the 64px capsule inside (16px radius) keeps the 80px clearance that page top paddings assume. At rest it has no background, border, shadow or inner padding and is capped at 1152px with the same 16px / 24px outer gutters as the pages' MUI `lg` Container, so the logo and CTA line up with page content. After 48px of scroll (`useScrollTrigger`) it narrows to 1080px, takes 12px / 20px inner padding and gains 72% white, `blur(24px) saturate(1.4)`, a Field Border at 70% and a soft `0 8px 32px` ink-8% container shadow (buttons stay shadow-free); all of this transitions over 500ms `ease`. Below 900px it stays full width. **Light state:** while an element with `data-navbar-surface="dark"` is behind the bar on the home page, the logo (`public/logo-light.webp`), links, highlight, LanguageSelector and menu trigger use light colors and the capsule stays open; once the surface has moved away it becomes the normal capsule. An IntersectionObserver watches a 1px line through the middle of the bar, so transforms count too. The surface counts only while it spans at least 75% of the window, so the small hero tile passing behind the bar later does not switch it back. Other pages keep the normal colors. The contact CTA is a PillButton. **Desktop layout:** logo, a light `/` divider and the four section links on the left; LanguageSelector and the contact CTA on the right. **Sliding highlight:** one absolutely positioned Soft Surface pill (12px radius, Field Border 60%) moves under the hovered or keyboard-focused link with `translateX` and width (300ms `ease`); it jumps into place when hidden instead of sweeping in, and fades out when the pointer or focus leaves the nav. Links turn green on hover and shrink to 0.96 while pressed. **Mobile:** the menu trigger is a 44px three-line icon that morphs into an X while the menu is open; the menu paper is 85% white with `blur(32px) saturate(1.3)` and a 16px radius. Reduced motion removes the capsule, highlight-slide, press and icon transitions. The contact CTA label comes from `navbar.cta_button_text` (separate from the hero CTA, because the navbar pill is `nowrap` and must stay short; its `textTransform: uppercase` is overridden by the theme's inline `textTransform: none` on buttons, so it renders as written). Desktop and mobile home controls are locale-aware `Link` anchors to `/` and use `navbar.home` for their accessible name, with an empty alt on the redundant logo image. Both navigation menus render native links targeting localized home sections through `/#about`, `/#process`, `/#works` and `/#contact`, including from nested project routes. The mobile home control, menu trigger and contact CTA have a 44px minimum hit-area height; the menu trigger is at least 44px wide. Logo artwork remains 75×25px on mobile.
- **NavbarLegacy** — `src/components/NavbarLegacy/index.tsx`: the previous full-width navbar (90% white bar with a bottom border, 80px → 64px toolbar on scroll, links in a gray pill with LanguageSelector inside, MUI `MenuIcon` trigger). Kept unmounted for reference and rollback; no props. To switch back, import it in `src/app/[locale]/layout.tsx` in place of Navbar: `import NavbarLegacy from "@/components/NavbarLegacy";` then `<NavbarLegacy />`.
- **LanguageSelector** — `src/components/LanguageSelector/index.tsx`: optional `light` (default `false`) for light text on a dark surface; usage: `<LanguageSelector light={overDarkSurface} />` in Navbar on desktop and in the mobile menu. A locale-aware `Link` anchor displays the active locale as EN or TR; its real `href` and `hrefLang` target the other language while retaining the current pathname. Client navigation uses `replace`, preserving the existing history behavior. Uses 14px semibold primary text, a localized accessible name identifying the target language, a minimum 44×44px hit area and the shared keyboard focus treatment.
- Contact social icons have empty alts because adjacent localized link text already names each action. Decorative footer artwork also keeps an empty alt. Brand names remain unchanged between locales.

### Image Loading

- **AmbientVideo** — `src/components/AmbientVideo/index.tsx`: silent looping screen recording without controls. Props: `src` (H.264), `poster`, `width`, `height`, optional `av1Src` (same clip as AV1, sharper at a smaller size), `label` (omit for decoration, which is then hidden from assistive technology), `eager` (poster in the server HTML, for a video visible on load) and `sx`. Usage: `<AmbientVideo src="/home/jourlay-home.mp4" av1Src="/home/jourlay-home-av1.mp4" poster="/home/jourlay-home-poster.webp" width={1560} height={916} label={t("jourlay_alt")} />`. The poster loads 600px before the video is reached and the file only once visible; it pauses off screen and stays on the poster with reduced motion. Use VideoRow when the visitor should control playback.
- **VideoRow** — `src/components/ProjectDetails/VideoRow/index.tsx`: project walkthrough video in the gallery frame (`semanticColors.surfaceSubtle`, 12px radius from 600px, full width, 16:9). Props: `url` (H.264 MP4 under `public/`), `poster`, `label` (accessible description; TR and EN), optional `hasSound` (default `false`; the MP4 has a soundtrack), optional `mobile` (`{ url, poster }`: a 4:5 cut for phones; below 600px the frame becomes 4:5 and only that file and poster download, via `<source media>` and a responsive background), optional `fullVideoId` (YouTube id of the full-length cut), optional `clip` (default `false`; tapping always toggles playback and there is no fullscreen button), optional `containerStyle` (`sx` override). Usage: `<VideoRow url="/projects/jourlay/jourlay-showcase.mp4" poster="/projects/jourlay/jourlay-showcase-poster.webp" label="Jourlay walkthrough" />`. Muted, looping and inline, without native controls; `preload="none"`. The whole frame is a `ButtonBase`: click, tap, Enter or Space toggles playback, and its label reads `accessibility.play_video` / `pause_video` with the video label (TR and EN). It plays while at least half of it is visible and pauses when it leaves; a visitor's own pause is kept until they play it again. While paused, a centered play icon shows (72px circle above 900px, 56px below; 90% white with a 12px backdrop blur and a Field Border, no shadow), fading out over 200ms when playback starts. With reduced motion it never starts on its own, so the icon is the way in, and the icon only fades. A 40px (44px from 900px) round fullscreen button sits in the top-right corner (8px inset, 12px from 900px) with the same 90% white surface; it plays the video and opens it full screen (`requestFullscreen` on the video, with native controls while full screen and a landscape orientation lock where allowed; `webkitEnterFullscreen` on iPhone Safari). Below 600px the frame runs edge to edge (past the 16px page padding, no radius) and tapping anywhere on it opens full screen instead of toggling playback, because the page inside the video is too small to read on a phone. Labels use `accessibility.fullscreen_video` (TR and EN). With `hasSound`, a labeled pill (`accessibility.watch_with_sound`, speaker icon, 40px high, 44px from 900px, same 90% white surface) sits in the bottom-left corner. Playback still starts muted because browsers block autoplay with sound; the pill unmutes and restarts the video from the beginning, then morphs into a round mute toggle (`mute_video` / `unmute_video`) that never rewinds. The button is `VideoRow/SoundButton.tsx` (props: `text`, `ariaLabel`, `collapsed`, `crossed`, `onClick`, optional `sx`; usage: `<SoundButton text="Watch with sound" ariaLabel="Mute" collapsed={started} crossed={muted} onClick={toggle} />`): the label fades in 200ms while the pill narrows to a circle over 500ms around a fixed speaker, and on mute the two sound waves morph into a cross over 320ms (Framer Motion `d` interpolation), both with `cubic-bezier(0.2, 0, 0, 1)`. Reduced motion switches instantly. With `fullVideoId`, a matching pill with a play icon (`accessibility.watch_full_video`) sits in the bottom-right corner; it opens the cut in `YouTubeModal` and pauses this video until the dialog closes. Pill text is 15px, 13px below 600px, and its play icon hides below 360px so both pills fit one row. The pill plays in place at every width; below 600px tapping the frame still opens full screen, and the first opening starts with sound. Video rows are not part of the fullscreen image sequence. Videos come from the separate Remotion project (`portfolio-videos`); render them at 1920×1080 with `--crf=27 --x264-preset=slow` for the web.
- **ClipsRow** — `src/components/ProjectDetails/ClipsRow/index.tsx`: two short 9:16 loops of single moments side by side, composed from `VideoRow` with `clip`. Prop: `clips` (`AssetVideo[]`: `url`, `poster`, `label`). Usage: `<ClipsRow clips={[{ url, poster, label }]} />`. Same frame and row height as MultipleImageRow from 600px; stacked at `clamp(400px, 125vw, 600px)` below it. Prefer these MP4s over GIF or animated WebP: they are smaller, can be paused and respect reduced motion. Render them on `#F6F8FA` (`surfaceSubtle`) so the frame is seamless.
- **ImageGallery** — `src/components/ProjectDetails/ImageGallery.tsx`: client component composing the existing SingleImageRow, MultipleImageRow, VideoRow and ClipsRow with one shared fullscreen viewer for the images. Prop: `assetRows` (`AssetRow[]`: `SINGLE`, `MULTIPLE`, `VIDEO` or `CLIPS` rows). Usage: `<ImageGallery key={slug} assetRows={assetRows} />`. Retains the existing project assets Stack layout and page order, flattening all rows into one navigable sequence. Opens the clicked image, reuses loaded thumbnails on navigation, and wraps from the final image to the first and back. Only the selected full-quality image is mounted; no adjacent-image prefetch. The parent keys by project slug to reset selection between projects. Rows retain their local modal behavior when used without `onImageOpen`.

- Active portfolio `fill` images declare `sizes` matching their layout: process columns, a portrait at 320px on desktop and capped at 360px on mobile, project cards divided by image count, gallery rows divided by image count, and a modal capped at 900px. Footer artwork uses `100vw` to cover its full-width transformed state.
- `ProcessCard` accepts an optional `sizes` override; `ProcessSection` supplies the narrower design-column width. Existing gallery `containerStyle` overrides should keep the declared image width in mind.
- Next Image uses default quality 75 for process artwork, portrait, hero previews and cards. Project gallery images and the fullscreen viewer use quality 90: this is a portfolio, and the screenshots are full of text that blurs at lower quality. `next.config.mjs` allows 75 and 90. Source assets remain intact and are not downscaled, so the enlarged viewer can use their full resolution.
- Gallery and modal aspect ratios come from `src/data/project-image-dimensions.json`, generated from the original assets by `scripts/generate-project-image-dimensions.mjs`. Refresh with `yarn images:metadata`; `predev` and `prebuild` also refresh it. Unknown sources fall back to width-only sizing. Custom gallery `containerStyle` changes to media dimensions need corresponding sizing updates.
- Responsive device sizes include 320px and 480px, alongside Next's larger defaults, so small screens can select appropriately sized files.
- On the home page the two hero phones are preloaded and the Jourlay poster is in the server HTML. Everything else, the project wall included, loads later.
- **YouTubeModal** — `src/components/YouTubeModal/index.tsx`: 16:9 YouTube player in the same blurred dark viewer as FullScreenImageModal. Props: `isOpen`, `onClose`, `videoId`, `title` (accessible name). Usage: `<YouTubeModal isOpen={open} onClose={close} videoId="ZimFF7cSusk" title={label} />`. The iframe (`youtube-nocookie.com`, autoplay with sound, `rel=0`, player language from the locale) mounts only while open, so nothing is requested from YouTube before and closing stops playback. Capped at `MODAL_MAX_WIDTH` and the viewport minus 32px margins (8px below 600px). The 44px close button sits in a 56px row above the player because YouTube's own controls use its corners. The privacy policy has a matching YouTube section; keep them in step.
- **FullScreenImageModal** — `src/components/FullScreenImageModal/index.tsx`: contained image viewer. Props: `isOpen`, `onClose`, optional `imageUrl`, `alt`, `previewUrl` (the loaded thumbnail’s exact `currentSrc`), `navigation` (`index`, `count`, `onPrevious`, `onNext`). Usage: `<FullScreenImageModal isOpen={open} onClose={close} imageUrl={url} previewUrl={previewUrl} alt={alt} />`. Reuses the loaded preview immediately until the quality-90 image finishes decoding; a failed full-size request leaves the preview visible. Only the opened modal loads its high-quality image, eagerly and with high fetch priority. Its positioned image frame is capped at `MODAL_MAX_WIDTH` (1600px, from `src/utils/projectImageSizes.ts`, shared with `getModalImageSizes`) or the viewport width minus 64px, so opening an image always enlarges it beyond its gallery slot. Its height is capped at `90vh` and the viewport height minus 64px; `sizes` accounts for the source aspect ratio and both bounds while retaining browser DPR selection. When `navigation.count > 1`, a 56px footer outside the image holds 44×44px previous/next controls and a localized live position counter. Image height and responsive source sizing subtract the footer height. Left/right arrow keys navigate while open; modified shortcuts are ignored and Escape retains normal close behavior. Without navigation or with only one image, the footer is hidden. Navigation and loading/error messages use matching accessibility keys in both locales. If no loaded preview exists, a labeled progress indicator appears while loading; an error message replaces it if loading fails. **Shared element transition:** opening and closing animate the image between its gallery thumbnail and the viewer (`src/utils/sharedImageTransition.ts`). The viewer finds the thumbnail by its `data-project-image-url` attribute, so rows only need to keep that attribute on their `next/image`. A fixed copy of the image flies between the two painted `object-fit: contain` rectangles with one uniform scale (420ms open, 360ms close, `cubic-bezier(0.2, 0, 0, 1)`) above the dialog, while the viewer image stays hidden underneath. The open image's gallery thumbnail stays hidden for the whole time the viewer is open (navigating hides the new image's thumbnail and shows the previous one) and reappears when the closing copy lands, or immediately on a fade close. The backdrop and controls keep the dialog's fade (420ms in, 300ms out). Closing after navigating flies back to the current image's thumbnail. It falls back to the plain fade with reduced motion, when the thumbnail has not loaded (no `previewUrl`), or when the target thumbnail is off screen. Arrow navigation inside the viewer does not animate.

### ChipRow

- **Path / import:** `src/components/ProjectDetails/ChipRow/index.tsx` / `@/components/ProjectDetails/ChipRow` (default export).
- **Purpose:** Wrapping project tags with `semanticColors.surface` and `semanticColors.textMuted`.
- **Props:** `labels` (string array), optional `containerProps` (`StackProps`) and `chipProps` (`ChipProps`) for overrides.
- **Usage:** `<ChipRow labels={["React", "Next.js"]} />`.

### ContactForm

- **Path / import:** `src/components/ContactSection/ContactForm/index.tsx` / `@/components/ContactSection/ContactForm` (default export).
- **Purpose:** Localized contact fields, client validation, submission and native contact links. Spam protection: a visually hidden, `aria-hidden` honeypot input (`website`, `tabIndex={-1}`) and an `elapsed_ms` value measured from mount; `sendEmail` treats a filled honeypot or a fill time under 3 seconds as a bot, returns `{ data: { filtered: true } }` without sending, and the form then skips `generate_lead`. The email address is a `mailto:` link (44px minimum height) tagged `contact_cta_click` with location `contact_email`. CV and social rows use anchor destinations (`href`) with `target="_blank"` and `rel="noopener noreferrer"`, preserving new-tab behavior without JavaScript-only navigation. Successful server responses emit `generate_lead`; client validation and failed requests emit `contact_form_error` with a categorical error type, without field values. Name, email and message inputs reuse `FormField` for shared styling, adornments, errors and accessibility; field-specific props, validation, status, first-error focus and submission remain in ContactForm. No configuration props; optional forwarded `ref` identifies the section for the parent scroll behavior.
- **Colors:** Semantic background, text, icon surface and field border tokens; `focusRing` on focused fields; MUI `error.main` on invalid fields. Existing validation and submission behavior is retained.
- **Usage:** `<ContactForm ref={targetRef} />`.

### FormField

- **Path / import:** `src/components/FormField/index.tsx` / `@/components/FormField` (default export; named type `FormFieldProps`).
- **Purpose:** Shared contact-input presentation: InputBase styling, optional decorative leading icon, error border/message and accessible input associations. Validation and submission stay with the owning form.
- **Props:** Required `name` and `label` (accessible input name); optional `id` defaults to `name`, `error` is a localized message string, and `icon` provides a leading adornment. Other MUI InputBase props, including `required`, `type`, `autoComplete`, `inputMode`, `multiline`, `rows`, `onChange`, `inputProps` and `sx`, are supported; `error` and `startAdornment` are owned by this component. `sx` overrides follow the defaults.
- **Appearance / accessibility:** Preserves the contact field's 1px border, 32px radius, 16px horizontal and 8px vertical padding, and 3px green focus outline with 3px offset. Errors use `error.main`; the message id is `${id}-error`. InputBase sets the native input's invalid state; accessible label and error description are applied to the actual input/textarea. Existing `inputProps["aria-describedby"]` ids are preserved alongside the error id. Icons are decorative.
- **Current usage:** ContactForm uses explicit name, email and five-row message fields. Field-specific input semantics remain visible at the call sites; shared presentation is implemented once.

```tsx
import FormField from "@/components/FormField";

<FormField name="email" label={t("email_label")} type="email" required
    error={fieldErrors.email} onChange={() => clearFieldError("email")} />
```

### Inputs / Fields

- **Style:** White background, 1px Field Border, Authority Ink text, 16px radius, and 16px horizontal padding.
- **Focus:** 3px Primary Green outline with a 3px offset.
- **Error:** MUI error color plus field-specific text and accessible field association.

### Navigation

The fixed navigation is a floating capsule (adapted from the reactbits.dev navbar). At the top of the page it is transparent and wide; after 48px of scroll it narrows and becomes frosted white glass. Links use Barlow Semi Condensed at 14px with a single highlight that slides between them. Mobile navigation moves into a compact glass menu with an explicit accessible name and state.

## Do's and Don'ts

### Do:

- **Do** let project imagery and shipped work provide the visual proof.
- **Do** let Primary Green lead actions, links, and focus.
- **Do** use Entrepreneurial Brick sparingly for recognition and selected signals.
- **Do** preserve generous whitespace and clear bilingual hierarchy.
- **Do** keep motion smooth, controlled, and supportive of reading order.

### Don't:

- **Don't** add shadows, colored glows, or hover elevation to buttons or CTAs.
- **Don't** turn brick into a competing primary action color or use it decoratively everywhere.
- **Don't** fabricate testimonials, results, client claims, or project metrics.
- **Don't** introduce gratuitous gradients, neon effects, or generic technology-dashboard styling.
- **Don't** make every surface a card or use shadow as decoration.
- **Don't** let interactive or 3D elements compete with the portfolio and contact journey.
