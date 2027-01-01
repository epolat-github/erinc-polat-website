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
    fontFamily: "Onest, sans-serif"
    fontSize: "clamp(3rem, 8vw, 8rem)"
    fontWeight: 700
    lineHeight: 1
  headline:
    fontFamily: "Onest, sans-serif"
    fontSize: "clamp(2rem, 4vw, 3rem)"
    fontWeight: 600
    lineHeight: 1.2
  title:
    fontFamily: "Onest, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 700
    lineHeight: 1.3
  body:
    fontFamily: "Onest, sans-serif"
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

**Site Font:** Onest, sans-serif (headings and text)  
**Navigation Font:** Barlow Semi Condensed, sans-serif

**Character:** Onest is plain but a little softer than the usual interface fonts, which shows in large headings and stays quiet in small text. One variable file covers all weights; it is loaded in `src/utils/fonts.ts` and set through the MUI theme, so no component sets a font of its own. Barlow Semi Condensed is the one exception and keeps the navigation compact and distinctive.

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
- **Current usage:** navbar contact CTA (`light` over the black hero, `dark` in the capsule and on other pages) the hero CTA and the contact form submit button (`primary`).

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
- **Current usage:** none at the moment; the navbar uses PillButton.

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
- **Current usage:** hero secondary link and, through `ProjectLink`, the home projects links, both with `ChevronIcon` and their own color. `ProjectBand` on the projects page uses `ProjectLink` too.

```tsx
import AnimatedTextLink from "@/components/AnimatedTextLink";

<AnimatedTextLink href="#works">Explore my work</AnimatedTextLink>
<AnimatedTextLink href="/projects" icon={null}>All projects</AnimatedTextLink>
```

### ChevronIcon

- **Path / import:** `src/components/ChevronIcon/index.tsx` / `@/components/ChevronIcon` (default export, no props).
- **Purpose:** Thin 7×12px right chevron in the surrounding text color, for quiet text links on the home page. Pass it to AnimatedTextLink: `<AnimatedTextLink href="#works" icon={<ChevronIcon />}>{label}</AnimatedTextLink>`.

### Entrance and Floating Motion

Reuse these wrappers rather than duplicating their animation behavior:

- **FadeInItem** — `src/components/FadeInItem/index.tsx`: opacity entrance when 40% visible. Props: `children`, `delay`, `duration` (default 0.6 seconds), `once` (default true), and `style`. Reduced motion uses a 150ms fade without delay.

```tsx
<FadeInItem duration={0.6} delay={0.14}>{description}</FadeInItem>
```

**WelcomeSection** has its own scroll-driven scene and does not use these wrappers; see its entry below.

### Footer

- **Path / import:** `src/components/Footer/index.tsx` / `@/components/Footer` (default export).
- **Purpose:** `variant="image"` (default, `ImageFooter`) is the closing statement over artwork used by the project detail and privacy pages. `variant="plain"` (`PlainFooter`) is a single muted 14px line with copyright, cookie settings and the privacy policy, centered and stacked below 900px; the home and projects pages use it, and the other pages follow once the home redesign is finished.
- **Props:** optional `variant`. Usage: `<Footer variant="plain" />` or `<Footer />`.
- **Controls:** "Cookie settings" (`footer.cookie_settings`) reopens `ConsentBanner` via `openConsentSettings()`; "Privacy policy" (`footer.privacy`) is a locale-aware link to `/privacy`. Both have 44px hit areas.
- **Image variant motion:** Fixed 5% horizontal and 36px vertical padding keeps layout and text stable. Only the artwork scales horizontally from full width to its inset frame on scroll; reduced motion keeps it at its final scale. The closing statement reuses `FadeInItem`.
- **Global motion:** There is no global `scroll-behavior: smooth` on `<html>`: it also animated Next.js's scroll reset on page changes and the browser's scroll restore on Back. In-page anchors glide through `SmoothAnchorScroll` and `src/utils/scroll.ts` (`glideToId`, `glideToTop`), instantly under `prefers-reduced-motion: reduce`.

### Cards / Containers

