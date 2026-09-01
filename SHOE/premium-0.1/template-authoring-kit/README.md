# Marketplace Template Authoring Kit

This is the single starting point for building Standard and Premium Marketplace website templates. The downloadable ZIP contains the complete guides, AI prompts, and a working Next.js starter project in one folder.

## Download

[Download the complete authoring kit (ZIP)](https://drive.google.com/file/d/1M1BnG7_mvdZTf-Vsg5ALxzymMwaV0WIu/view?usp=sharing)

No new database or form field is required for this link. Add the same public URL near the top of the in-app Marketplace Template Developer Guide so developers can open it from the existing **Read template guide** dialog.

## What is included

```text
marketplace-template-authoring-kit/
├── README.md
├── package.json
├── tools/
│   └── marketplace-template-validator.cjs
├── guides/
│   ├── marketplace-template-developer-guide.md
│   ├── standard-template-guide.md
│   └── premium-template-guide.md
├── prompts/
│   ├── marketplace-template-master-prompt.md
│   └── marketplace-template-ai-restructure-prompt.json
└── example/
    └── marketplace-template-starter/
        ├── marketplace-template.json
        ├── package.json
        ├── package-lock.json
        ├── next.config.ts
        ├── public/
        └── src/
```

The bundle has one README. Generated folders, dependencies, secrets, nested archives, and duplicate README files are excluded.

## Start here

1. Read the [complete developer guide](guides/marketplace-template-developer-guide.md).
2. Read the tier-specific checklist:
   - [Standard template guide](guides/standard-template-guide.md)
   - [Premium template guide](guides/premium-template-guide.md)
3. Copy the entire [starter project](example/marketplace-template-starter/).
4. For AI-assisted conversion, paste the [master implementation prompt](prompts/marketplace-template-master-prompt.md) unchanged and attach the complete developer guide.
5. Use the [machine-readable restructuring prompt](prompts/marketplace-template-ai-restructure-prompt.json) only when an automation needs JSON.

## Contact forms

Use the shared Marketplace `POST /site-contact` endpoint for contact,
reservation, and enquiry forms. The server routes each submission by
`siteData.project.id` to the published merchant's `businessEmail`; templates do
not need their own API route, Nodemailer package, SMTP variables, or hard-coded
recipient. See section 10.4 of the [developer guide](guides/marketplace-template-developer-guide.md)
and the starter's `src/app/contact/page.tsx` for the canonical implementation.

## Standard and Premium

Standard and Premium use the same strict source package. Do not maintain two starters.

| Capability                            | Standard | Premium     |
| ------------------------------------- | -------- | ----------- |
| Manifest v2 strict contract           | Required | Required    |
| Live content editing                  | Required | Required    |
| Selected-page filtering               | Required | Required    |
| Static export and base-path support   | Required | Required    |
| Complete committed base design        | Required | Required    |
| Project design overrides              | Locked   | Enabled     |
| `themeSchema` and theme CSS variables | Optional | Recommended |

The included starter is valid for Standard and is Premium-ready.

## Create a template

1. Copy the complete `example/marketplace-template-starter` directory outside this kit.
2. Run the unchanged starter and confirm it passes validation.
3. Replace the demo values in `src/data/site-data.json`.
4. Redesign the components and CSS while preserving the live-preview provider and exact preview marker contract.
5. Change a content field atomically in the data file, manifest schema, component, and exact marker.
6. Keep every route destination filtered through `requirements.requiredPages`. Ensure any button/CTA destination `select` options in `editorSchema` match declared `pages[].id` values.
7. Run lint and the standalone Marketplace validator.
8. Let the validator create and verify the final upload ZIP.

Keep these files and protocol strings unchanged until the copied starter passes its first validation:

```text
marketplace-template.json
next.config.ts
src/lib/siteDataContext.tsx
src/lib/utils.ts
src/app/layout.tsx

MARKETPLACE_PREVIEW_SITE_DATA
MARKETPLACE_PREVIEW_READY
MARKETPLACE_PREVIEW_FOCUS_PAGE
```

## Validate before upload

The kit includes a standalone validator for Node.js 20 or newer. It uses the
same manifest, ZIP-policy, probe-content, selected-page, and empty-state
contract code as the Marketplace server. Developers do not need the server
repository.

Run from this authoring-kit directory:

```bash
npm run validate -- /absolute/path/to/the/copied-template
```

The validator creates an isolated source-only snapshot, installs its
dependencies, runs both validation builds with a non-empty base path, and
inspects the exported HTML. It does not replace the developer's site-data file
or build folders.

AI agents and CI can request one machine-readable result:

```bash
npm run validate -- /absolute/path/to/the/copied-template --json
```

`--skip-install` and `--skip-build` are diagnostic shortcuts only. A final pass
must not use either flag.

## Package a finished template

Run from this authoring-kit directory:

```bash
npm run package:template -- /absolute/path/to/the/template \
  --output /absolute/path/to/marketplace-template.zip
```

This command creates a clean ZIP in a temporary location, validates that exact
archive from a fresh extraction, and publishes the requested output file only
after every check passes. It refuses to replace an existing output unless
`--force` is supplied.

The Marketplace server still revalidates every upload as the authoritative
security boundary.

## Ready checklist

- The base design is complete on desktop and mobile.
- Manual theme overrides visibly affect the real design on every package tier.
- Every merchant-visible value comes from the template-specific `siteData.content` tree.
- No editable marker has a `data-preview-static` ancestor.
- No selected-page export links to an unselected route.
- Lint and the complete standalone preflight pass.
- The ZIP was created by `package:template` and contains no generated output, dependencies, secrets, logs, build-info files, or nested ZIP files.
