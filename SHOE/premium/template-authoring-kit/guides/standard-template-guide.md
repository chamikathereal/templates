# Standard Marketplace Template Guide

Use this checklist together with the complete Marketplace Template Developer Guide. A Standard template is a complete production website package; it is not a reduced or partially editable Premium template.

## Required structure

```text
template-root/
├── marketplace-template.json
├── package.json
├── package-lock.json
├── next.config.ts
├── public/
└── src/
    ├── app/
    ├── components/
    ├── data/site-data.json
    └── lib/siteDataContext.tsx
```

The ZIP must contain these files at its root. Never include an extra parent directory, `node_modules`, `.next`, `out`, secrets, caches, logs, or another ZIP.

## Standard requirements

1. Use manifest version `2`, visual-editing contract version `1`, and strict mode.
2. Put every merchant-visible or behavioral value below `siteData.content`.
3. Read live UI values through `useSiteData()`; do not import demo JSON directly into page components.
4. Preserve the exact preview protocol strings and mount `SiteDataProvider` around the complete site.
5. Add exact page, field, list, and item markers to real visible targets.
6. Never put an editable marker on or beneath `data-preview-static`.
7. Keep empty fields, image slots, list containers, false values, and zero values mounted.
8. Use current array indexes in marker paths and keep repeated cards atomic.
9. Filter every route destination using `requirements.requiredPages`.
10. Produce a static export and support a non-empty Marketplace base path.

## Design behavior

The committed design must be finished and attractive without depending on project theme overrides. Standard projects start with the template's base CSS and default theme values in `site-data.json`, then may apply manual project-level design changes.

Include `themeSchema` and CSS-variable wiring when the package needs precise controls. Standard exposes the manual Agent Design panel; Premium adds AI-assisted design. The same source package can be listed as Standard or Premium without maintaining branches.

## Validation

Run inside the template:

```bash
npm install
npm run lint
npm run build
NEXT_PUBLIC_SITE_BASE_PATH=/template-test npm run build
```

Then run from the authoring-kit root:

```bash
npm run validate -- /absolute/path/to/template
npm run package:template -- /absolute/path/to/template --output /absolute/path/to/template.zip
```

The final run must not use `--skip-build` or `--skip-install`. Upload only the
ZIP published by `package:template`; it validates the exact clean archive from
a fresh extraction.

## Ready checklist

- The base design is complete on desktop and mobile.
- Every editable path has a real exact target.
- No editable target has a static ancestor.
- No selected-page export links to an unselected page.
- Lint, normal build, base-path build, and strict validation pass.
- The clean ZIP has `marketplace-template.json` at archive root.

Start from the downloadable Marketplace starter ZIP instead of assembling contract files from unrelated snippets.