- **SingleImageRow** — `src/components/ProjectDetails/SingleImageRow/index.tsx`: contained gallery image on `semanticColors.surfaceSubtle` (`#F6F8FA`) opening the existing fullscreen modal. Props: `imageUrl`, `alt`, optional `containerStyle` (`sx` override), `onImageOpen(imageUrl, previewUrl?)` to delegate to a shared viewer. Usage: `<SingleImageRow imageUrl={url} alt={alt} />`. Media height is `clamp(220px, 56vw, 640px)`. Source aspect ratio limits responsive download width to the actual contained image width. Clicking captures the loaded thumbnail for the modal preview. With `onImageOpen`, the row delegates opening and does not render its local modal.
- **MultipleImageRow** — `src/components/ProjectDetails/MultipleImageRow/index.tsx`: gallery images on `semanticColors.surfaceSubtle` (`#F6F8FA`) using the same fullscreen modal. Props: `images` (`url`, `alt`), optional `containerStyle` (`sx` override), `onImageOpen(imageUrl, previewUrl?)` to delegate to a shared viewer. Usage: `<MultipleImageRow images={images} />`. Below 600px images stack, each with height `clamp(220px, 75vw, 400px)`; above, they share a row with height `clamp(280px, 45vw, 640px)`. Each image’s responsive download width accounts for its source aspect ratio and frame height. Clicking captures the loaded thumbnail for the modal preview. With `onImageOpen`, the row delegates opening and does not render its local modal.
- **WelcomeSection responsive behavior:** `heroLayout` in `WelcomeSection/index.tsx` sizes text and products as one composition with CSS variables. The products take the height left under the text: low screens cut them off at the bottom edge, tall ones enlarge them (stage up to 2000px wide), and any remaining height is shared above, between and below. Up to a 6:5 aspect ratio the upright arrangement applies (window across the stage, larger phones lower down). The title scales from 40px to 104px. Below 900px the wall shows one screen per tile.

- **Corner Style:** 12px for bento surfaces and 16px for project media.
- **Background:** White or Soft Surface, chosen to keep imagery primary.
- **Shadow Strategy:** Flat project cards; Bento Ambient only on feature panels.
- **Internal Padding:** 16px for compact content, 32px for feature-card text regions.

### Page and heading semantics

Home and project detail routes each render one `main` and one H1. The home H1 is the promise in `welcome_section.title`; the name stays in the page title, structured data and WhoAmISection. Home section titles use H2, with capability, process-card and project titles at H3; the contact section has only its H2. The projects page has its H1, an H2 for each kind of work and an H3 for each project. Project details use the project name as H1 with the existing visual H3 treatment. Footer copy is paragraph text. No new props are added to these sections; usage remains `<WelcomeSection />`, `<ProcessSection />`, `<MyWorksSection />`, `<Footer />`.

### Server and Client Composition

- **Project details top spacing** — `src/app/[locale]/projects/[slug]/page.tsx`: the main content row uses 112px top padding below 900px to clear the fixed navbar’s initial 80px height and leave a 32px gap before the project title. Desktop retains 144px top padding. No new component or props; applies to every project and both locales.

- **Projects page** — `src/app/[locale]/projects/page.tsx`: all projects in three sections by kind of work (`#mobile`, `#web`, `#integrations`), each with a centered heading and one `ProjectBand`, then `ClosingCta` and the plain footer. The introduction (`project_list.intro`) is one sentence whose words link to the sections through `SectionLink`. The `sections` array in the page holds order, colors and screens; names, highlights and summaries come from the project data, short texts from the `project_list` messages (`<key>_kind`, `_alt`, and optional `_fact` and `_more`, which replace the highlight and summary). Screens live in `public/projects-list` and `public/home/phones`.
- **ProjectBand** — `src/components/ProjectList/ProjectBand/index.tsx` (client): two or three projects side by side on one colored band, 24px from the screen edges, up to 1680px wide, 28px corners. From 1200px with a mouse, the column under the pointer or with keyboard focus opens (flex-grow 1.44 against 0.78, 600ms), shows the summary and brings a second phone forward or lifts the web pages. The text keeps the width of a narrow column in every state, so it never wraps anew. Below 900px it becomes a row of 296px cards to swipe. Props: `projects` (`slug`, `name`, `kind`, `fact`, `more`, `alt`, `background`, `type: "phones" | "windows"`, `screens`), `linkText`, `first` (on screen at load). Keep text under the `--top` distance when adding longer texts. Usage: `<ProjectBand projects={projects} linkText={t("cta_button_text")} first />`.
- **Entrances** — `src/utils/reveal.ts`: CSS animations shared by the home hero and the projects page. `textEntranceSx(delay)` is the hero's text entrance (opacity, 24px rise, 10px blur, 700ms; stagger neighbours by 90ms), `entranceSx(animation, waiting)` takes any animation and `introSx(animation)` plays on load only. They run inside **PageIntro** (on load, `data-intro="on"`; skipped when the page is restored further down; `onceScrollSettles` makes that check after Next.js has moved a linked page to its top) or **ScrollReveal** (once its top is 14% above the lower screen edge; only blocks below the screen at load wait, and without JavaScript everything is visible). **RevealText** (`component`, `delay`, `sx`) applies the text entrance. All three are in `src/components/ProjectList`. Reduced motion shows everything at once. Usage: `<ScrollReveal><RevealText component="h2" delay={90}>{title}</RevealText></ScrollReveal>`.

