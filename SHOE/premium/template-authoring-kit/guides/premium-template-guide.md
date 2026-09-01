# Premium Marketplace Template Guide

Premium uses the exact same strict package structure, content-editing contract, and manual design customization as Standard. Premium additionally enables AI-assisted design; it does not replace or weaken any Standard requirement.

## Begin with the Standard contract

Complete every item in the Standard Marketplace Template Guide first: manifest v2 strict mode, complete `siteData.content`, live preview, exact markers, selected-page filtering, empty-state safety, static export, base-path support, and clean ZIP packaging.

The default design must still be complete. Project overrides are optional, so the template can never depend on an override being present.

## Add precise theme support

Declare supported design tokens in `marketplace-template.json`:

```json
{
  "themeSchema": {
    "version": 1,
    "tokens": [
      "colors.primary",
      "colors.secondary",
      "colors.accent",
      "colors.background",
      "colors.text",
      "typography.headingFont",
      "typography.bodyFont",
      "typography.baseSize",
      "spacing.heroMinHeight",
      "spacing.sectionPadding"
    ],
    "defaults": {
      "colors": {
        "primary": "#2563eb",
        "secondary": "#0f172a",
        "accent": "#14b8a6",
        "background": "#ffffff",
        "text": "#0f172a"
      },
      "typography": {
        "headingFont": "Inter",
        "bodyFont": "Inter",
        "baseSize": "16px"
      },
      "spacing": {
        "heroMinHeight": "72vh",
        "sectionPadding": "5rem"
      }
    }
  }
}
```

Read the merged flat values from `siteData.template.structure.theme`, expose them as CSS variables, and consume the variables in real components:

```tsx
const theme = siteData.template?.structure?.theme;
const themeStyle = {
  '--brand-color': theme?.primaryColor ?? '#2563eb',
  '--brand-secondary': theme?.secondaryColor ?? '#0f172a',
  '--brand-accent': theme?.accentColor ?? '#14b8a6',
  '--page-background': theme?.backgroundColor ?? '#ffffff',
  '--page-text': theme?.textColor ?? '#0f172a',
  '--hero-min-height': theme?.heroMinHeight ?? '72vh',
  '--section-padding': theme?.sectionPadding ?? '5rem',
} as React.CSSProperties;
```

Apply these variables to buttons, links, accents, backgrounds, text, headings, cards, hero layout, spacing, and other declared design targets. Add `data-design-section` markers when the design needs exact section-level targeting.

## Premium rules

1. Do not create a separate Premium source branch.
2. Do not let AI design generation rewrite the uploaded template source; project overrides remain JSON.
3. Do not hardcode a customizable brand value inside components while declaring the corresponding token.
4. Keep safe CSS fallbacks for every optional theme value.
5. Verify changed colors, fonts, scale, spacing, hero height, cards, and buttons visibly affect the real preview.
6. Re-run the complete strict content contract after theme wiring.

## Premium ready checklist

- Every Standard checklist item passes.
- The default theme is complete without overrides.
- `themeSchema` accurately declares supported tokens.
- Components read merged `structure.theme` values.
- CSS variables visibly affect the intended design.
- Empty or invalid optional theme values fall back safely.
- The same source ZIP can be used for Standard or Premium catalog assignment.

The downloadable Marketplace starter already implements this shared Standard/Premium structure.