- **Project details navigation and closing** — `src/app/[locale]/projects/[slug]/page.tsx`: an `AnimatedTextLink` back to `/${locale}/projects` (`project_details.back_to_projects`, decorative `←`, no trailing icon) sits above the H1. The details column is a `StickyColumn` with `alignSelf: flex-start` and `minHeight: 80vh` on desktop, 40% wide from 900px and 34% from 1200px, capped at 520px (about 60-70 characters per line); the gallery takes the remaining width, and `getProjectImageSizes` in `src/utils/projectImageSizes.ts` derives image `sizes` from the same shares (`DETAILS_SHARE`), so change both together: it keeps its own height instead of stretching to the gallery, and long copy grows instead of overflowing. After the gallery, a right-aligned `AnimatedTextLink` points to the next project in data order, wrapping to the first (`project_details.next_project` with `{title}`; `project_click` with location `project_detail_next`), followed by `<Footer />` outside `main`; the page container keeps 32px bottom padding below 900px and 96px above.

- **Soft scroll follow** — `useSoftProgress(progress)` in `src/utils/useSoftProgress.ts`: with a mouse or trackpad a scroll-linked scene follows through a light spring (stiffness 170, damping 26, settles in about 0.4 seconds) while the page itself scrolls natively; touch screens follow directly, and a page restored half-way starts there. Used by `WelcomeSection`, `ContactPanel`, the contact `Reveal` and `ScreensRise` (`src/components/MyWorksSection/ScreensRise/index.tsx`, `children`: raises a home project's screens by 48px, on touch screens with a CSS scroll timeline). `ScrollText` has its own slower spring. Usage: `const progress = useSoftProgress(scrollYProgress);`.
- **Share cards** — `public/share/<home|projects>-<tr|en>.jpg` (1200×630), passed to `createPageMetadata` through `pageShareImage(page, locale, alt)` in `src/utils/seo.ts`. Their source is `scripts/share-card.html`; its first lines explain how to render them. Project details use the `share.jpg` built by `yarn images:share`, and the privacy page uses the portrait.
- **Page endings** — the projects page ends with `ClosingCta` (`title`, `text`, `buttonText`; the home contact texts with a button to `/#contact`) and the plain footer. Project details end with the next-project link and the artwork footer, whose card is the closing contact call.

- **Privacy page** — `src/app/[locale]/privacy/page.tsx`: a server-rendered KVKK/GDPR notice. No new component or props.
  - **Structure:** An `md` Container with the same top padding as the projects listing. The header holds an H1 (40px below 600px, 56px above), a muted "last updated" line and the intro. Each section follows as a `section` with a top border, a 24px bold H2, paragraphs and an optional bullet list. A closing line links the email as `mailto:`. Text is capped at 70ch with 1.7 line-height. `<Footer />` follows `main`.
  - **Content:** Lives under `privacy` in both locales. `sections` is an array of `{ title, paragraphs, items? }` read with `t.raw`, and `contact_line` uses an `<email>` rich-text tag.
  - **Updating:** When analytics, email or hosting services change, update the text and the `updated` date in both locales.
  - **Indexing:** The page is in the sitemap and covered by `yarn test:seo`.

- **ProcessSection** — `src/components/ProcessSection/index.tsx`: server-rendered `#process` section on `homeColors.softSurface` with a centered H2 and the client `ProcessStage`. No props; usage: `<ProcessSection />`. Copy lives under `process_section` in both locales.
- **ProcessStage** — `src/components/ProcessSection/ProcessStage/index.tsx`: a 456px stage (340px below 900px) with three cross-fading scenes (`DesignScene`, `DevelopmentScene`, `ImprovementScene`) and three `aria-pressed` step buttons. The 6s progress bar animation is the timer: `animationend` opens the next step, and keyboard focus, leaving the screen or a hidden tab pause it; the pointer does not. Reduced motion stops auto-advance. Scenes are positioned with `--k` (one pixel of the 1120px drawing) and switch to a phone layout below 720px; the improvement cards become a snap-scrolling row below 900px. The values on those cards are sample data. No props; usage: `<ProcessStage />`.
- **PoppedPhone** — `src/components/ProcessSection/ProcessStage/PoppedPhone.tsx`: decorative phone screen whose cards come out and leave dashed outlines behind. Main props: `src`, `width`, `height`, `cards` (slot in percent; `x`, `y`, `scale` in `--u` phone units), `ghost` colors, `order`, `loading`, `sx`. It needs `--u` and `--play` from `ProcessStage`, and the parent scene provides the accessible label. Usage: `<PoppedPhone src="/home/phones/fitlit-measurements.webp" width={760} height={1567} cards={cards} ghost={{ border: "#C6BBFF", background: "#F7F5FF" }} sx={{ left: "50%" }} />`.
- **WhoAmISection** — `src/components/WhoAmISection/index.tsx`: server-rendered introduction. No props; usage: `<WhoAmISection />`. A large statement (H2 plus paragraph, in `ScrollText`), a 76px round portrait (`public/home/erinc-portrait.webp`, a 460px crop of `public/erinc-polat.webp` with the whole head centred) with name and job title, and three divider-led capabilities: end-to-end development, AI-powered products and automation, AI for an existing product. Capabilities stack below 900px.
- **ScrollText** — `src/components/WhoAmISection/ScrollText/index.tsx` (client): heading and text as one large statement that darkens in one flowing sweep as it scrolls through the screen. H2 and P are inline inside one inline wrapper whose gradient is clipped to the text, so the soft edge (`10em`, about 20 letters, opacity 0.2 to 1 with an ease-out) runs on over wrapped lines without splitting or measuring the text. Scroll progress goes through a light `useSpring` and is written to `--reveal`; no global smooth scrolling. Plain dark text on the server, without JavaScript, once complete and with reduced motion. Props: `title`, `titleId`, `text`. Usage: `<ScrollText title={t("title")} titleId="about-heading" text={t("introduction")} />`.
- **MyWorksSection** — `src/components/MyWorksSection/index.tsx`: server-rendered selected projects on the home page. No props; usage: `<MyWorksSection />`. Header row (H2, lead, link to the projects list), then Fit&Lit wide, Actio and Quartiers side by side and Jourlay wide; one column below 900px. Projects are picked by slug, independent of the data order, and a missing slug throws. Texts come from `src/data/projects.*.ts`, alt texts from `my_works_section`.
- **ProjectItem** — `src/components/MyWorksSection/ProjectItem/index.tsx`: one project as an `article`: a colored stage that cuts its screens off at the bottom, then name (H3), role · highlight, summary and link. Props: `project` (`Project`), `linkText`, `background` (CSS background), `children` (screens in a row), optional `wide` (full row, text in columns from 900px). The stage is a pointer-only link hidden from assistive technology; the text link is the single tab stop. Both carry `project_click` with location `home_works`. Screens rise 48px with a CSS scroll timeline where supported and lift 8px on hover; neither happens with reduced motion. Usage: `<ProjectItem project={project} linkText={t("cta_button_text")} wide background="#ECE8FF">{screens}</ProjectItem>`.
- **PhoneScreen** — `src/components/MyWorksSection/PhoneScreen/index.tsx`: phone cutout image with a drop shadow that follows its outline (never a 1px ring: the side buttons push it off the body). Props: `src`, `alt`, `width`, `height`, `sizes` (about 1.6x the slot width), `sx` (width and top margin). Usage: `<PhoneScreen src="/home/phones/actio-events.webp" alt={alt} width={700} height={1446} sizes="360px" sx={{ width: 226, mt: "56px" }} />`.
- **ProjectLink** — `src/components/MyWorksSection/ProjectLink/index.tsx` (client): `AnimatedTextLink` in ink at weight 500 with `ChevronIcon`, navigating through the locale-aware router `Link`. Write `href` without the locale. Usage: `<ProjectLink href="/projects">{t("cta_button_text")}</ProjectLink>`.
- **Home page styles** — `src/utils/homeStyles.ts` holds the shared colors (`homeColors`), container, heading and lead styles of the home sections and the projects page. Phone cutouts live in `public/home/phones`; replace a file under a new name, because optimized copies are cached by address.
- **FadeInItem** explicitly declares its client boundary so server-rendered sections can pass content as children. Props, timings and reduced-motion behavior remain as documented above.

### Localization and Image Descriptions

- UI messages live in `src/locales/tr.json` and `src/locales/en.json` with matching keys and interpolation variables. The project-detail external CTA uses `project_details.visit_project` through server-side `getTranslations` with the route locale.
- **WelcomeSection** — `src/components/WelcomeSection/index.tsx`: no props; usage: `<WelcomeSection />`. Black full-viewport hero in a sticky scene with 950px of extra scroll. Framer Motion (`useScroll` + `useTransform`) shrinks the hero into the middle of a 3×3 project wall (scale 0.42, 0.54 below 900px) while the text blurs out and the products move to the middle of the tile, where they show in full; the faded text also becomes `visibility: hidden`, so its links take no focus. Timings are fractions of the scene progress. The scene follows the scroll through `useSoftProgress`. On load it opens with a CSS animation of about 1s (`textEntranceSx` and `introSx` in `src/utils/reveal.ts`): title, lead and links sharpen and rise one after another while the products settle into place. It starts with the first paint, blocks nothing, and is switched off through `data-intro="off"` when the page is restored further down. Reduced motion keeps only the static black hero at one viewport height.
- **HeroStage** — `src/components/WelcomeSection/HeroStage/index.tsx`: the three featured products without a fade or captions. Three lights behind them breathe slowly (opacity 0.35 to 1, scale 0.9 to 1.15, over 5, 6.5 and 8 seconds each way); this is a CSS animation of opacity and transform only, paused off screen and still with reduced motion. Opening: the window rises 14px and the phones 26px into place over 900ms, without fading or scaling. Each phone stands on a dark body that carries its glow, and its picture uses `decoding="sync"`, so both appear in the same frame; on a slow network the picture fades in on the dark body. No props; usage: `<HeroStage />` inside a box that sets its size and the `--window-width`, `--phone-width`, `--phone-top`, `--phone-inset` and `--stage-width` variables. Alt text comes from `welcome_section`.
- **ProjectWall** — `src/components/WelcomeSection/ProjectWall/index.tsx`: no props; usage: `<ProjectWall />` inside a positioned box that sets `--wall-gap` and `--wall-radius`. Eight decorative tiles (hidden from assistive technology) around the box. Images load on the first scroll or 2.5s after mount. Edit the `tiles` array to change a screen.
- `WhoAmISection` reads the portrait description from `who_am_i_section.portrait_alt`. Project feature and gallery image descriptions remain in their existing locale-specific `src/data/projects.tr.ts` and `src/data/projects.en.ts` records, describing the screen shown rather than repeating a generic image label. Cards, rows and modals receive the selected locale's `alt` unchanged.
- `FullScreenImageModal` preserves a supplied `alt`, including an intentional empty string; when absent it uses `accessibility.project_image`. The close control continues to use `accessibility.close_image`.
- **Navbar** — `src/components/Navbar/index.tsx`: no props; usage: `<Navbar />`. **Capsule:** the header is a transparent, click-through wrapper fixed 16px from the top; the 64px capsule inside (16px radius) keeps the 80px clearance that page top paddings assume. At rest it has no background, border, shadow or inner padding and is capped at 1152px with the same 16px / 24px outer gutters as the pages' MUI `lg` Container, so the logo and CTA line up with page content. After 48px of scroll (`useScrollTrigger`) it narrows to 1080px, takes 12px / 20px inner padding and gains 72% white, `blur(24px) saturate(1.4)`, a Field Border at 70% and a soft `0 8px 32px` ink-8% container shadow (buttons stay shadow-free); all of this transitions over 500ms `ease`. Below 900px it stays full width. **Light state:** while an element with `data-navbar-surface="dark"` is behind the bar on the home page, the logo (`public/logo-light.webp`), links, highlight, LanguageSelector and menu trigger use light colors and the capsule stays open; once the surface has moved away it becomes the normal capsule. An IntersectionObserver watches a 1px line through the middle of the bar, so transforms count too. The surface counts only while it spans at least 75% of the window, so the small hero tile passing behind the bar later does not switch it back. With reduced motion the element marked `dark-static` is watched instead, which ends above the hero products. Other pages keep the normal colors. The contact CTA is a PillButton. **Desktop layout:** logo, a light `/` divider and the four section links on the left; LanguageSelector and the contact CTA on the right. **Sliding highlight:** one absolutely positioned Soft Surface pill (12px radius, Field Border 60%) moves under the hovered or keyboard-focused link with `translateX` and width (300ms `ease`); it jumps into place when hidden instead of sweeping in, and fades out when the pointer or focus leaves the nav. Links turn green on hover and shrink to 0.96 while pressed. **Mobile:** the trigger is two plain lines in a 44px area that turn into an X; it opens and closes `MobileMenu`, which lies under the bar, so the logo and contact CTA stay usable and the bar drops its capsule meanwhile. Reduced motion removes the capsule, highlight-slide, press and icon transitions. The contact CTA label comes from `navbar.cta_button_text` (separate from the hero CTA, because the navbar pill is `nowrap` and must stay short; its `textTransform: uppercase` is overridden by the theme's inline `textTransform: none` on buttons, so it renders as written). Desktop and mobile home controls are locale-aware `Link` anchors to `/` and use `navbar.home` for their accessible name, with an empty alt on the redundant logo image. Both navigation menus render native links targeting localized home sections through `/#about`, `/#process`, `/#works` and `/#contact`, including from nested project routes. The mobile home control, menu trigger and contact CTA have a 44px minimum hit-area height; the menu trigger is at least 44px wide. Logo artwork remains 75×25px on mobile.
- **MobileMenu** — `src/components/Navbar/MobileMenu/index.tsx` (client, below 900px): full-screen sheet with the four section links as large headings (600, `clamp(34px, 10.4vw, 48px)`) and both languages at the bottom; black over the home hero, white elsewhere. It opens downward in 500ms (`clip-path`) while the links sharpen and rise like the page headings, 60ms apart, and closes upward in 380ms; at once with reduced motion. While open, `main` and `footer` are `inert` and the page does not scroll; Escape closes it and returns focus to the trigger, and so does widening the window. Props: `id`, `open`, `dark`, `links` (`titleTranslationKey`, `to`), `onClose`. Usage: `<MobileMenu id={MENU_ID} open={isMenuOpen} dark={light} links={sectionButtons} onClose={closeMenu} />`.
- **LanguageSelector** — `src/components/LanguageSelector/index.tsx`: optional `light` (default `false`) for light text on a dark surface; usage: `<LanguageSelector light={overDarkSurface} />` in Navbar on desktop; `MobileMenu` has its own language links. A locale-aware `Link` anchor displays the active locale as EN or TR; its real `href` and `hrefLang` target the other language while retaining the current pathname. Client navigation uses `replace`, preserving the existing history behavior. Uses 14px semibold primary text, a localized accessible name identifying the target language, a minimum 44×44px hit area and the shared keyboard focus treatment.
- Contact social icons have empty alts because adjacent localized link text already names each action. Decorative footer artwork also keeps an empty alt. Brand names remain unchanged between locales.

### Image Loading

- **AmbientVideo** — `src/components/AmbientVideo/index.tsx`: silent looping screen recording without controls. Props: `src` (H.264), `poster`, `width`, `height`, optional `av1Src` (same clip as AV1, sharper at a smaller size), `label` (omit for decoration, which is then hidden from assistive technology), `eager` (poster in the server HTML, for a video visible on load) and `sx`. Usage: `<AmbientVideo src="/home/jourlay-home.mp4" av1Src="/home/jourlay-home-av1.mp4" poster="/home/jourlay-home-poster.webp" width={1560} height={916} label={t("jourlay_alt")} />`. The poster loads 600px before the video is reached and the file only once visible; it pauses off screen and stays on the poster with reduced motion. Use VideoRow when the visitor should control playback.
- **VideoRow** — `src/components/ProjectDetails/VideoRow/index.tsx`: project walkthrough video in the gallery frame (`semanticColors.surfaceSubtle`, 12px radius from 600px, full width, 16:9). Props: `url` (H.264 MP4 under `public/`), `poster`, `label` (accessible description; TR and EN), optional `hasSound` (default `false`; the MP4 has a soundtrack), optional `mobile` (`{ url, poster }`: a 4:5 cut for phones; below 600px the frame becomes 4:5 and only that file and poster download, via `<source media>` and a responsive background), optional `fullVideoId` (YouTube id of the full-length cut), optional `clip` (default `false`; tapping always toggles playback and there is no fullscreen button), optional `containerStyle` (`sx` override). Usage: `<VideoRow url="/projects/jourlay/jourlay-showcase.mp4" poster="/projects/jourlay/jourlay-showcase-poster.webp" label="Jourlay walkthrough" />`. Muted, looping and inline, without native controls; `preload="none"`. The whole frame is a `ButtonBase`: click, tap, Enter or Space toggles playback, and its label reads `accessibility.play_video` / `pause_video` with the video label (TR and EN). It plays while at least half of it is visible and pauses when it leaves; a visitor's own pause is kept until they play it again. While paused, a centered play icon shows (72px circle above 900px, 56px below; 90% white with a 12px backdrop blur and a Field Border, no shadow), fading out over 200ms when playback starts. With reduced motion it never starts on its own, so the icon is the way in, and the icon only fades. A 40px (44px from 900px) round fullscreen button sits in the top-right corner (8px inset, 12px from 900px) with the same 90% white surface; it plays the video and opens it full screen (`requestFullscreen` on the video, with native controls while full screen and a landscape orientation lock where allowed; `webkitEnterFullscreen` on iPhone Safari). Below 600px the frame runs edge to edge (past the 16px page padding, no radius) and tapping anywhere on it opens full screen instead of toggling playback, because the page inside the video is too small to read on a phone. Labels use `accessibility.fullscreen_video` (TR and EN). With `hasSound`, a labeled pill (`accessibility.watch_with_sound`, speaker icon, 40px high, 44px from 900px, same 90% white surface) sits in the bottom-left corner. Playback still starts muted because browsers block autoplay with sound; the pill unmutes and restarts the video from the beginning, then morphs into a round mute toggle (`mute_video` / `unmute_video`) that never rewinds. The button is `VideoRow/SoundButton.tsx` (props: `text`, `ariaLabel`, `collapsed`, `crossed`, `onClick`, optional `sx`; usage: `<SoundButton text="Watch with sound" ariaLabel="Mute" collapsed={started} crossed={muted} onClick={toggle} />`): the label fades in 200ms while the pill narrows to a circle over 500ms around a fixed speaker, and on mute the two sound waves morph into a cross over 320ms (Framer Motion `d` interpolation), both with `cubic-bezier(0.2, 0, 0, 1)`. Reduced motion switches instantly. With `fullVideoId`, a matching pill with a play icon (`accessibility.watch_full_video`) sits in the bottom-right corner; it opens the cut in `YouTubeModal` and pauses this video until the dialog closes. Pill text is 15px, 13px below 600px, and its play icon hides below 360px so both pills fit one row. The pill plays in place at every width; below 600px tapping the frame still opens full screen, and the first opening starts with sound. Video rows are not part of the fullscreen image sequence. Videos come from the separate Remotion project (`portfolio-videos`); render them at 1920×1080 with `--crf=27 --x264-preset=slow` for the web.
- **ClipsRow** — `src/components/ProjectDetails/ClipsRow/index.tsx`: two short 9:16 loops of single moments side by side, composed from `VideoRow` with `clip`. Prop: `clips` (`AssetVideo[]`: `url`, `poster`, `label`). Usage: `<ClipsRow clips={[{ url, poster, label }]} />`. Same frame and row height as MultipleImageRow from 600px; stacked at `clamp(400px, 125vw, 600px)` below it. Prefer these MP4s over GIF or animated WebP: they are smaller, can be paused and respect reduced motion. Render them on `#F6F8FA` (`surfaceSubtle`) so the frame is seamless.
- **ImageGallery** — `src/components/ProjectDetails/ImageGallery.tsx`: client component composing the existing SingleImageRow, MultipleImageRow, VideoRow and ClipsRow with one shared fullscreen viewer for the images. Prop: `assetRows` (`AssetRow[]`: `SINGLE`, `MULTIPLE`, `VIDEO` or `CLIPS` rows). Usage: `<ImageGallery key={slug} assetRows={assetRows} />`. Retains the existing project assets Stack layout and page order, flattening all rows into one navigable sequence. Opens the clicked image, reuses loaded thumbnails on navigation, and wraps from the final image to the first and back. Only the selected full-quality image is mounted; no adjacent-image prefetch. The parent keys by project slug to reset selection between projects. Rows retain their local modal behavior when used without `onImageOpen`.

- Active portfolio `fill` images declare `sizes` matching their layout: project cards divided by image count, gallery rows divided by image count, and a modal capped at 900px. Footer artwork uses `100vw` to cover its full-width transformed state.
- Existing gallery `containerStyle` overrides should keep the declared image width in mind. On the home page, ask for about 1.6x the slot width at quality 90: the screenshots are full of small text.
- Next Image uses default quality 75 for project cards. Project gallery images and the fullscreen viewer use quality 90: this is a portfolio, and the screenshots are full of text that blurs at lower quality. `next.config.mjs` allows 75 and 90. Source assets remain intact and are not downscaled, so the enlarged viewer can use their full resolution.
- Gallery and modal aspect ratios come from `src/data/project-image-dimensions.json`, generated from the original assets by `scripts/generate-project-image-dimensions.mjs`. Refresh with `yarn images:metadata`; `predev` and `prebuild` also refresh it. Unknown sources fall back to width-only sizing. Custom gallery `containerStyle` changes to media dimensions need corresponding sizing updates.
- Responsive device sizes include 320px and 480px, alongside Next's larger defaults, so small screens can select appropriately sized files.
- On the home page the Jourlay poster is preloaded with high priority and the two hero phones load eagerly. Everything else, the project wall included, loads later.
- **YouTubeModal** — `src/components/YouTubeModal/index.tsx`: 16:9 YouTube player in the same blurred dark viewer as FullScreenImageModal. Props: `isOpen`, `onClose`, `videoId`, `title` (accessible name). Usage: `<YouTubeModal isOpen={open} onClose={close} videoId="ZimFF7cSusk" title={label} />`. The iframe (`youtube-nocookie.com`, autoplay with sound, `rel=0`, player language from the locale) mounts only while open, so nothing is requested from YouTube before and closing stops playback. Capped at `MODAL_MAX_WIDTH` and the viewport minus 32px margins (8px below 600px). The 44px close button sits in a 56px row above the player because YouTube's own controls use its corners. The privacy policy has a matching YouTube section; keep them in step.
- **FullScreenImageModal** — `src/components/FullScreenImageModal/index.tsx`: contained image viewer. Props: `isOpen`, `onClose`, optional `imageUrl`, `alt`, `previewUrl` (the loaded thumbnail’s exact `currentSrc`), `navigation` (`index`, `count`, `onPrevious`, `onNext`). Usage: `<FullScreenImageModal isOpen={open} onClose={close} imageUrl={url} previewUrl={previewUrl} alt={alt} />`. Reuses the loaded preview immediately until the quality-90 image finishes decoding; a failed full-size request leaves the preview visible. Only the opened modal loads its high-quality image, eagerly and with high fetch priority. Its positioned image frame is capped at `MODAL_MAX_WIDTH` (1600px, from `src/utils/projectImageSizes.ts`, shared with `getModalImageSizes`) or the viewport width minus 64px, so opening an image always enlarges it beyond its gallery slot. Its height is capped at `90vh` and the viewport height minus 64px; `sizes` accounts for the source aspect ratio and both bounds while retaining browser DPR selection. When `navigation.count > 1`, a 56px footer outside the image holds 44×44px previous/next controls and a localized live position counter. Image height and responsive source sizing subtract the footer height. Left/right arrow keys navigate while open; modified shortcuts are ignored and Escape retains normal close behavior. Without navigation or with only one image, the footer is hidden. Navigation and loading/error messages use matching accessibility keys in both locales. If no loaded preview exists, a labeled progress indicator appears while loading; an error message replaces it if loading fails. **Shared element transition:** opening and closing animate the image between its gallery thumbnail and the viewer (`src/utils/sharedImageTransition.ts`). The viewer finds the thumbnail by its `data-project-image-url` attribute, so rows only need to keep that attribute on their `next/image`. A fixed copy of the image flies between the two painted `object-fit: contain` rectangles with one uniform scale (420ms open, 360ms close, `cubic-bezier(0.2, 0, 0, 1)`) above the dialog, while the viewer image stays hidden underneath. The open image's gallery thumbnail stays hidden for the whole time the viewer is open (navigating hides the new image's thumbnail and shows the previous one) and reappears when the closing copy lands, or immediately on a fade close. The backdrop and controls keep the dialog's fade (420ms in, 300ms out). Closing after navigating flies back to the current image's thumbnail. It falls back to the plain fade with reduced motion, when the thumbnail has not loaded (no `previewUrl`), or when the target thumbnail is off screen. Arrow navigation inside the viewer does not animate.

### ChipRow

- **Path / import:** `src/components/ProjectDetails/ChipRow/index.tsx` / `@/components/ProjectDetails/ChipRow` (default export).
- **Purpose:** Wrapping project tags with `semanticColors.surface` and `semanticColors.textMuted`.
- **Props:** `labels` (string array), optional `containerProps` (`StackProps`) and `chipProps` (`ChipProps`) for overrides.
- **Usage:** `<ChipRow labels={["React", "Next.js"]} />`.

### ContactSection

- **Path / import:** `src/components/ContactSection/index.tsx` / `@/components/ContactSection` (default export).
- **Purpose:** Server-rendered closing section (`#contact`, 96px scroll margin for the navbar): heading, lead, `ContactForm`, and links to email, LinkedIn, GitHub and the résumé inside `ContactPanel`. DOM order is heading, form, links; from 900px the form takes the right column and stretches, so its button ends level with the last link. The form sits directly on the art, without a card; its fields share the hairlines of the link list. The H2 carries `data-analytics-section="contact"`.
- **Parts:** `ContactPanel` (`children`) is the dark art panel. It narrows from full width to 1120px with 28px corners while a pre-blurred picture fades in over the sharp one (no CSS blur), and it holds the `SnackbarProvider`. `Reveal` (`children`, `sx`) fades a block in as its top moves from 40px to 240px above the screen bottom; focus inside shows it at once. Both show their final state without JavaScript and under reduced motion.
- **Usage:** `<ContactSection />` (no props).

### ContactForm

- **Path / import:** `src/components/ContactSection/ContactForm/index.tsx` / `@/components/ContactSection/ContactForm` (default export).
- **Purpose:** Optional topic choice, name, email and message with client validation, first-error focus, a live status, snackbars, analytics events, and the honeypot and `elapsed_ms` bot checks that `sendEmail` evaluates. Topics are real radios styled as 34px pills (14px text, 26% white border, solid white when chosen) inside 44px tall labels. The white opens as a circle from the pressed point (from the middle with the keyboard) in 520ms, closes in 340ms, and the pill dips to 95% while pressed; with reduced motion it switches at once. Clicking the chosen one or pressing Space on it clears it. Keys and English email labels live in `ContactSection/topics.ts`, shared with `sendEmail`, which ignores unknown values and adds the label to the email and its subject. From `md` the form is at least 496px tall, so the message field can hand its spare height to the error lines; while name and email sit side by side, the panel does not grow.
- **Props:** required `labelledBy`, the id of the heading that names the form. Needs a `SnackbarProvider` above it.
- **Usage:** `<ContactForm labelledBy="contact-heading" />`.

### FormField

- **Path / import:** `src/components/FormField/index.tsx` / `@/components/FormField` (default export; named type `FormFieldProps`).
- **Purpose:** Labelled native input or textarea for dark surfaces: visible 13px label and 16px text over a single hairline, no box. A textarea grows with its text up to 12 lines (`field-sizing: content`, drag handle where unsupported) and takes spare height in a stretched column. The line turns white and 2px thick on focus and light red (`#FFB4AB`), with a message below, on error. The message opens and closes its height in 320ms while its text slides out from under the line; at once with reduced motion. Autofill stays transparent. `fieldLabelSx` is exported for group labels such as the topic legend. Validation stays with the form.
- **Props:** required `name` (also the `id`) and `label`; optional `error` (localized message, linked through `aria-describedby`), `rows` (renders a textarea starting at this many rows), `onChange`, `type`, `autoComplete`, `inputMode`, `placeholder`, `required`.
- **Usage:** `<FormField name="email" label={t("email_label")} type="email" required error={fieldErrors.email} onChange={() => clearFieldError("email")} />`.

### Inputs / Fields

- **Style:** Lines on the dark contact panel: no fill or box, a 1px bottom line at 50% white (at least 3:1 on the art), white 16px text, and a 13px `#D6D5E2` label above, flush with the line.
- **Focus:** The line turns white and 2px thick and the label turns white; topic pills get a 2px white outline with a 2px offset. Forced-colors mode shows a full outline.
- **Error:** Light red line and text with accessible field association.

### Navigation

The fixed navigation is a floating capsule (adapted from the reactbits.dev navbar). At the top of the page it is transparent and wide; after 48px of scroll it narrows and becomes frosted white glass. Links use Barlow Semi Condensed at 14px with a single highlight that slides between them. Mobile navigation opens a full-screen sheet with large links under the bar.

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
