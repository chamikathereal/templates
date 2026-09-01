[marketplace-template-guide-version]: # '9'

# Marketplace Template Developer Guide

Use this guide to build, test, package, and submit a website template to the Marketplace. It contains only the requirements a template developer needs.

> **Start in one place:** open `README.md` at the authoring-kit root. It links the complete guide, validated starter, exact example files, master prompt, commands, and Standard/Premium decision.

> **Download the complete kit:** [Marketplace Template Authoring Kit (ZIP)](https://drive.google.com/file/d/1M1BnG7_mvdZTf-Vsg5ALxzymMwaV0WIu/view?usp=sharing). It includes the standalone validator; use the newest copy before every submission.

> **Fastest safe approach:** copy the complete validated starter at `example/marketplace-template-starter`, change its demo data and design without changing the protocol strings or contract structure, run the full validator, and upload one clean ZIP file.

> **AI-assisted implementation:** copy `prompts/marketplace-template-master-prompt.md` unchanged, attach this complete guide, and give the coding agent access to the template directory. The prompt requires implementation, validation, and clean packaging—not only an audit.

## Contents

1. [What you must submit](#1-what-you-must-submit)
2. [How a Marketplace template works](#2-how-a-marketplace-template-works)
3. [Required project and ZIP structure](#3-required-project-and-zip-structure)
4. [Create the Next.js project](#4-create-the-nextjs-project)
5. [Create the template manifest](#5-create-the-template-manifest)
6. [Create the demo site data](#6-create-the-demo-site-data)
7. [Configure static export](#7-configure-static-export)
8. [Add the live-preview data layer](#8-add-the-live-preview-data-layer)
9. [Connect the layout header and footer](#9-connect-the-layout-header-and-footer)
10. [Build pages and field focus targets](#10-build-pages-and-field-focus-targets)
11. [Test the template](#11-test-the-template)
12. [Create the ZIP package](#12-create-the-zip-package)
13. [Upload or resubmit](#13-upload-or-resubmit)
14. [Final checklist](#14-final-checklist)
15. [Common errors](#15-common-errors)
16. [Copy-paste AI modification prompt](#16-copy-paste-ai-modification-prompt)
17. [Machine-readable AI restructuring spec](#17-machine-readable-ai-restructuring-spec)
18. [Visual customization (`themeSchema`)](#18-visual-customization-themeschema)
19. [Standard and Premium production rules](#19-standard-and-premium-production-rules)
20. [Canonical copy-paste starter and master prompt](#20-canonical-copy-paste-starter-and-master-prompt)

## Read this first: the content shape is template-specific

There is **no single fixed Marketplace content interface**. The `home`, `about`, `services`, `products`, and `gallery` fields in this guide are only examples. A restaurant template may define `menus`, `chefs`, and `branches`; a construction template may define `projects`, `packages`, and `equipment`; a clinic may define `doctors`, `treatments`, and `appointments`.

The universal contract is behavioral:

1. The template defines its own complete editable data tree under `siteData.content`.
2. Every merchant-specific value visible on the website is read from that tree through `useSiteData()`.
3. The manifest declares the pages and may customize the editor schema.
4. The Marketplace derives missing editor sections and fields recursively from the template's real `content` defaults.
5. The preview message bridge updates the same components used by the published site.

Never change platform code for one template's field names. Fix the template's data contract and rendering. Never force an existing design into the example shape in this guide.

---

## 1. What you must submit

Prepare these items before opening **Create Template** in the Developer Portal:

- A working public **live demo URL**.
- One or more clear **preview screenshots**. The portal converts uploaded images to WebP.
- One **Next.js template ZIP package** containing the source code and manifest.
- A template name, category, style, and short description.

The ZIP must build without files, packages, or secrets from your computer.

Do not put these in the ZIP:

- `node_modules/`
- `.next/`
- `.cache/`
- `.turbo/`
- `.yarn/cache/`
- `out/`
- `dist/`, `build/`, or `coverage/`
- `.git/`
- `.env*` files or secrets
- editor/OS files
- unrelated documentation, test output, or old ZIP files

The upload validator rejects generated/cache folders, environment files, logs,
TypeScript build-info files, nested ZIP files, and unsafe archive paths. A
`.gitignore` helps your repository, but it does not automatically clean a ZIP
created with `zip -r`; use the authoring kit's preflight packaging command in
section 12.

---

## 2. How a Marketplace template works

You create one reusable Next.js design. The same code is used in three situations:

| Situation                       | Data used by the template                                                      |
| ------------------------------- | ------------------------------------------------------------------------------ |
| Local development and your demo | Demo values committed in `src/data/site-data.json`                             |
| Content editor live preview     | Demo values plus live website content sent to the iframe                       |
| Published merchant website      | Merchant values written into `src/data/site-data.json` before the static build |

The main rules are:

1. Read visible editable content from `siteData.content`.
2. Read it through `useSiteData()` in every page, header, and footer.
3. Do not import `site-data.json` directly into UI components.
4. Use optional chaining and fallbacks because fields, objects, and arrays can be empty or `null`.
5. Build a static export. Runtime APIs, Server Actions, middleware, ISR, and a runtime database are not available in the generated site.

Use `merchant` and `requirements` only as metadata or fallbacks. A merchant can create multiple websites with different text, so editable copy must come from `content`.

`merchant.logoUrl` is only a fallback. Put the editable website logo at `content.common.logoUrl` and render that value first.

### Edit View and Preview are intentionally different

The desktop content editor has two modes:

- **Edit View** is for selecting and changing content in place. The Marketplace
  intercepts links, buttons, menus, and form submissions so a click edits the
  marked value instead of navigating away.
- **Preview** removes that interception. Links, buttons, menus, forms, and
  internal routes behave like the published website.

Use **Preview** to navigate to another route or test an action, then return to
**Edit View** to change that page. A link or button that does not navigate in
Edit View is therefore working as designed. It must work in Preview.

The template owns the live data provider and the
`MARKETPLACE_PREVIEW_SITE_DATA` / `MARKETPLACE_PREVIEW_READY` messages. The
Marketplace-injected visual bridge owns edit-mode click interception, visual
field changes, and consistent focus/highlight behavior. Keep the documented
focus handler as a route/focus fallback; do not add a second competing visual
editor.

Correct:

```tsx
'use client';

import { useSiteData } from '@/lib/siteDataContext';

export default function HomePage() {
  const siteData = useSiteData();
  return (
    <main data-preview-page-key="home">
      <h1 className="min-h-10" data-preview-field-path="home.heroTitle">
        {siteData.content?.home?.heroTitle ?? ''}
      </h1>
    </main>
  );
}
```

Incorrect:

```tsx
import siteData from '@/data/site-data.json';

export default function HomePage() {
  return <h1>{siteData.content.home.heroTitle}</h1>;
}
```

The incorrect version is frozen at build time and will not update in the live content editor.

---

## 3. Required project and ZIP structure

Use this structure. Your design may contain more components and assets.

```text
my-template/
├── marketplace-template.json       # Required at ZIP root
├── package.json                    # Required
├── package-lock.json               # Strongly recommended
├── next.config.ts                  # Static-export and base-path config
├── tsconfig.json
├── next-env.d.ts
├── postcss.config.mjs              # If your project uses it
├── eslint.config.mjs               # If your project uses it
├── public/                         # Static assets
└── src/
    ├── app/
    │   ├── globals.css
    │   ├── layout.tsx
    │   ├── page.tsx                # Home route
    │   ├── about_us/page.tsx
    │   ├── services/page.tsx
    │   ├── products/page.tsx
    │   ├── gallery/page.tsx
    │   └── contact/page.tsx
    ├── components/
    │   └── SiteChrome.tsx          # Header, navigation, and footer
    ├── data/
    │   └── site-data.json          # Demo data; replaced during merchant build
    └── lib/
        ├── data.ts                 # Server-side metadata data
        └── siteDataContext.tsx     # Live preview provider and hook
```

Add a `.gitignore` at the project root:

```gitignore
# dependencies
/node_modules/
/.pnp/
.pnp.*
/.yarn/cache/
/.pnpm-store/

# generated builds and caches
/.cache/
/.next/
/.turbo/
/out/
/dist/
/build/
/coverage/
*.tsbuildinfo

# local configuration and secrets
.env*

# source-control, editor, and OS metadata
/.git/
.DS_Store
Thumbs.db
.idea/
.vscode/

# logs and packages
*.log
*.zip
```

The archive itself must open like this:

```text
my-template.zip
├── marketplace-template.json
├── package.json
├── src/
└── ...
```

Do not add an extra parent folder:

```text
my-template.zip
└── my-template/
    ├── marketplace-template.json   # Wrong: manifest is not at ZIP root
    └── ...
```

---

## 4. Create the Next.js project

Create a TypeScript App Router project. The examples below use current App
Router conventions, but your submitted versions are controlled by your own
`package.json` and lock file.

Example:

```bash
npx create-next-app@latest my-template --typescript --eslint --tailwind --app --src-dir --import-alias "@/*"
cd my-template
```

Your `package.json` must contain at least these scripts:

```json
{
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "eslint"
  }
}
```

Keep packages needed by `npm run build` in `dependencies` or `devDependencies`, and commit `package-lock.json`. Never depend on a globally installed package.

---

## 5. Create the template manifest

Create `marketplace-template.json` at the project root. The platform reads this file before it installs or builds your template.

### 5.1 Manifest keys

| Key               | Required value or purpose                                                                                                      |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| `framework`       | Must be `nextjs-static-export`                                                                                                 |
| `version`         | Manifest version; new visual-editor templates use `2`                                                                          |
| `visualEditing`   | Strict visual-editing contract for manifest v2                                                                                 |
| `siteDataFile`    | Path to the JSON file the platform replaces                                                                                    |
| `outputDirectory` | Static build folder; use `out`                                                                                                 |
| `installCommand`  | Normally `npm install`                                                                                                         |
| `buildCommand`    | Normally `npm run build`                                                                                                       |
| `basePathEnvVar`  | Must match the environment variable read by `next.config.ts`                                                                   |
| `pages`           | Pages a merchant may select; v2 pages include their canonical `route`                                                          |
| `editorSchema`    | Optional editor labels, ordering, field types, and validation                                                                  |
| `themeSchema`     | Optional. Declares manual design tokens (colors, typography, spacing). See [Section 18](#18-visual-customization-themeschema). |

Page IDs are case-sensitive. Use lowercase snake case, for example `about_us`.

These values must match exactly:

```text
pages[].id
    = editorSchema.sections[].pageKey
    = requirements.requiredPages value
    = data-preview-page-key value
```

`pages[].route` is the canonical URL. Use `/` for home or one path segment such
as `/about_us`; do not include a query string or hash. The top-level content
section path may differ from the page ID. For example, an About section can use
`"path": "about"` while its `pageKey`, page ID, preview key, and selected-page
value are all `about_us`, with route `/about_us`.

### 5.2 Strict visual-editing contract

All newly authored templates should use manifest v2:

```json
{
  "version": 2,
  "visualEditing": {
    "contractVersion": 1,
    "mode": "strict",
    "controlOnlyPaths": []
  }
}
```

For manifest `version >= 2`, `visualEditing.contractVersion` must be `1` and
`visualEditing.mode` must be `"strict"`. Missing `visualEditing`, a different
contract version, or `"mode": "legacy"` is rejected. Each page must declare a
canonical `route`.

Manifest v1 packages remain supported in **legacy mode** so existing templates
continue to build. Their visual-contract findings are compatibility warnings,
not strict failures. A v1 package may opt in to strict validation by declaring
the same strict `visualEditing` object. Do not use v1 for a new template merely
to bypass marker coverage.

Strict mode validates these JSX/DOM contracts:

| Purpose                                         | Exact attribute                              |
| ----------------------------------------------- | -------------------------------------------- |
| Route/page root                                 | `data-preview-page-key="products"`           |
| Primitive editable leaf                         | `data-preview-field-path="products[0].name"` |
| Collection container, including its empty state | `data-preview-list-path="products"`          |
| One repeated item/card                          | `data-preview-item-path="products[0]"`       |

In JSX maps, write paths with the current index, for example
`` `products[${index}].name` `` and `` `products[${index}]` ``. Do not use a
database ID inside an editor path. React keys may use a stable ID, but visual
paths always use the current array index and therefore update after reordering.
The validator requires these wildcard template-literal mappings in source; a
hardcoded `[0]` path cannot certify newly added or reordered items.

Do not render a repeatable list through fixed or sparse demo indexes such as
`[0, 2, 6].map(index => services[index])`. Merchant intake may start with one
real item, so that code produces blank or stale cards. Render the real array
with `services.map((service, index) => ...)`, or model a genuinely different
fixed visual group as its own content section. Every rendered item marker must
refer to an item that exists in the current array.

#### Selected-page mapping is derived from exported markers

The package must not author `renderedContentPathsByPage`. Marketplace
validation derives that runtime metadata from the exact field markers exported
under each `data-preview-page-key` route. This is how a Home-only website can
still ask for `services[*].name` when Home really renders service cards, without
asking for fields that appear only on an unselected Services page.

Therefore:

- put the correct page root marker on every exported route;
- mark cross-page content where it is actually rendered (for example a service
  card on Home still uses `services[${index}].name`);
- render and mark shared header/footer values on the routes where they appear;
- do not add hidden markers merely to assign a field to a page; and
- do not ask an AI model to choose merchant questions at runtime. The marker
  map and the admin-approved intake plan make selection deterministic.

If one clickable control exposes separate merchant values, mark both exact
targets. Put the destination/action marker on the `<a>` or `<button>` and the
label marker on a nested `<span>`. The editor presents both choices from that
click. Do not use one marker to cover a different hardcoded label and
destination; internal/relative destinations count as behavioral content too.

Strict certification performs two builds without changing the defaults stored
with the template. The first uses a typed probe copy that fills empty fields
and adds representative items to initially empty lists, then requires exact
concrete markers in exported HTML. The second uses cleared strings and images,
`0`, `false`, empty optional lists, and declared `minItems`; it rejects any
editable target, required item, empty list container, or page root that
disappears.

`visualEditing.controlOnlyPaths` is only for real schema/content paths that
affect behavior but intentionally have no visible target, such as nonvisual SEO
configuration. It exempts those paths from field-marker coverage only. Do not
put a logo, shop name, heading, image, button label, button destination, contact
value, or other visible/interactive merchant value in this list to hide missing
markup. A control-only field is still editable in the compact **Settings**
drawer. When a preview is unavailable—or when an existing package has not
passed strict certification—the drawer exposes the complete derived schema as
a safety fallback, while the live canvas remains the primary editor.

Technical list identifiers are the common control-only exception. If an object
list contains `id`, `productId`, `serviceId`, `projectId`, `uuid`, or another
internal identity field, use it only for stable React keys or internal
references, add its wildcard path (for example `products[*].id`) to
`controlOnlyPaths`, and never display it as a merchant question. Marketplace
creates and repairs system IDs when list items are added, duplicated, reordered,
or saved. Preview field/item paths still use current array indexes, never IDs.

Strict certification also checks the source-side live-data contract. The
template must contain the exact `MARKETPLACE_PREVIEW_SITE_DATA` and
`MARKETPLACE_PREVIEW_READY` protocols, listen for incoming editor data, apply
it through reactive state used by the rendered site, and announce readiness
with `postMessage`. Static `site-data.json` imports plus exported markers are
not enough.

Editable markers must remain visible and clickable. A marker hidden by a
`hidden` or `aria-hidden` ancestor, inline `display:none` /
`visibility:hidden`, or `data-preview-static` is rejected. Put field and static
markers on the smallest real text, media, link, or control target—not on a
broad page container. Author each `data-preview-static` marker deliberately in
the JSX/source only when that smallest element is genuinely fixed and
noneditable. Never use a script, compiler transform, broad wrapper, or
post-build HTML rewrite to blanket-inject static markers; strict validation
rejects programmatic injection.

### 5.3 Editor schema rules

The Marketplace always derives a recursive schema from `siteData.content`. `editorSchema` is optional but recommended when you need better labels, deliberate ordering, `required` rules, `select` options, or a type that cannot be inferred reliably. If an authored schema is partial, the platform preserves its settings and adds omitted sections and nested fields from the data file.

Automatic derivation supports nested objects, lists of objects, and lists of primitive values. For a list of objects, keep at least one complete demo item in `site-data.json`; the platform unions fields found across all demo items. If an object list must start empty, declare its item `fields` explicitly in `editorSchema`, because an empty array contains no item shape to discover.

For every image field, add positive integer `recommendedWidth` and
`recommendedHeight` values matching the rendered slot's intended aspect ratio.
The upload UI shows these dimensions to merchants (for example, a card image
may use `"recommendedWidth": 800, "recommendedHeight": 600`). Use the desired
source-image resolution, not the current CSS pixel size.

**One repeated component must be one list item.** Never split one rendered card
between positional arrays such as `galleryImages[]` and `imageMetadata[]`.
Adding only metadata cannot create a card, adding only an image creates a blank
half-card, and reorder/delete operations can silently attach details to the
wrong image. Use one object list instead:

```json
{
  "gallery": {
    "items": [
      {
        "imageUrl": "/images/wedding.jpg",
        "title": "Cathedral light",
        "category": "couples",
        "cameraDetails": "Leica M11"
      }
    ]
  }
}
```

Mark the grid with `data-preview-list-path="gallery.items"`, each card with
``data-preview-item-path={`gallery.items[${index}]`}``, and its image,
title, and details with their exact indexed field paths. A primitive `string[]`
image list is appropriate only when the item has no related title, category,
link, alt copy, or metadata.

#### Repeatable lists, image slots, and cardinality

Use the smallest content model that matches what the design repeats:

- A product, service, project, team member, menu item, or gallery card is one
  object-list item containing all of that card's fields and images.
- A carousel whose repeated item is only a picture may be a primitive image
  list. Keep realistic demo entries for every initial slide and render the list
  with `.map`, so each image receives its own indexed field and item marker.
- A design with named, non-repeatable placements such as `desktopHeroImage` and
  `mobileHeroImage` should use separate image fields, not a generic upload pool.
- `minItems` is the Marketplace-enforced lower bound. Choose the real minimum
  needed for a complete component; do not set it to the size of a large demo
  catalog merely to preserve demo positions.
- Optional `maxItems` is the Marketplace-enforced upper bound. Use it only when
  the design has a real capacity, such as at most five hero slides. It must be
  an integer greater than or equal to `minItems`; omit it for an unbounded list.
  Add/duplicate controls stop at the limit, but the template must still render
  every valid item with `.map` and must not address fixed or sparse positions.

Example primitive image list:

```json
{
  "home": {
    "heroSlides": [
      "/demo/hero-01.webp",
      "/demo/hero-02.webp",
      "/demo/hero-03.webp"
    ]
  }
}
```

```json
{
  "key": "heroSlides",
  "type": "list",
  "label": "Hero slideshow images",
  "minItems": 1,
  "maxItems": 5,
  "itemField": { "type": "image", "label": "Slide image" }
}
```

```tsx
<div data-preview-list-path="home.heroSlides">
  {(home?.heroSlides ?? []).map((imageUrl, index) => (
    <div
      key={`${imageUrl}-${index}`}
      data-preview-item-path={`home.heroSlides[${index}]`}
    >
      <div data-preview-field-path={`home.heroSlides[${index}]`}>
        {imageUrl ? <img src={imageUrl} alt="" /> : <EmptyImageSlot />}
      </div>
    </div>
  ))}
</div>
```

Demo values belong only in `src/data/site-data.json`. Never restore a demo
business name, service, image, card, or paragraph from a JSX constant when the
editable value is empty. In particular, do not use `value || DEMO_VALUE`,
`contentText(value, DEMO_VALUE)`, or a fallback demo array. Render the empty
marked target/container. Neutral layout placeholders and decorative assets are
allowed only when they are not merchant-specific and are marked static where
appropriate.

For a custom page, use the same top-level content key and page ID when possible. For example, `pages[].id: "menu"`, route `/menu`, content section `content.menu`, and `pageKey: "menu"`. The automatic schema then associates the section with the correct page. When the keys intentionally differ, provide `pageKey` explicitly.

Each `editorSchema.sections[].path` is relative to `siteData.content`.

- Use `"path": "home"`, not `"path": "content.home"`.
- Use an `object` section for grouped fields.
- Use a `list` section for products, services, cards, or image lists.
- Add `pageKey` when the section belongs to a selectable page.
- A section without `pageKey`, such as `common`, is shared by all pages.
- `required: true` makes a value mandatory before submission.
- `minItems` sets the minimum number of list entries.
- Optional `maxItems` sets the maximum number of list entries and must be
  greater than or equal to `minItems`.
- A `select` field must provide `options`.

Supported primitive field types:

| Type       | Edit View and target requirement                                                         |
| ---------- | ---------------------------------------------------------------------------------------- |
| `text`     | Short text; mark the exact text leaf and keep it mounted when empty                      |
| `textarea` | Long text; mark the exact text block and preserve line breaks                            |
| `email`    | Email input; mark the email anchor/value while Edit View suppresses `mailto:` navigation |
| `tel`      | Phone input; mark the phone anchor/value while Edit View suppresses `tel:` navigation    |
| `url`      | URL input; mark the link/action target while Edit View suppresses navigation             |
| `image`    | Upload or URL; mark the image or its stable empty image slot                             |
| `number`   | Numeric input; store a number, never a numeric string or `NaN`                           |
| `boolean`  | Toggle; provide a stable marked control/placeholder even when false                      |
| `select`   | One value from required `options`; mark the visual/action target it controls             |

For example, keep typed number and boolean targets stable:

```tsx
<span data-preview-field-path="home.yearsInBusiness">
  {home?.yearsInBusiness == null ? '' : String(home.yearsInBusiness)}
</span>
<button
  type="button"
  aria-pressed={home?.showBookingButton ?? false}
  data-preview-field-path="home.showBookingButton"
>
  {home?.showBookingButton ? 'Booking shown' : 'Booking hidden'}
</button>
```

The boolean label above is a generic editor state, not merchant copy. If the
published design shows a merchant-authored label, store and mark that label as
a separate text field.

`object` nodes group fields and use dotted leaf paths. Primitive lists use an
indexed field path such as `gallery.galleryImages[1]`. Object lists use a list
container, an indexed item marker, and indexed leaf markers. The platform
collection controls add, remove, duplicate, and reorder items in Edit View and
enforce `minItems` and optional `maxItems`; the template must keep the list
container mounted even when the array has zero items. **Add** derives a new item
from the list `fields` or `itemField`, which is why an initially empty object
list must declare its item shape explicitly.

The protocol is application-independent. The agent editor, owner
review/payment editor, and admin template-testing sandbox all stream the same
site data and use the same click/collection markers. Admin review of a real
owner submission uses the rendered site in inspection mode. Do not check user
roles inside the template; save authority and workflow locking belong to the
Marketplace host.

The host workflow is deliberately explicit: **agent sends to owner → owner
reviews/edits and pays → owner sends to admin → admin tests and approves →
successful live build → admin publishes**. Sending a preview to the owner does
not submit it to admin, payment does not auto-publish it, and a WhatsApp support
message does not replace the owner's **Send to admin** action. Templates only
implement the role-independent data/editing protocol; the Marketplace host
enforces these transitions.

### 5.4 Full manifest example

This is an example, not a universal page or field list. Copy it, remove pages your design does not support, and replace every section and field with the paths actually rendered by your template.

```json
{
  "framework": "nextjs-static-export",
  "version": 2,
  "visualEditing": {
    "contractVersion": 1,
    "mode": "strict",
    "controlOnlyPaths": []
  },
  "siteDataFile": "src/data/site-data.json",
  "outputDirectory": "out",
  "installCommand": "npm install",
  "buildCommand": "npm run build",
  "basePathEnvVar": "NEXT_PUBLIC_SITE_BASE_PATH",
  "pages": [
    {
      "id": "home",
      "label": "Home",
      "route": "/",
      "required": true,
      "description": "Landing page"
    },
    {
      "id": "about_us",
      "label": "About Us",
      "route": "/about_us",
      "required": false,
      "description": "Business story, vision, and mission"
    },
    {
      "id": "services",
      "label": "Services",
      "route": "/services",
      "required": false,
      "description": "Service list"
    },
    {
      "id": "products",
      "label": "Products",
      "route": "/products",
      "required": false,
      "description": "Product catalog"
    },
    {
      "id": "gallery",
      "label": "Gallery",
      "route": "/gallery",
      "required": false,
      "description": "Image gallery"
    },
    {
      "id": "contact",
      "label": "Contact",
      "route": "/contact",
      "required": true,
      "description": "Contact information and location"
    }
  ],
  "editorSchema": {
    "version": 1,
    "sections": [
      {
        "id": "common",
        "path": "common",
        "type": "object",
        "label": "Common Content",
        "description": "Content shared across the website.",
        "fields": [
          {
            "key": "logoUrl",
            "type": "image",
            "label": "Website logo"
          },
          {
            "key": "navigation",
            "type": "object",
            "label": "Navigation labels",
            "fields": [
              { "key": "home", "type": "text", "label": "Home label" },
              { "key": "aboutUs", "type": "text", "label": "About label" },
              { "key": "services", "type": "text", "label": "Services label" },
              { "key": "products", "type": "text", "label": "Products label" },
              { "key": "gallery", "type": "text", "label": "Gallery label" },
              { "key": "contact", "type": "text", "label": "Contact label" }
            ]
          },
          {
            "key": "websiteTitle",
            "type": "text",
            "label": "Website title",
            "required": true
          },
          {
            "key": "productsPageTitle",
            "type": "text",
            "label": "Products page title",
            "required": true
          },
          {
            "key": "shortDescription",
            "type": "textarea",
            "label": "Short description",
            "required": true
          },
          {
            "key": "contactNumber",
            "type": "tel",
            "label": "Contact number",
            "required": true
          },
          {
            "key": "email",
            "type": "email",
            "label": "Business email",
            "required": true
          },
          {
            "key": "address",
            "type": "textarea",
            "label": "Business address",
            "required": true
          }
        ]
      },
      {
        "id": "home",
        "path": "home",
        "pageKey": "home",
        "type": "object",
        "label": "Home Page",
        "fields": [
          {
            "key": "heroTitle",
            "type": "text",
            "label": "Hero title",
            "required": true
          },
          {
            "key": "heroSubtitle",
            "type": "textarea",
            "label": "Hero subtitle",
            "required": true
          },
          {
            "key": "heroButtonText",
            "type": "text",
            "label": "Hero button text"
          },
          {
            "key": "heroButtonAction",
            "type": "select",
            "label": "Hero button destination",
            "options": [
              "contact",
              "products",
              "services",
              "gallery",
              "about_us"
            ]
          },
          {
            "key": "bannerImageUrl",
            "type": "image",
            "label": "Hero banner image",
            "required": true
          }
        ]
      },
      {
        "id": "about",
        "path": "about",
        "pageKey": "about_us",
        "type": "object",
        "label": "About Page",
        "fields": [
          {
            "key": "aboutBusiness",
            "type": "textarea",
            "label": "About the business",
            "required": true
          },
          {
            "key": "vision",
            "type": "textarea",
            "label": "Vision"
          },
          {
            "key": "mission",
            "type": "textarea",
            "label": "Mission"
          }
        ]
      },
      {
        "id": "services",
        "path": "services",
        "pageKey": "services",
        "type": "list",
        "label": "Services",
        "itemLabel": "Service",
        "minItems": 1,
        "fields": [
          {
            "key": "name",
            "type": "text",
            "label": "Service name",
            "required": true
          },
          {
            "key": "description",
            "type": "textarea",
            "label": "Service description",
            "required": true
          },
          {
            "key": "price",
            "type": "text",
            "label": "Price"
          },
          {
            "key": "imageUrl",
            "type": "image",
            "label": "Service image"
          }
        ]
      },
      {
        "id": "products",
        "path": "products",
        "pageKey": "products",
        "type": "list",
        "label": "Products",
        "itemLabel": "Product",
        "minItems": 1,
        "fields": [
          {
            "key": "name",
            "type": "text",
            "label": "Product name",
            "required": true
          },
          {
            "key": "description",
            "type": "textarea",
            "label": "Product description",
            "required": true
          },
          {
            "key": "price",
            "type": "text",
            "label": "Price",
            "required": true
          },
          {
            "key": "imageUrl",
            "type": "image",
            "label": "Product image",
            "required": true
          }
        ]
      },
      {
        "id": "gallery",
        "path": "gallery.galleryImages",
        "pageKey": "gallery",
        "type": "list",
        "label": "Gallery Images",
        "itemLabel": "Gallery image",
        "minItems": 3,
        "itemField": {
          "type": "image",
          "label": "Gallery image",
          "required": true
        }
      },
      {
        "id": "contact",
        "path": "contact",
        "pageKey": "contact",
        "type": "object",
        "label": "Contact Page",
        "fields": [
          {
            "key": "contactNumber",
            "type": "tel",
            "label": "Contact number",
            "required": true
          },
          {
            "key": "email",
            "type": "email",
            "label": "Contact email",
            "required": true
          },
          {
            "key": "address",
            "type": "textarea",
            "label": "Address",
            "required": true
          },
          {
            "key": "googleMapLink",
            "type": "url",
            "label": "Google map link"
          }
        ]
      }
    ]
  }
}
```

If Marketplace catalog pricing is configured for a list, its rule key must equal the content path such as `products` or `services`. A locked-page key must equal the page ID such as `gallery` or `about_us`.

---

## 6. Create the demo site data

Create `src/data/site-data.json`. This file has two jobs:

- It provides realistic content for local development and the public demo.
- Its `content` object provides defaults for the Marketplace content editor.

Every path declared in `editorSchema` should exist under `content`, and every field should be visibly used by the template.

Every visible merchant-specific string, image, link, number, boolean, card, list item, heading, button label/action, contact value, social link, footer value, and logo must exist under `content`. Decorative constants such as generic accessibility labels may remain in code. Do not keep one editable copy in JSON and a different hardcoded copy in JSX.

The JSON shape belongs to this template. Do not copy the example keys merely because they appear below. First inventory the actual design, then create content sections that describe it. Put the editable logo at `content.common.logoUrl` even if the demo also has `merchant.logoUrl` or a local fallback asset.

Copy and customize this example:

```json
{
  "project": {
    "id": "demo-project",
    "title": "Demo Website",
    "status": "DRAFT"
  },
  "merchant": {
    "businessName": "Northstar Studio",
    "description": "A modern creative business.",
    "contact": {
      "phone": "+94 77 123 4567",
      "email": "hello@example.com",
      "whatsapp": "+94 77 123 4567"
    },
    "address": {
      "line1": "10 Main Street",
      "city": "Colombo",
      "district": "Colombo",
      "province": "Western",
      "postalCode": "00100"
    },
    "social": {
      "facebook": "https://facebook.com/example",
      "instagram": "https://instagram.com/example",
      "tiktok": "",
      "youtube": "",
      "linkedin": "",
      "website": "https://example.com"
    },
    "logoUrl": "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=160&h=160&q=80"
  },
  "template": {
    "id": "demo-template",
    "name": "Northstar Theme",
    "engine": "NEXT_STATIC_EXPORT",
    "structure": {
      "version": 1,
      "name": "Northstar Theme",
      "pages": [
        "home",
        "about_us",
        "services",
        "products",
        "gallery",
        "contact"
      ],
      "theme": {
        "primaryColor": "#4f46e5",
        "style": "Modern"
      }
    }
  },
  "requirements": {
    "websiteType": "Business",
    "mainPurpose": "Showcase products and services",
    "requiredPages": [
      "home",
      "about_us",
      "services",
      "products",
      "gallery",
      "contact"
    ]
  },
  "content": {
    "common": {
      "logoUrl": "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=160&h=160&q=80",
      "websiteTitle": "Northstar Studio",
      "productsPageTitle": "Products",
      "shortDescription": "Thoughtful products and services for modern teams.",
      "contactNumber": "+94 77 123 4567",
      "email": "hello@example.com",
      "address": "10 Main Street, Colombo",
      "navigation": {
        "home": "Home",
        "aboutUs": "About Us",
        "services": "Services",
        "products": "Products",
        "gallery": "Gallery",
        "contact": "Contact"
      },
      "socialMedia": {
        "facebook": "https://facebook.com/example",
        "instagram": "https://instagram.com/example"
      }
    },
    "home": {
      "heroTitle": "Build something memorable",
      "heroSubtitle": "A clear value proposition for the demo business.",
      "heroButtonText": "Contact us",
      "heroButtonAction": "contact",
      "bannerImageUrl": "https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?auto=format&fit=crop&w=1920&q=80"
    },
    "about": {
      "aboutBusiness": "Northstar Studio helps customers turn good ideas into excellent experiences.",
      "vision": "To make quality design accessible.",
      "mission": "To deliver useful, durable, and thoughtful work."
    },
    "services": [
      {
        "name": "Consulting",
        "description": "A focused consultation for your next project.",
        "price": "From LKR 15,000",
        "imageUrl": "https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&w=900&q=80"
      }
    ],
    "products": [
      {
        "name": "Starter Package",
        "description": "A complete starter package for small businesses.",
        "price": "LKR 25,000",
        "imageUrl": "https://images.unsplash.com/photo-1585776245991-cf89dd7fc73a?auto=format&fit=crop&w=900&q=80"
      }
    ],
    "gallery": {
      "galleryImages": [
        "https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&w=1200&q=80",
        "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=1200&q=80",
        "https://images.unsplash.com/photo-1527689368864-3a821dbccc34?auto=format&fit=crop&w=1200&q=80"
      ]
    },
    "contact": {
      "contactNumber": "+94 77 123 4567",
      "email": "hello@example.com",
      "address": "10 Main Street, Colombo",
      "googleMapLink": "https://maps.google.com"
    }
  },
  "media": {
    "business_logo": [
      "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=160&h=160&q=80"
    ],
    "logo": [
      "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=160&h=160&q=80"
    ],
    "website_banner": [
      "https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?auto=format&fit=crop&w=1920&q=80"
    ],
    "hero": [
      "https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?auto=format&fit=crop&w=1920&q=80"
    ],
    "banners": [
      "https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?auto=format&fit=crop&w=1920&q=80"
    ],
    "product": [
      "https://images.unsplash.com/photo-1585776245991-cf89dd7fc73a?auto=format&fit=crop&w=900&q=80"
    ],
    "products": [
      "https://images.unsplash.com/photo-1585776245991-cf89dd7fc73a?auto=format&fit=crop&w=900&q=80"
    ],
    "service": [
      "https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&w=900&q=80"
    ],
    "services": [
      "https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&w=900&q=80"
    ],
    "gallery": [
      "https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1527689368864-3a821dbccc34?auto=format&fit=crop&w=1200&q=80"
    ],
    "content_image": [],
    "contentImages": [],
    "shop_front": [],
    "shopFront": [],
    "company_document": [],
    "documents": [],
    "brochure_pdf": [],
    "brochures": [],
    "restaurant_menu_pdf": [],
    "menus": []
  }
}
```

Replace the example image URLs with assets you are allowed to use in your live demo.

Before submission, recursively compare every leaf path under `content` with the rendered template:

- each leaf must affect at least one visible or functional result;
- each visible merchant-specific value must map back to a leaf path;
- every object-list demo item should include the complete editable item shape;
- removing optional objects, emptying arrays, or replacing optional values with `null` must not crash the build;
- neutral decorative or layout-placeholder assets may remain, but a local demo
  merchant image must never replace an empty or cleared editable image value.

The platform may provide empty arrays under these canonical media keys:

| Canonical key         | Convenience alias |
| --------------------- | ----------------- |
| `business_logo`       | `logo`            |
| `website_banner`      | `hero`, `banners` |
| `product`             | `products`        |
| `service`             | `services`        |
| `gallery`             | `gallery`         |
| `content_image`       | `contentImages`   |
| `shop_front`          | `shopFront`       |
| `company_document`    | `documents`       |
| `brochure_pdf`        | `brochures`       |
| `restaurant_menu_pdf` | `menus`           |

Prefer the value inside the editable `content` object. `media` or `merchant`
may supply registered merchant assets, but must never resurrect the template
author's demo business content after an editable value is cleared.

---

## 7. Configure static export

Create or replace `next.config.ts`:

```ts
import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  output: 'export',
  basePath: process.env.NEXT_PUBLIC_SITE_BASE_PATH || '',
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
```

Why these settings are required:

- `output: 'export'` creates the static `out/` directory.
- `basePath` allows the platform to host previews and published websites below a generated URL path.
- `images.unoptimized: true` prevents dependency on the Next.js image optimization server.

Use `next/link` for internal navigation so `basePath` is applied. Use a normal `<img>` element for dynamic merchant image URLs, or configure `next/image` fully for every allowed remote source.

Do not hardcode the Marketplace preview base path anywhere else.

---

## 8. Add the live-preview data layer

This layer is required. It lets the real template update while an agent types and lets the preview scroll to the page and field being edited.

Create these two files:

```text
src/lib/data.ts
src/lib/siteDataContext.tsx
```

### 8.1 File: src/lib/data.ts

Copy exactly:

```ts
import siteData from '@/data/site-data.json';
import type { SiteData } from './siteDataContext';

export function getSiteData(): SiteData {
  return siteData;
}
```

Use `getSiteData()` only for build-time server metadata. UI components must use `useSiteData()`.

### 8.2 File: src/lib/siteDataContext.tsx

Copy the full file below. Keep these names and message strings unchanged:

- `SiteDataProvider`
- `useSiteData`
- `MARKETPLACE_PREVIEW_SITE_DATA`
- `MARKETPLACE_PREVIEW_READY`
- `MARKETPLACE_PREVIEW_FOCUS_PAGE`

Replace the example content fields in the `SiteData` interface with your template's own optional content types. Do not import or reuse a fixed Marketplace-wide `WebsiteContent` interface: no such fixed interface exists. Keep an index signature or `Record<string, unknown>` fallback so Marketplace validation data cannot break the build.

```tsx
'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';
import baseSiteData from '@/data/site-data.json';

export interface SiteData {
  project?: {
    id?: string | null;
    title?: string | null;
    status?: string | null;
  } | null;
  merchant?: {
    businessName?: string | null;
    description?: string | null;
    contact?: {
      phone?: string | null;
      email?: string | null;
      whatsapp?: string | null;
    } | null;
    address?: {
      line1?: string | null;
      city?: string | null;
      district?: string | null;
      province?: string | null;
      postalCode?: string | null;
    } | null;
    social?: {
      facebook?: string | null;
      instagram?: string | null;
      tiktok?: string | null;
      youtube?: string | null;
      linkedin?: string | null;
      website?: string | null;
    } | null;
    logoUrl?: string | null;
  } | null;
  template?: {
    id?: string | null;
    name?: string | null;
    engine?: string | null;
    structure?: {
      version?: number | null;
      name?: string | null;
      pages?: string[] | null;
      theme?: {
        primaryColor?: string | null;
        secondaryColor?: string | null;
        accentColor?: string | null;
        backgroundColor?: string | null;
        textColor?: string | null;
        headingFont?: string | null;
        bodyFont?: string | null;
        baseSize?: string | null;
        heroMinHeight?: string | null;
        sectionPadding?: string | null;
        style?: string | null;
      } | null;
    } | null;
  } | null;
  requirements?: {
    websiteType?: string | null;
    mainPurpose?: string | null;
    requiredPages?: string[] | null;
  } | null;
  content?: {
    common?: {
      logoUrl?: string | null;
      websiteTitle?: string | null;
      productsPageTitle?: string | null;
      shortDescription?: string | null;
      contactNumber?: string | null;
      email?: string | null;
      whatsapp?: string | null;
      address?: string | null;
      openingHours?: string | null;
      navigation?: {
        home?: string | null;
        aboutUs?: string | null;
        services?: string | null;
        products?: string | null;
        gallery?: string | null;
        contact?: string | null;
        [key: string]: string | null | undefined;
      } | null;
      socialMedia?: {
        facebook?: string | null;
        instagram?: string | null;
        twitter?: string | null;
        tiktok?: string | null;
        youtube?: string | null;
        linkedin?: string | null;
        website?: string | null;
        [key: string]: string | null | undefined;
      } | null;
      [key: string]: unknown;
    } | null;
    home?: {
      heroTitle?: string | null;
      heroSubtitle?: string | null;
      heroButtonText?: string | null;
      heroButtonAction?: string | null;
      bannerImageUrl?: string | null;
      secondaryBannerUrl?: string | null;
      introParagraph?: string | null;
      [key: string]: unknown;
    } | null;
    about?: {
      aboutBusiness?: string | null;
      vision?: string | null;
      mission?: string | null;
      whyChooseUs?: string | null;
      profileImageUrl?: string | null;
      [key: string]: unknown;
    } | null;
    services?: Array<{
      id?: string | null;
      name?: string | null;
      description?: string | null;
      price?: string | null;
      imageUrl?: string | null;
      [key: string]: unknown;
    }> | null;
    products?: Array<{
      id?: string | null;
      name?: string | null;
      description?: string | null;
      price?: string | null;
      imageUrl?: string | null;
      [key: string]: unknown;
    }> | null;
    gallery?: {
      galleryTitle?: string | null;
      galleryDescription?: string | null;
      galleryImages?: string[] | null;
      [key: string]: unknown;
    } | null;
    contact?: {
      contactNumber?: string | null;
      whatsapp?: string | null;
      email?: string | null;
      address?: string | null;
      bookingTitle?: string | null;
      bookingSubtitle?: string | null;
      googleMapLink?: string | null;
      [key: string]: unknown;
    } | null;
    additionalPages?: unknown[] | null;
    [key: string]: unknown;
  } | null;
  media?: {
    business_logo?: string[] | null;
    website_banner?: string[] | null;
    product?: string[] | null;
    service?: string[] | null;
    content_image?: string[] | null;
    logo?: string[] | null;
    hero?: string[] | null;
    products?: string[] | null;
    services?: string[] | null;
    gallery?: string[] | null;
    [key: string]: string[] | null | undefined;
  } | null;
}

export const PREVIEW_DATA_MESSAGE = 'MARKETPLACE_PREVIEW_SITE_DATA';
export const PREVIEW_READY_MESSAGE = 'MARKETPLACE_PREVIEW_READY';
export const PREVIEW_FOCUS_MESSAGE = 'MARKETPLACE_PREVIEW_FOCUS_PAGE';

const PREVIEW_GLOBAL_KEY = '__MARKETPLACE_PREVIEW_SITE_DATA__';
const PREVIEW_PENDING_PAGE_KEY = '__MARKETPLACE_PREVIEW_PENDING_PAGE__';
const PREVIEW_PENDING_FIELD_KEY = '__MARKETPLACE_PREVIEW_PENDING_FIELD__';
const ACTIVE_FIELD_ATTRIBUTE = 'data-marketplace-preview-active-field';

const SiteDataContext = createContext<SiteData>(baseSiteData);

export function useSiteData(): SiteData {
  return useContext(SiteDataContext);
}

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return Boolean(value) && typeof value === 'object' && !Array.isArray(value);
}

function deepMerge<T>(base: T, override: unknown): T {
  if (Array.isArray(override)) return override as unknown as T;

  if (isPlainObject(base) && isPlainObject(override)) {
    const result: Record<string, unknown> = { ...base };
    for (const [key, value] of Object.entries(override)) {
      result[key] = deepMerge((base as Record<string, unknown>)[key], value);
    }
    return result as unknown as T;
  }

  return override === undefined ? base : (override as T);
}

function normalizePageKey(pageKey?: string | null, pageLabel?: string | null) {
  const value = String(pageKey ?? pageLabel ?? '')
    .trim()
    .toLowerCase()
    .replace(/\s+/g, '_');

  if (!value || value === 'common') return 'home';
  if (value === 'about') return 'about_us';
  return value;
}

function resolvePreviewPath(pageKey: string) {
  if (typeof window === 'undefined') {
    return pageKey === 'home' ? '/' : `/${pageKey}`;
  }

  const match = window.location.pathname.match(
    /^(\/uploads\/generated-sites\/[^/]+\/[^/]+)/,
  );
  if (!match) {
    return pageKey === 'home' ? '/' : `/${pageKey.replace(/^\/+/, '')}`;
  }

  const suffix = pageKey === 'home' ? '' : `/${pageKey.replace(/^\/+/, '')}`;
  return `${match[1]}${suffix}`;
}

function findPageTarget(pageKey: string) {
  if (typeof document === 'undefined') return null;

  const baseKey = pageKey.replace(/_us$/, '');
  const selectors = [
    `[data-preview-page-key="${pageKey}"]`,
    `[data-preview-page-key="${baseKey}"]`,
    `#${pageKey}_view`,
    `#${baseKey}_view`,
    `#${pageKey}`,
    `#${baseKey}`,
    'main',
    'body',
  ];

  for (const selector of selectors) {
    const element = document.querySelector(selector);
    if (element instanceof HTMLElement) return element;
  }
  return null;
}

function findFieldTarget(
  fieldPath?: string | null,
  fieldValue?: string | null,
) {
  if (typeof document === 'undefined') return null;

  if (fieldPath) {
    const path = CSS.escape(fieldPath);
    const explicitTarget = document.querySelector<HTMLElement>(
      `[data-preview-field-path="${path}"], [data-content-path="${path}"]`,
    );
    if (explicitTarget) return explicitTarget;
  }

  const value = String(fieldValue ?? '')
    .trim()
    .replace(/\s+/g, ' ')
    .toLowerCase();
  if (value.length < 2) return null;

  return (
    Array.from(
      document.querySelectorAll<HTMLElement>(
        'h1, h2, h3, h4, p, span, a, button, address, li, dt, dd',
      ),
    )
      .filter((element) => {
        const text =
          element.textContent?.trim().replace(/\s+/g, ' ').toLowerCase() ?? '';
        return text === value || text.includes(value);
      })
      .sort(
        (left, right) =>
          (left.textContent?.length ?? Number.MAX_SAFE_INTEGER) -
          (right.textContent?.length ?? Number.MAX_SAFE_INTEGER),
      )[0] ?? null
  );
}

let activeHighlight: {
  target: HTMLElement;
  outline: string;
  boxShadow: string;
  transition: string;
  scrollMarginTop: string;
} | null = null;

function clearHighlight() {
  if (!activeHighlight) return;

  const { target, outline, boxShadow, transition, scrollMarginTop } =
    activeHighlight;
  target.style.outline = outline;
  target.style.boxShadow = boxShadow;
  target.style.transition = transition;
  target.style.scrollMarginTop = scrollMarginTop;
  target.removeAttribute(ACTIVE_FIELD_ATTRIBUTE);
  activeHighlight = null;
}

function highlightTarget(
  pageKey: string,
  fieldPath?: string | null,
  fieldValue?: string | null,
) {
  const pageTarget = findPageTarget(pageKey);
  if (!pageTarget) return;

  const target = findFieldTarget(fieldPath, fieldValue) ?? pageTarget;
  clearHighlight();
  target.scrollIntoView({
    behavior: 'smooth',
    block: target === pageTarget ? 'start' : 'center',
  });

  activeHighlight = {
    target,
    outline: target.style.outline,
    boxShadow: target.style.boxShadow,
    transition: target.style.transition,
    scrollMarginTop: target.style.scrollMarginTop,
  };
  target.setAttribute(ACTIVE_FIELD_ATTRIBUTE, 'true');
  target.style.scrollMarginTop = '72px';
  target.style.transition = 'box-shadow 0.22s ease, outline-color 0.22s ease';
  target.style.outline = '2px solid rgba(34, 197, 94, 0.98)';
  target.style.boxShadow = '0 0 0 7px rgba(34, 197, 94, 0.2)';
}

function highlightPendingPage(explicitPageKey?: string | null) {
  if (typeof window === 'undefined') return;

  const pageKey =
    explicitPageKey ?? window.sessionStorage.getItem(PREVIEW_PENDING_PAGE_KEY);
  if (!pageKey) return;

  let field: { path?: string; value?: string } | null = null;
  try {
    field = JSON.parse(
      window.sessionStorage.getItem(PREVIEW_PENDING_FIELD_KEY) ?? 'null',
    ) as {
      path?: string;
      value?: string;
    } | null;
  } catch {
    field = null;
  }

  highlightTarget(pageKey, field?.path, field?.value);
  window.sessionStorage.removeItem(PREVIEW_PENDING_PAGE_KEY);
  window.sessionStorage.removeItem(PREVIEW_PENDING_FIELD_KEY);
}

function focusPage(
  pageKey?: string | null,
  pageLabel?: string | null,
  fieldPath?: string | null,
  fieldValue?: string | null,
) {
  if (typeof window === 'undefined') return;

  const normalizedPageKey = normalizePageKey(pageKey, pageLabel);
  window.sessionStorage.setItem(PREVIEW_PENDING_PAGE_KEY, normalizedPageKey);
  window.sessionStorage.setItem(
    PREVIEW_PENDING_FIELD_KEY,
    JSON.stringify({ path: fieldPath, value: fieldValue }),
  );

  const targetPath = resolvePreviewPath(normalizedPageKey);
  const currentPath = window.location.pathname.replace(/\/+$/, '') || '/';
  if (currentPath !== targetPath) {
    window.location.assign(targetPath);
    return;
  }

  window.setTimeout(() => highlightPendingPage(normalizedPageKey), 120);
}

export function SiteDataProvider({ children }: { children: React.ReactNode }) {
  const [data, setData] = useState<SiteData>(baseSiteData);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const injected = (window as unknown as Record<string, unknown>)[
      PREVIEW_GLOBAL_KEY
    ];
    if (injected) setData(deepMerge(baseSiteData, injected));
    const parentOrigin = (() => {
      try {
        return document.referrer ? new URL(document.referrer).origin : null;
      } catch {
        return null;
      }
    })();

    const handleMessage = (event: MessageEvent) => {
      if (
        event.source !== window.parent ||
        (parentOrigin && event.origin !== parentOrigin)
      ) {
        return;
      }
      const payload = event.data as
        | {
            type?: string;
            siteData?: unknown;
            pageKey?: string;
            pageLabel?: string;
            fieldPath?: string;
            fieldValue?: string;
          }
        | undefined;

      if (payload?.type === PREVIEW_DATA_MESSAGE && payload.siteData) {
        setData(deepMerge(baseSiteData, payload.siteData));
        return;
      }

      if (payload?.type === PREVIEW_FOCUS_MESSAGE) {
        focusPage(
          payload.pageKey,
          payload.pageLabel,
          payload.fieldPath,
          payload.fieldValue,
        );
      }
    };

    window.addEventListener('message', handleMessage);

    const pendingPage = window.sessionStorage.getItem(PREVIEW_PENDING_PAGE_KEY);
    if (pendingPage) {
      window.setTimeout(() => highlightPendingPage(pendingPage), 260);
    }

    try {
      window.parent?.postMessage(
        { type: PREVIEW_READY_MESSAGE },
        parentOrigin ?? '*',
      );
    } catch {
      // The injected-data path still works if cross-origin messaging is blocked.
    }

    return () => window.removeEventListener('message', handleMessage);
  }, []);

  return (
    <SiteDataContext.Provider value={data}>{children}</SiteDataContext.Provider>
  );
}
```

Do not use `export type SiteData = typeof baseSiteData`. The platform validates the template with generated data where optional objects can be `null` and arrays can be empty. A rigid type inferred from demo JSON can fail that validation build.

---

## 9. Connect the layout header and footer

### 9.1 File: src/app/layout.tsx

The root layout stays a server component for metadata. It wraps every page with the client-side provider and site chrome.

```tsx
import type { Metadata } from 'next';
import React from 'react';
import './globals.css';
import { getSiteData } from '@/lib/data';
import { SiteDataProvider } from '@/lib/siteDataContext';
import SiteChrome from '@/components/SiteChrome';

export function generateMetadata(): Metadata {
  const siteData = getSiteData();
  return {
    title:
      siteData.content?.common?.websiteTitle ??
      siteData.merchant?.businessName ??
      'Website',
    description:
      siteData.content?.common?.shortDescription ??
      siteData.merchant?.description ??
      'Business website',
  };
}

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body>
        <SiteDataProvider>
          <SiteChrome>{children}</SiteChrome>
        </SiteDataProvider>
      </body>
    </html>
  );
}
```

Do not read JSON directly inside the layout body. Header, navigation, and footer content must be inside a client component that uses `useSiteData()`.

### 9.2 File: src/components/SiteChrome.tsx

This is a complete minimal example. Replace the CSS classes and markup with your design, but keep the data flow and page filtering.

```tsx
'use client';

import Link from 'next/link';
import React from 'react';
import { useSiteData } from '@/lib/siteDataContext';

const PAGE_ROUTES: Record<string, string> = {
  home: '/',
  about_us: '/about_us',
  services: '/services',
  products: '/products',
  gallery: '/gallery',
  contact: '/contact',
};

function pageHref(pageKey: string) {
  return PAGE_ROUTES[pageKey] ?? '/';
}

export default function SiteChrome({
  children,
}: {
  children: React.ReactNode;
}) {
  const siteData = useSiteData();
  const common = siteData.content?.common;
  const enabledPages = siteData.requirements?.requiredPages ??
    siteData.template?.structure?.pages ?? ['home', 'contact'];
  const businessName =
    common?.websiteTitle ?? siteData.merchant?.businessName ?? 'Website';
  const logoUrl =
    common?.logoUrl ??
    siteData.media?.business_logo?.[0] ??
    siteData.media?.logo?.[0] ??
    siteData.merchant?.logoUrl ??
    '';
  const pageLabels: Record<string, { label: string; path: string }> = {
    home: {
      label: common?.navigation?.home ?? '',
      path: 'common.navigation.home',
    },
    about_us: {
      label: common?.navigation?.aboutUs ?? '',
      path: 'common.navigation.aboutUs',
    },
    services: {
      label: common?.navigation?.services ?? '',
      path: 'common.navigation.services',
    },
    products: {
      label: common?.navigation?.products ?? '',
      path: 'common.navigation.products',
    },
    gallery: {
      label: common?.navigation?.gallery ?? '',
      path: 'common.navigation.gallery',
    },
    contact: {
      label: common?.navigation?.contact ?? '',
      path: 'common.navigation.contact',
    },
  };
  const theme = siteData.template?.structure?.theme;
  const primaryColor = theme?.primaryColor ?? '#4f46e5';
  const themeStyle = {
    '--brand-color': primaryColor,
    '--brand-secondary': theme?.secondaryColor ?? '#0f172a',
    '--brand-accent': theme?.accentColor ?? theme?.secondaryColor ?? '#22c55e',
    '--page-background': theme?.backgroundColor ?? '#ffffff',
    '--page-text': theme?.textColor ?? '#0f172a',
    '--hero-min-height': theme?.heroMinHeight ?? '80vh',
    '--section-padding': theme?.sectionPadding ?? '4rem',
    fontFamily: theme?.bodyFont ? `"${theme.bodyFont}", sans-serif` : undefined,
  } as React.CSSProperties;

  return (
    <div
      className="min-h-screen bg-[var(--page-background,#ffffff)] text-[var(--page-text,#0f172a)]"
      style={themeStyle}
    >
      <header className="border-b bg-white">
        <nav className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-6 py-4">
          <Link href="/" className="flex items-center gap-3">
            <span
              className="grid h-10 w-10 place-items-center rounded-lg bg-slate-100"
              data-preview-field-path="common.logoUrl"
            >
              {logoUrl ? (
                <img
                  src={logoUrl}
                  alt=""
                  className="h-10 w-10 rounded-lg object-cover"
                />
              ) : (
                <span aria-hidden="true" className="text-xs text-slate-500">
                  Logo
                </span>
              )}
            </span>
            <span
              className="min-w-8 font-bold"
              data-preview-field-path="common.websiteTitle"
            >
              {businessName}
            </span>
          </Link>

          <div className="flex flex-wrap items-center gap-4">
            {enabledPages.map((pageKey) => {
              const navigationItem = pageLabels[pageKey];
              return navigationItem ? (
                <Link
                  key={pageKey}
                  href={pageHref(pageKey)}
                  className="min-w-6"
                  data-preview-field-path={navigationItem.path}
                >
                  {navigationItem.label}
                </Link>
              ) : null;
            })}
          </div>
        </nav>
      </header>

      <main>{children}</main>

      <footer className="mt-20 border-t bg-slate-950 text-slate-200">
        <div className="mx-auto grid max-w-6xl gap-6 px-6 py-10 md:grid-cols-2">
          <div>
            <p
              className="min-h-6 font-bold"
              data-preview-field-path="common.websiteTitle"
            >
              {businessName}
            </p>
            <p
              className="mt-2 text-sm text-slate-400"
              data-preview-field-path="common.shortDescription"
            >
              {common?.shortDescription ?? siteData.merchant?.description ?? ''}
            </p>
          </div>
          <address className="not-italic md:text-right">
            <p className="min-h-5" data-preview-field-path="common.address">
              {common?.address ?? ''}
            </p>
            <a
              className="block min-h-5"
              href={common?.email ? `mailto:${common.email}` : undefined}
              data-preview-field-path="common.email"
            >
              {common?.email ?? ''}
            </a>
            <a
              className="block min-h-5"
              href={
                common?.contactNumber
                  ? `tel:${common.contactNumber}`
                  : undefined
              }
              data-preview-field-path="common.contactNumber"
            >
              {common?.contactNumber ?? ''}
            </a>
            <a
              className="block min-h-5"
              href={
                common?.socialMedia?.facebook
                  ? common.socialMedia.facebook
                  : undefined
              }
              data-preview-field-path="common.socialMedia.facebook"
            >
              {common?.socialMedia?.facebook ?? ''}
            </a>
            <a
              className="block min-h-5"
              href={
                common?.socialMedia?.instagram
                  ? common.socialMedia.instagram
                  : undefined
              }
              data-preview-field-path="common.socialMedia.instagram"
            >
              {common?.socialMedia?.instagram ?? ''}
            </a>
          </address>
        </div>
      </footer>
    </div>
  );
}
```

If `requirements.requiredPages` is an empty array, keep it as an empty array. Do not replace an intentional empty selection with every route by using `||`. Use `??` for nullable fallbacks.
Keep `PAGE_ROUTES` synchronized with `pages[].route`; page IDs select content
and editor sections, while the declared route controls navigation.

---

## 10. Build pages and field focus targets

Every page that renders editable data must:

1. Start with `'use client'`.
2. Call `useSiteData()`.
3. Use the exact manifest page key in `data-preview-page-key`.
4. Read every merchant-facing string, image, URL, price, label, and CTA from `content`.
5. Add `data-preview-field-path` to the exact visible leaf element for every editor field.
6. Add `data-preview-list-path` to every collection container and
   `data-preview-item-path` to every repeated item.
7. Keep editable targets and list containers mounted when empty and preserve
   cleared strings with `??`.
8. Read arrays defensively.

Do not mark a wrapper that also contains icons, labels, or other content. Inline
editing replaces the marked element's text, so a wrapper marker can destroy its
child layout. Repeated content must use an indexed path.

If one field is rendered in several places, mark every occurrence with the same
path. If two different fields currently contain identical text, they still need
their own distinct paths; never rely on matching by visible value. Legacy
value-matching is only a compatibility fallback.

The focus path is relative to `content`:

| Editor field         | Exact target attribute                               |
| -------------------- | ---------------------------------------------------- |
| Home hero title      | `data-preview-field-path="home.heroTitle"`           |
| Common email         | `data-preview-field-path="common.email"`             |
| First service name   | `data-preview-field-path="services[0].name"`         |
| Services list        | `data-preview-list-path="services"`                  |
| First service card   | `data-preview-item-path="services[0]"`               |
| Third product image  | `data-preview-field-path="products[2].imageUrl"`     |
| Second gallery image | `data-preview-field-path="gallery.galleryImages[1]"` |

Empty-state rules:

- Text, textarea, email, telephone, URL, number, and select targets stay
  mounted and render `value ?? ''`.
- An empty image keeps the same marked image slot and shows a neutral
  placeholder. Do not render `<img src="">`.
- A false boolean keeps a stable marked control or placeholder; do not remove
  the only way to turn it on.
- An empty list keeps its marked list container so collection controls can add
  the first item.
- A conditionally hidden optional section keeps a visible Edit View affordance
  or is declared as an intentional nonvisual `controlOnlyPaths` field.

Use `||` only for noneditable structural computations where an empty value is
invalid, such as a React key fallback. Never use it to choose displayed
merchant content: clearing `''` is an intentional edit.

### 10.1 Home page example

Create `src/app/page.tsx`:

```tsx
'use client';

import Link from 'next/link';
import { useSiteData } from '@/lib/siteDataContext';

const PAGE_ROUTES: Record<string, string> = {
  home: '/',
  about_us: '/about_us',
  services: '/services',
  products: '/products',
  gallery: '/gallery',
  contact: '/contact',
};

export default function HomePage() {
  const siteData = useSiteData();
  const home = siteData.content?.home;
  const enabledPages = siteData.requirements?.requiredPages ??
    siteData.template?.structure?.pages ?? ['home', 'contact'];
  const action = home?.heroButtonAction ?? '';
  const actionIsEnabled = action === 'home' || enabledPages.includes(action);
  const ctaHref = actionIsEnabled ? PAGE_ROUTES[action] : undefined;
  const bannerImageUrl = home?.bannerImageUrl ?? '';

  return (
    <section
      data-preview-page-key="home"
      className="relative isolate flex min-h-[75vh] items-center overflow-hidden px-6 py-24"
    >
      <div
        data-preview-field-path="home.bannerImageUrl"
        className="absolute inset-0 -z-20 bg-slate-800"
      >
        {bannerImageUrl ? (
          <img
            src={bannerImageUrl}
            alt=""
            className="h-full w-full object-cover"
          />
        ) : (
          <span className="sr-only">Choose a hero image</span>
        )}
      </div>
      <div className="absolute inset-0 -z-10 bg-black/55" />

      <div className="mx-auto w-full max-w-6xl text-white">
        <h1
          className="max-w-3xl text-5xl font-bold"
          data-preview-field-path="home.heroTitle"
        >
          {home?.heroTitle ?? ''}
        </h1>
        <p
          className="mt-5 max-w-2xl text-lg"
          data-preview-field-path="home.heroSubtitle"
        >
          {home?.heroSubtitle ?? ''}
        </p>
        {ctaHref ? (
          <Link
            href={ctaHref}
            className="mt-8 inline-flex rounded-lg bg-indigo-600 px-5 py-3 font-semibold"
            data-preview-field-path="home.heroButtonAction"
          >
            <span
              className="min-w-8"
              data-preview-field-path="home.heroButtonText"
            >
              {home?.heroButtonText ?? ''}
            </span>
          </Link>
        ) : null}
      </div>
    </section>
  );
}
```

The outer link marks the `select` action, while its inner text leaf marks the
button label. In Edit View, clicking the label edits the text and clicking the
button area edits the destination; navigation is suppressed. In Preview, the
link follows the selected route. Use the same nested pattern for a link whose
visible label and URL are separate editable fields.

When authoring `select` fields for button destinations or route navigation in `editorSchema`:
- Every option in `options` must match an exact declared `pages[].id` in `marketplace-template.json` (for example, `"contact"`, `"about_us"`), or an allowed sentinel such as `"none"`.
- Guard optional text and links: Templates should safely handle empty strings or unselected actions without throwing runtime errors (`const showCta = Boolean(home?.heroButtonText?.trim()) && actionIsEnabled && Boolean(ctaHref)`). Content fields (text and destination links) are authored and edited independently.

### 10.2 Dynamic list page example

Create `src/app/products/page.tsx`:

```tsx
'use client';

import { useSiteData } from '@/lib/siteDataContext';

export default function ProductsPage() {
  const siteData = useSiteData();
  const products = Array.isArray(siteData.content?.products)
    ? siteData.content.products
    : [];

  return (
    <section
      data-preview-page-key="products"
      className="mx-auto max-w-6xl px-6 py-16"
    >
      <h1
        className="min-h-10 text-4xl font-bold"
        data-preview-field-path="common.productsPageTitle"
      >
        {siteData.content?.common?.productsPageTitle ?? ''}
      </h1>

      <div
        className="mt-10 grid min-h-32 gap-6 sm:grid-cols-2 lg:grid-cols-3"
        data-preview-list-path="products"
      >
        {products.map((product, index) => {
          const itemId = product.id ?? `product-${index}`;
          const name = product.name ?? '';
          const imageUrl = product.imageUrl ?? '';

          return (
            <article
              key={itemId}
              className="overflow-hidden rounded-xl border"
              data-preview-item-path={`products[${index}]`}
            >
              <div
                className="grid aspect-[4/3] place-items-center bg-slate-100"
                data-preview-field-path={`products[${index}].imageUrl`}
              >
                {imageUrl ? (
                  <img
                    src={imageUrl}
                    alt={name}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <span className="text-sm text-slate-500">Choose image</span>
                )}
              </div>
              <div className="p-5">
                <h2
                  className="min-h-7 text-xl font-semibold"
                  data-preview-field-path={`products[${index}].name`}
                >
                  {name}
                </h2>
                <p
                  className="mt-2 text-slate-600"
                  data-preview-field-path={`products[${index}].description`}
                >
                  {product.description ?? ''}
                </p>
                <p
                  className="mt-4 font-bold"
                  data-preview-field-path={`products[${index}].price`}
                >
                  {product.price ?? ''}
                </p>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
```

Apply the same pattern to `/about_us`, `/services`, `/gallery`, and `/contact`.
For a zero-item list, keep the `data-preview-list-path` container visible so
Edit View can show **Add item**. Each rendered item needs
`data-preview-item-path`; the platform uses it for duplicate, remove, and
reorder controls. `minItems` prevents removal below the declared minimum.

### 10.3 Defensive rendering rules

Use these patterns throughout the template:

```tsx
const services = Array.isArray(siteData.content?.services)
  ? siteData.content.services
  : [];

const galleryImages = Array.isArray(siteData.content?.gallery?.galleryImages)
  ? siteData.content.gallery.galleryImages
  : Array.isArray(siteData.media?.gallery)
    ? siteData.media.gallery
    : [];

const productId = product.id ?? `product-${index}`;
const productName = product.name ?? '';
```

Do not assume list items always have an `id`. Use a stable ID when present and
an index-based fallback for the React key only. Do not expose technical IDs as
merchant fields unless the design genuinely needs them. If a strict template
stores a nonvisual technical value below `content`, declare its wildcard path,
for example `products[*].id`, in `visualEditing.controlOnlyPaths`.

Do not render links to unselected pages. This applies to the header, hero CTAs,
body buttons, cards, teaser sections, and footer. Drive all of them from:

```tsx
const enabledPages = siteData.requirements?.requiredPages ??
  siteData.template?.structure?.pages ?? ['home', 'contact'];
```

Mark every route control with the exact target manifest ID, for example
`data-target-page="services"`; never infer destinations from button wording.
An element dedicated to another page must not render when that page is absent
from `enabledPages`. Home-page service/product/project cards and their editable
content may remain when they are useful on Home, but their "view all" or
page-navigation controls must disappear. When the page is added to
`enabledPages`, those controls render again. If strict marker coverage requires
a non-navigation fallback wrapper, it must carry the same `data-target-page`
so the Marketplace safety layer hides the complete wrapper. Do not point it to
`#` or leave an inert button-styled copy visible. Strict upload validation
builds a reduced-page fixture and rejects exported selected pages that still
contain links to an unselected manifest route.

---

### 10.4 Contact and enquiry forms

Published Marketplace websites use the shared server endpoint `/site-contact`.
Do not create a separate Next.js API route, Nodemailer setup, or SMTP secret for
each template. The server maps the submitted `projectId` to the published site
and sends the message to that merchant's `businessEmail`; the visitor email is
used as `Reply-To`.

Use these field names so the form works consistently across templates:

```text
name       required visitor name
email      required visitor email
phone       optional phone number
subject    optional enquiry subject
message    required message text
```

Reservation or service-specific values such as date, time, guests, or service
may be sent in a `details` object. Read the project ID from
`siteData.project?.id`; never accept a recipient email address from the
browser. A minimal submit handler looks like this:

```tsx
const formData = new FormData(form);
const response = await fetch('/site-contact', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    projectId: siteData.project?.id,
    name: String(formData.get('name') ?? ''),
    email: String(formData.get('email') ?? ''),
    phone: String(formData.get('phone') ?? ''),
    subject: String(formData.get('subject') ?? 'Website enquiry'),
    message: String(formData.get('message') ?? ''),
  }),
});
if (!response.ok) throw new Error('Unable to send enquiry.');
```

Show a success or error state and keep the form's normal `name` attributes.
The canonical starter implements this directly in `src/app/contact/page.tsx`.
The Marketplace build also adds a compatibility bridge to exported forms from
older templates; templates with their own handler should add
`data-marketplace-contact-disabled` to opt out of that bridge. Do not put SMTP
credentials or a hard-coded business recipient in the template ZIP.

---

## 11. Test the template

Run these checks from the template project directory:

```bash
npm install
npm run lint
npm run build
```

The build passes only when the `out/` directory is created.

Then test locally:

```bash
npm run dev
```

Verify all of the following:

- Every declared route loads directly and through navigation.
- Edit View selects fields and collection controls without following links.
- Preview activates links, buttons, menus, forms, and every declared route.
- Internal links work when a non-empty `NEXT_PUBLIC_SITE_BASE_PATH` is used.
- Text, textarea, email, tel, URL, image, number, boolean, and select fields
  preserve their schema value type and visibly/behaviorally affect the design.
- Primitive and object lists support add, duplicate, remove, and reorder; an
  empty list can add its first item and `minItems` is enforced.
- Missing optional text and images do not crash the page.
- Empty `products`, `services`, `gallery`, and `media` arrays do not crash the build.
- Mobile, tablet, and desktop layouts work.
- Browser console has no serious errors.
- No secret or local-only URL is used.
- A recursive audit confirms that every `content` leaf can be edited and every merchant-specific rendered value comes from `content`.
- Clearing every optional value leaves a reusable marked edit target.
- Two different fields with identical demo values still select their own exact paths.
- Admin test preview and merchant editor preview use the real template, not a separate hardcoded mockup.

### 11.1 Test a base path

PowerShell:

```powershell
$env:NEXT_PUBLIC_SITE_BASE_PATH='/template-test'
npm run build
Remove-Item Env:NEXT_PUBLIC_SITE_BASE_PATH
```

Bash:

```bash
NEXT_PUBLIC_SITE_BASE_PATH=/template-test npm run build
```

### 11.2 Test generated-data compatibility

The upload validator temporarily replaces `siteDataFile` with a Marketplace-shaped payload before it builds. Your code must compile when:

- `template.structure` is `null`.
- `requirements.requiredPages` is empty.
- all `media` arrays are empty.
- optional objects or values are `null`.
- list items do not contain an `id`.

The optional `SiteData` interface and defensive examples in this guide are designed for that test.

### 11.3 Run the standalone Marketplace preflight locally

The authoring kit includes `tools/marketplace-template-validator.cjs`. It is a
standalone Node.js 20+ bundle of the same manifest, archive-policy,
probe-content, selected-page, and empty-state contract rules used by the
Marketplace server. From the authoring-kit root, run:

```bash
npm run validate -- "/absolute/path/to/my-template"
```

The command first creates a clean source-only snapshot in an operating-system
temporary directory. It installs that snapshot's dependencies, runs the
template's `buildCommand` twice with a non-empty validation base path, and
inspects source and exported HTML for both strict fixtures. The developer's
working data and build folders are not modified.

AI agents and CI should use JSON mode so every step and error is machine
readable:

```bash
npm run validate -- "/absolute/path/to/my-template" --json
```

`--skip-install` and `--skip-build` are diagnostic shortcuts that operate on a
working directory. A final validation must not use them because reused
dependencies or exports cannot prove that the upload ZIP is self-contained.

---

## 12. Create the ZIP package

Use the authoring kit to build and validate the exact archive that will be
uploaded:

```bash
npm run package:template -- "/absolute/path/to/my-template" \
  --output "/absolute/path/to/my-template.zip"
```

The command writes to a temporary archive, excludes dependencies, generated
output, secrets, logs, build-info files, OS metadata, and old ZIPs, then
extracts and fully validates that exact archive. The requested output path is
published only after all checks pass. Existing output is preserved unless
`--force` is provided.

The manual commands below are fallback references only. If they are used,
validate the resulting ZIP directly before upload:

```bash
npm run validate -- "/absolute/path/to/my-template.zip"
```

### 12.1 PowerShell example

Run inside `my-template/`:

```powershell
$packageItems = @(
  'marketplace-template.json',
  'package.json',
  'package-lock.json',
  'next.config.ts',
  'tsconfig.json',
  'next-env.d.ts',
  'postcss.config.mjs',
  'eslint.config.mjs',
  'src',
  'public'
) | Where-Object { Test-Path -LiteralPath $_ }

Compress-Archive -Path $packageItems -DestinationPath '..\my-template.zip' -Force
```

### 12.2 Bash example

Run inside `my-template/`:

```bash
zip -r ../my-template.zip . \
  -x "node_modules/*" ".next/*" ".cache/*" ".turbo/*" \
     ".yarn/cache/*" ".pnpm-store/*" "out/*" "dist/*" "build/*" \
     "coverage/*" ".git/*" ".env*" "*.log" "*.zip" \
     "**/.DS_Store" "**/Thumbs.db"
```

Open the ZIP before uploading and confirm:

- `marketplace-template.json` is at the archive root.
- `package.json`, lock file, source, config, and public assets are present.
- `node_modules`, `.next`, `.cache`, `.turbo`, `out`, `dist`, `build`, and `coverage` are absent.
- `.env*`, logs, OS metadata, and nested ZIP files are absent.
- the ZIP does not contain another copy of itself.

On Bash-compatible systems, verify the archive before upload:

```bash
unzip -t ../my-template.zip
unzip -Z1 ../my-template.zip | sed -n '1,120p'
```

After upload or revalidation, review the admin build log. Server-side
revalidation remains mandatory even after a local pass because the server is
the authoritative security boundary. The platform derives
selected-page content-path metadata from the validated exported markers and
stores it with the template; do not add that generated metadata to the source
manifest or ZIP.

---

## 13. Upload or resubmit

### 13.1 First submission

1. Open **Developer Portal → Templates**.
2. Open **Create Template**.
3. Enter the template name.
4. Select the correct category and style.
5. Add a short, accurate description.
6. Add the public live demo website URL.
7. Upload one or more preview screenshots.
8. Upload the Next.js `.zip` package.
9. Select **Create Template**.
10. Keep the package build window open and check the extract, install, and build results.

The package is ready for review only after validation finishes successfully.

### 13.2 If validation fails

1. Open the package issue/build details.
2. Read the first useful build error, not only the final exit-code line.
3. Fix the source project on your computer.
4. Run `npm run build` again.
5. Create a new clean ZIP.
6. Upload the updated package.

### 13.3 If an admin requests changes

1. Open the template feedback.
2. Fix every requested item.
3. Build and retest locally.
4. Open **Submit fixes**.
5. Upload the fixed ZIP and add a short note describing the changes.

---

## 14. Final checklist

### Package

- [ ] `marketplace-template.json` is at ZIP root.
- [ ] `framework` is `nextjs-static-export`.
- [ ] New templates use manifest `version: 2` with
      `visualEditing.contractVersion: 1` and `visualEditing.mode: "strict"`.
- [ ] Every v2 page declares its canonical `route`.
- [ ] `siteDataFile` points to the real demo JSON.
- [ ] `outputDirectory` is `out`.
- [ ] `basePathEnvVar` matches `next.config.ts`.
- [ ] `package.json` and `package-lock.json` are included.
- [ ] `node_modules`, `.next`, `.cache`, `.turbo`, `out`, `dist`, `build`, `coverage`, `.git`, secrets, logs, and old ZIPs are excluded.

### Data and pages

- [ ] Every editable value is read from `content` through `useSiteData()`.
- [ ] UI components do not import `site-data.json` directly.
- [ ] Every manifest editor path exists in demo `content`.
- [ ] Every leaf under `content` is editable and visibly/behaviorally used.
- [ ] Every visible merchant-specific value comes from `content`, with no hardcoded duplicate.
- [ ] Page IDs, `pageKey`, selected-page values, and preview keys match; each
      page route is declared. A deliberately different content section path is
      mapped by `pageKey`.
- [ ] Object lists contain a complete demo item or have explicit schema fields.
- [ ] Every editor field is visibly used in the design.
- [ ] Page IDs, `pageKey`, route names, and preview page keys match.
- [ ] Header, hero, body, cards, teaser sections, and footer omit links and
      dedicated sections for unselected pages; no disabled or `#` substitute is
      rendered.
- [ ] Optional values and lists have safe fallbacks.
- [ ] Lists work even when an item has no `id`.
- [ ] `controlOnlyPaths` contains only genuine nonvisual behavioral/config paths
      and uses `[*]` wildcards for object-list fields when needed.

### Live preview

- [ ] `SiteDataProvider` wraps the complete website.
- [ ] Header and footer use `useSiteData()`.
- [ ] All editable pages are client components.
- [ ] The three Marketplace message strings are unchanged.
- [ ] Every route has `data-preview-page-key`.
- [ ] Every visible merchant-facing value has an exact `data-preview-field-path`.
- [ ] Every list has `data-preview-list-path`, including its zero-item state.
- [ ] Every repeated item has indexed `data-preview-item-path`, and every item
      leaf uses an indexed field path such as `services[0].name`.
- [ ] Every `data-preview-static` marker is deliberate source markup on the
      smallest genuinely fixed element; no script, transform, wrapper, or
      post-build rewrite blanket-injects it.
- [ ] Empty values retain a visible editable target instead of unmounting.
- [ ] Clearing text does not resurrect defaults through `||` fallbacks.
- [ ] Logo, website/shop name, navigation labels, headings, button/link labels,
      button/link destinations, contact/social values, and footer copy are all
      mapped separately.
- [ ] All primitive field types and collection add/duplicate/remove/reorder are
      tested in Edit View.
- [ ] Links, buttons, menus, forms, and route navigation are tested in Preview.

### Visual customization (optional)

- [ ] Layout/components read
      `siteData.template.structure.theme` and expose CSS variables
      (`--brand-color`, `--brand-secondary`, `--brand-accent`,
      `--page-background`, `--page-text`, `--hero-min-height`,
      `--section-padding`).
- [ ] Optional `themeSchema` in `marketplace-template.json` documents supported
      tokens and defaults (see Section 18).
- [ ] Brand colors used for buttons, links, accents, and hero height come from
      theme tokens with CSS fallbacks, not hardcoded merchant-specific values.

### Quality and upload

- [ ] `npm run lint` passes, or all remaining warnings are understood.
- [ ] `npm run build` creates `out/`.
- [ ] The build works with a non-empty base path.
- [ ] The design works on mobile and desktop.
- [ ] The live demo URL is public.
- [ ] Preview screenshots are clear and current.

---

## 15. Common errors

### Manifest not found

**Cause:** the ZIP contains an extra parent directory.

**Fix:** rebuild the archive so `marketplace-template.json` is at ZIP root.

### Strict visual-editing validation fails

For a v2 template, check that `visualEditing` declares contract version `1` in
strict mode, every page has a canonical route and page marker, every schema/data
leaf has an exact field marker (or a legitimate `controlOnlyPaths` exemption),
and every list/item has its exact collection marker. Do not downgrade a new
template to v1 to hide the error; v1 legacy behavior exists only for older
packages.

When the validator returns many errors at once, it usually means the exported
page contains visible links, buttons, images, or text that were never marked
with the exact `data-preview-*` target the editor expects. The fix is almost
always to move the marker onto the smallest visible leaf, keep the element
mounted in empty states, and make sure the rendered asset or link still resolves
through the template's base path.

If the error says a marker is on or inside `data-preview-static`, remove the
static marker from the editable element and every ancestor. The editor
intentionally ignores the complete subtree beneath a static ancestor. Mark only
the smallest genuinely fixed leaf as static; never mark a page, layout, section,
card, form, `<html>`, or `<body>` static when it contains editable targets.

If the error reports a link to an unselected page, filter the destination with
`requirements.requiredPages` in every header, hero, body, card, teaser, menu,
and footer. If an editable label must remain mounted, render it as visible
non-navigation text when its route is unavailable. Do not use `href="#"`, a
disabled link, a hidden copy, or an old hardcoded route. Rebuild the ZIP after
the full local validator passes; uploading an older archive reproduces old
errors even when the source directory is fixed.

### Build succeeds locally but fails after upload

Common causes:

- a required dependency was installed globally but is missing from `package.json`;
- a local file is outside the ZIP;
- code assumes demo JSON fields can never be `null`;
- a rigid `typeof siteData` type conflicts with validation data;
- environment secrets are required at build time.

Fix the project so it builds using only a newly extracted copy of the ZIP.

### Live preview shows old text

**Cause:** a page, header, or footer imports `site-data.json` directly or renders editable content in a server component.

**Fix:** add `'use client'` and read the value through `useSiteData()`.

### Selecting a field does not scroll to it

Check that:

- `MARKETPLACE_PREVIEW_FOCUS_PAGE` is unchanged;
- the page root uses the exact `data-preview-page-key`;
- the visible element uses the exact `data-preview-field-path`;
- list fields include indexes, for example `products[0].name`;
- the route name matches the page ID.

If a field becomes impossible to select after deleting its text, keep its
marked element mounted and render the empty string. The Marketplace bridge will
provide the empty-field edit affordance.

### Internal links break in Marketplace preview

**Cause:** routes or asset URLs ignore the generated base path.

**Fix:** keep `basePath` in `next.config.ts`, use `next/link` for internal routes, and keep local assets in `public/`.

If links work in Preview but do not navigate in Edit View, there is no error:
Edit View intentionally intercepts them so their label or destination can be
edited.

### Static export fails

Remove features that require a running Next.js server, including:

- Server Actions
- middleware
- API routes used at runtime
- ISR/revalidation
- runtime database access
- dynamic routes that are not generated at build time

Use browser-side behavior, external services, or pre-generated static content instead.

### Images fail

Use HTTPS URLs for editable merchant images. Keep `images.unoptimized: true`. For arbitrary merchant image domains, a normal `<img>` element is the simplest static-export-safe choice. If you use a file from `public/`, prepend `process.env.NEXT_PUBLIC_SITE_BASE_PATH || ''` to its root-relative path so it also loads inside a Marketplace preview path.

If an image is merchant-editable, mark the actual image slot itself with `data-preview-field-path`; a caption or wrapper marker does not cover the image. If the image is part of a repeated card, keep the card object atomic and give the image its indexed path, such as `products[0].imageUrl`.

---

After all checklist items pass, upload the clean ZIP and keep the original source project so future review changes can be rebuilt and resubmitted safely.

---

## 16. Copy-paste AI modification prompt

Developers may copy the prompt below into an AI coding model together with this guide and their template source. Replace the bracketed values. The prompt deliberately avoids assuming any fixed business type, routes, or content field names.

For a prompt that discovers paths automatically and can be pasted without
editing bracket variables, use the complete repository file
`prompts/marketplace-template-master-prompt.md`. It adds explicit
Standard/Premium behavior, static-ancestor protection, selected-page probe
requirements, base-path verification, ZIP inventory checks, and a strict
definition of done. Keep this section as the portable inline alternative.

```text
You are modifying an existing Next.js App Router website into a Marketplace-compatible static template.

PROJECT
- Template directory: [ABSOLUTE OR WORKSPACE-RELATIVE PATH]
- Business/design type: [RESTAURANT / CONSTRUCTION / CLINIC / PORTFOLIO / OTHER]
- Preserve: the existing visual design, responsive behavior, animations, and public assets unless a Marketplace requirement makes a targeted change necessary.
- Marketplace developer guide: [PASTE OR ATTACH THE COMPLETE GUIDE]

GOAL
Make every merchant-specific value in this particular template editable from its own `src/data/site-data.json`, visible in both the merchant editor and admin test preview, and safe for Marketplace static builds. Templates differ. Do not impose a fixed `home/about/services/products/gallery` interface unless those sections really exist in this design.

NON-NEGOTIABLE RULES
1. Inspect the entire project before editing. Read `marketplace-template.json`, `package.json`, `next.config.*`, `src/data/site-data.json`, the root layout, every route, header, footer, shared component, and existing preview/data provider.
2. Inventory every merchant-specific visible or functional value: headings, paragraphs, labels, logos, images, video/poster URLs, links, button text/actions, cards, lists, prices, contact data, social URLs, hours, maps, footer copy, SEO-visible business copy, and template-specific sections.
3. Design the content tree from this template's actual UI. All editable values must live below `siteData.content`. Keep `content.common.logoUrl` as the editable website logo. `merchant`, `media`, and local assets are metadata/fallbacks only.
4. Use `useSiteData()` in client-rendered UI. Do not import `site-data.json` directly into a page, header, footer, or editable UI component. A build-time metadata helper may import it only for server metadata.
5. Do not leave hardcoded duplicates of values that also exist in `content`. Decorative constants that are not merchant-specific may remain hardcoded.
6. Keep all fields optional at the component boundary. Handle missing/null objects, empty arrays, missing list IDs, invalid optional URLs, and absent images without crashes.
7. Preserve the exact Marketplace message bridge strings:
   - MARKETPLACE_PREVIEW_SITE_DATA
   - MARKETPLACE_PREVIEW_READY
   - MARKETPLACE_PREVIEW_FOCUS_PAGE
8. Wrap the whole site in `SiteDataProvider`, including the header and footer. Deep-merge object preview updates and replace arrays with the incoming arrays.
9. Every page root must expose its exact manifest page ID with `data-preview-page-key`. Every editable leaf must expose its exact `data-preview-field-path`. Every list must expose `data-preview-list-path`, every repeated item must expose indexed `data-preview-item-path`, and item leaf paths use indexes such as `projects[0].title`.
10. Use manifest version 2 with `visualEditing: { "contractVersion": 1, "mode": "strict", "controlOnlyPaths": [] }`. Every page declares a canonical route. The manifest page ID, `editorSchema.sections[].pageKey`, requirements key, and preview page key match; the content section path may differ when `pageKey` maps it deliberately.
11. `editorSchema` may customize labels, order, field types, select options, and validation. It may be omitted when inference is sufficient. If present, make it accurate; the platform will recursively add content fields missing from a partial schema.
12. For every object list, put at least one complete realistic demo item in `site-data.json`, or explicitly declare the item fields in `editorSchema` if the list must be empty.
13. Configure a true static export with `output: 'export'`, the manifest base-path environment variable, and `images.unoptimized: true`. Do not use runtime API routes, Server Actions, middleware, ISR, a runtime database, or ungenerated dynamic routes.
14. Internal navigation and local public assets must work under a non-empty Marketplace base path.
15. Do not add `node_modules`, `.next`, `.cache`, `.turbo`, `.yarn/cache`, `.pnpm-store`, `out`, `dist`, `build`, `coverage`, `.git`, `.env*`, logs, OS/editor metadata, or nested ZIP files to the package.
16. Keep every editable leaf and list container mounted when empty. Use `??`, not `||`, for displayed merchant values. Provide stable placeholders for empty images, false booleans, empty actions, and zero-item lists.
17. Treat Edit View and Preview separately: Edit View intercepts links/buttons and exposes field and collection controls; Preview must activate navigation, menus, forms, and actions.
18. The Marketplace derives selected-page field usage from exact markers in each exported route. Do not author `renderedContentPathsByPage`, do not use hidden markers to fake usage, and do not ask runtime AI to choose questions. If Home renders `services[*].name`, mark that service name on Home even when the Services page is unselected.
19. Render repeatable data from the real current array with `.map((item, index) => ...)`. Never address fixed or sparse demo positions such as `services[0]`, `services[2]`, and `services[6]`; never render a card whose current array item does not exist.
20. One repeated business entity is one object-list item. A primitive image list is allowed only when each item is truly just one image. Named placements such as desktop/mobile hero images are separate fields. Every initial/repeatable image placement needs its own exact marker and upload path.
21. Set the real `minItems` and optional `maxItems` on list schema nodes. Require `0 <= minItems <= maxItems` when a maximum exists. Keep demo length within those bounds, render every valid item, and omit `maxItems` for unbounded lists.
22. Treat `id`, `productId`, `serviceId`, `projectId`, `identifier`, `uuid`, `uid`, and equivalent internal identity paths as system-managed. Put nonvisual wildcard paths such as `products[*].id` in `controlOnlyPaths`, never ask the merchant for them, never use an ID in a preview path, and use them only as stable internal/React identities. Marketplace generates and repairs them.
23. Demo merchant values live only in `src/data/site-data.json`. Never restore demo names, services, descriptions, cards, or images from JSX constants, `value || DEMO_VALUE`, helper fallbacks, or fallback arrays. When incoming content is empty, keep an empty marked target/container or a neutral non-merchant placeholder.
24. Use `data-preview-static` only for a genuinely fixed noneditable element, author it deliberately in the JSX/source on the smallest such element, and explain why it is static. Never use a script, compiler transform, broad wrapper, or post-build HTML rewrite to blanket-inject `data-preview-static`; strict validation rejects programmatic injection.

REQUIRED WORKFLOW
A. Audit
- Produce a concise mapping of route/component -> visible value -> proposed `content` path.
- Identify every hardcoded merchant value, direct JSON UI import, fixed content type, missing preview target, and base-path/static-export risk.
- Treat existing JSON fields that are never rendered and rendered hardcoded values that are absent from JSON as defects.
- Produce a selected-page usage table: manifest page ID -> every content path actually rendered on that route, including shared and cross-page fields.
- Produce a list/cardinality table: list path -> item shape -> demo count -> minItems -> optional maxItems -> every route that renders it.
- Identify fixed/sparse index reads, parallel positional arrays, fallback demo arrays, technical ID questions, and image placements without exact paths as blocking defects.

B. Implement the template-specific data contract
- Update `src/data/site-data.json` with realistic demo defaults for every editable value.
- Use a `common` object for site-wide values and top-level page/feature sections that reflect the real design.
- Add `common.logoUrl` and render it before `merchant.logoUrl`, media URLs, or local logo assets.
- Define optional TypeScript types for this template only. Include an index signature or generic fallback; do not import a Marketplace-wide fixed content type.

C. Implement live data and focus behavior
- Add or repair `SiteDataProvider` and `useSiteData()`.
- Ensure preview updates immediately change the same real components used by the published site.
- Add exact page, field, list, and item data attributes without changing the design.
- Mark separate values separately, including logo, shop name, navigation labels, page headings, button/link labels, button/link destinations, contact/social values, and footer copy.
- Keep targets mounted after clear and keep zero-item list containers available for Add.
- Ensure focusing an editor field can navigate to its page and scroll/highlight its rendered target.

D. Implement manifest and editor behavior
- Keep `marketplace-template.json` at the ZIP root.
- Set framework to `nextjs-static-export`, `siteDataFile` to the real JSON path, output directory to `out`, and the correct base-path environment variable.
- Use strict manifest v2 visual editing and declare the canonical route for every supported page.
- Add an accurate optional `editorSchema` when field inference needs better types, labels, order, options, or validation.
- Never omit a visible field from `content`. Never rely on schema omission to hide a hardcoded or technical value.
- Put internal list identity paths in `visualEditing.controlOnlyPaths` using `[*]`; do not put any visible or behavioral merchant value there.
- Add `minItems` and optional `maxItems` only to real list nodes, keep defaults within bounds, and verify Add/duplicate/remove/reorder at both limits.

E. Verify exhaustively
- Recursively enumerate every leaf path in `siteData.content` and prove where it is used.
- Recursively inspect the rendered template and prove every merchant-specific value comes from a content path.
- Test live edits for strings, text areas, numbers, booleans, images, nested objects, primitive lists, object lists, added/removed list items, logo, header, footer, and custom pages.
- Test duplicate/reorder collection actions, `minItems`, an initially empty list,
  cleared values that remain clickable, and distinct paths that contain equal
  text.
- Test that Edit View intercepts interactions and Preview activates every link,
  button, menu, form, and route.
- Test null/missing optional values, empty arrays, missing list IDs, and selected/unselected pages.
- Run install, lint, and production build. Confirm `out/` exists.
- Run a build with a non-empty base path.
- From the authoring-kit root, run `npm run validate -- "[TEMPLATE DIRECTORY]" --json` without skip flags and require package-policy, probe-content, and empty-state phases to pass.
- Inspect the final ZIP contents and run an archive integrity test.

F. Package
- Add/update `.gitignore` with all cache/build/secret exclusions.
- Run `npm run package:template -- "[TEMPLATE DIRECTORY]" --output "[PACKAGE].zip"` from the authoring-kit root.
- Upload only the ZIP published after fresh-extraction validation.
- Do not include the parent project directory or any forbidden generated/cache files.

DELIVERABLES
1. Make the code changes; do not only describe them.
2. Provide a short content-path audit summary.
3. Provide selected-page usage and list/cardinality audit summaries.
4. Report all tests/builds and the local Marketplace contract validator's exact outcome.
5. Provide the clean ZIP path and archive validation result.
6. Report any remaining issue honestly. Do not claim completion if a content leaf is unused, a visible value is hardcoded, a sparse/fixed list reference remains, or a required check failed.

Do not stop after fixing the first missing field. Complete the recursive audit for this template's entire data tree and entire rendered website.
```

---

## 17. Machine-readable AI restructuring spec

For agents that accept structured instructions, the following JSON is the machine-readable equivalent of section 16. The standalone copy is `prompts/marketplace-template-ai-restructure-prompt.json`.

Replace the `{{...}}` variables, give the agent the complete template and this guide, and require every completion-gate item to pass. The Developer UI intentionally embeds the complete block here because it renders this guide document directly.

```json
{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "specId": "marketplace-template-ai-restructure",
  "specVersion": 7,
  "kind": "ai_coding_prompt",
  "title": "Strict Marketplace Template Restructuring Prompt",
  "executionInstruction": "Inspect and modify the complete template. Do not stop at an audit or the first repaired field. Treat every rule and completion gate in this document as mandatory unless an input explicitly marks it not applicable.",
  "variables": {
    "templateDirectory": "{{TEMPLATE_DIRECTORY}}",
    "businessOrDesignType": "{{BUSINESS_OR_DESIGN_TYPE}}",
    "marketplaceAuthoringKitDirectory": "{{MARKETPLACE_AUTHORING_KIT_DIRECTORY}}",
    "packageName": "{{PACKAGE_NAME}}",
    "additionalConstraints": "{{ADDITIONAL_CONSTRAINTS_OR_NONE}}"
  },
  "role": "You are a senior Next.js, static-export, content-modeling, and Marketplace visual-editing engineer.",
  "objective": "Restructure the existing design into a generic strict Marketplace template whose real components are driven entirely by its template-specific siteData.content tree, remain live-editable, produce deterministic selected-page questions, and build as a source-only static package.",
  "preserve": [
    "existing visual design",
    "responsive layout",
    "animations and interaction design",
    "public assets that are decorative or legitimate demo data-file assets",
    "route intent unless strict static export requires a targeted correction"
  ],
  "requiredInputs": [
    "marketplace-template.json",
    "package.json and lock file",
    "next.config.* and TypeScript configuration",
    "src/data/site-data.json or the manifest-declared siteDataFile",
    "root layout",
    "every route and shared layout component",
    "header, navigation, footer, forms, cards, carousels, galleries, and modals",
    "existing SiteDataProvider/useSiteData implementation",
    "the complete Marketplace Template Developer Guide"
  ],
  "contract": {
    "templateSpecificShape": {
      "rules": [
        "Do not impose a universal home/about/services/products/gallery shape.",
        "Derive the content tree from this design's actual merchant-visible and behavioral values.",
        "Every editable value lives below siteData.content.",
        "Use content.common for truly site-wide values and template-specific page or feature sections for everything else.",
        "Keep content.common.logoUrl as the editable website logo when the design has a logo."
      ]
    },
    "manifest": {
      "required": {
        "framework": "nextjs-static-export",
        "version": 2,
        "visualEditing.contractVersion": 1,
        "visualEditing.mode": "strict",
        "siteDataFile": "the real template data-file path",
        "outputDirectory": "out",
        "pages[].route": "one canonical static route per declared page"
      },
      "keyEquality": [
        "pages[].id",
        "editorSchema.sections[].pageKey",
        "requirements.requiredPages entries",
        "data-preview-page-key"
      ],
      "rules": [
        "Keep marketplace-template.json at the ZIP root.",
        "Do not downgrade to manifest v1 to avoid strict validation.",
        "Do not author renderedContentPathsByPage; Marketplace derives it from validated exported markers.",
        "Use lowercase stable page IDs and canonical static routes without query strings or hashes."
      ]
    },
    "selectedPageMapping": {
      "sourceOfTruth": "Exact data-preview-field-path markers exported beneath each route's exact data-preview-page-key.",
      "rules": [
        "Produce a page-to-content-path audit before editing.",
        "Mark shared header/footer values on every route where they render.",
        "Mark cross-page content on the selected page that consumes it; a Home service card still uses services[${index}] paths.",
        "Do not use hidden, aria-hidden, display:none, visibility:hidden, or data-preview-static descendants to fake page usage.",
        "Do not call AI per merchant or page selection to decide questions; deterministic marker metadata and the admin-approved intake plan perform that filtering.",
        "Filter every header, hero, body, card, teaser-section, and footer destination through requirements.requiredPages.",
        "Completely omit CTAs and sections dedicated to unselected routes; never leave href=\"#\", disabled controls, hidden copies, or hardcoded route links.",
        "Do not delete content paths genuinely rendered on selected routes."
      ]
    },
    "exactMarkers": {
      "attributes": {
        "page": "data-preview-page-key",
        "field": "data-preview-field-path",
        "list": "data-preview-list-path",
        "item": "data-preview-item-path",
        "static": "data-preview-static"
      },
      "rules": [
        "Put a page marker on each route root.",
        "Put a field marker on the smallest real visible or behavioral leaf.",
        "Put a list marker on the collection container and keep it mounted at zero items.",
        "Put an indexed item marker on every current repeated item.",
        "Use current array indexes in item and field paths, never database IDs.",
        "Use JSX template literals such as products[${index}].name so add, duplicate, remove, and reorder remain correct.",
        "Mark a control's label and destination as separate fields when both are editable.",
        "Keep cleared strings, images, zero, false booleans, actions, and required items mounted and selectable.",
        "Author data-preview-static deliberately in JSX on the smallest genuinely fixed element. Never use a script, compiler transform, wrapper, or post-build HTML rewrite to blanket-inject static markers."
      ]
    },
    "listsAndCards": {
      "atomicityRule": "One repeated visual/business entity equals one list item containing all fields and images for that entity.",
      "cardinality": {
        "minItems": {
          "supported": true,
          "required": false,
          "meaning": "Enforced lower bound for Add/remove and submission.",
          "default": 0
        },
        "maxItems": {
          "supported": true,
          "required": false,
          "meaning": "Enforced upper bound for Add/duplicate and submission.",
          "constraint": "When present, maxItems is an integer greater than or equal to minItems."
        }
      },
      "rules": [
        "Render the real current array with map((item, index) => ...).",
        "Never render fixed or sparse demo positions such as indexes 0, 2, and 6.",
        "Never mount a repeated card whose current array item does not exist.",
        "Never split one card across parallel positional arrays.",
        "Keep every object-list demo item complete, or explicitly declare fields when the default list is empty.",
        "Keep demo list length within minItems and maxItems.",
        "Omit maxItems for a genuinely unbounded list.",
        "Test zero, minimum, one, maximum when present, add, duplicate, remove, and reorder states."
      ]
    },
    "images": {
      "rules": [
        "Use an image field for every named non-repeatable placement.",
        "Keep desktop/mobile, hero/about, and other semantically different placements as separate fields.",
        "Use an object-list image field when the image belongs to a product, service, project, person, menu item, or other card.",
        "Use a primitive image list only when each repeated item is truly only an image.",
        "Give every repeated image its own indexed item and field marker.",
        "Keep an empty neutral image slot mounted; do not restore a demo business image in code.",
        "Prefix local public assets with the manifest base-path environment variable."
      ],
      "primitiveImageListExample": {
        "content": {
          "home": {
            "heroSlides": [
              "/demo/hero-01.webp",
              "/demo/hero-02.webp",
              "/demo/hero-03.webp"
            ]
          }
        },
        "editorSchemaField": {
          "key": "heroSlides",
          "type": "list",
          "label": "Hero slideshow images",
          "minItems": 1,
          "maxItems": 5,
          "itemField": {
            "type": "image",
            "label": "Slide image"
          }
        },
        "jsxPattern": [
          "<div data-preview-list-path=\"home.heroSlides\">",
          "  {(home?.heroSlides ?? []).map((imageUrl, index) => (",
          "    <div key={`${imageUrl}-${index}`} data-preview-item-path={`home.heroSlides[${index}]`}>",
          "      <div data-preview-field-path={`home.heroSlides[${index}]`}>",
          "        {imageUrl ? <img src={imageUrl} alt=\"\" /> : <EmptyImageSlot />}",
          "      </div>",
          "    </div>",
          "  ))}",
          "</div>"
        ]
      }
    },
    "systemIdentifiers": {
      "recognizedExamples": [
        "id",
        "productId",
        "serviceId",
        "projectId",
        "project_id",
        "identifier",
        "uuid",
        "uid"
      ],
      "rules": [
        "Internal identifiers are platform-generated and repaired; the merchant never enters them.",
        "Use IDs only for stable React keys, internal references, or nonvisual behavior.",
        "Add nonvisual wildcard ID paths such as products[*].id to visualEditing.controlOnlyPaths.",
        "Never use an ID inside data-preview-field-path, data-preview-item-path, or list ordering logic.",
        "Adding or duplicating an item must receive a fresh identity; edit, reorder, and save preserve existing identities.",
        "Do not expose IDs, routes, slugs, ordering indexes, enabled flags, or other plumbing as plain merchant questions unless they are genuinely visible business values."
      ]
    },
    "demoAndFallbacks": {
      "rules": [
        "Realistic demo values belong only in the declared siteDataFile.",
        "Do not duplicate demo merchant text, cards, services, products, contact values, or images in JSX/TS constants.",
        "Do not use value || DEMO_VALUE, contentText(value, DEMO_VALUE), or fallback demo arrays for editable values.",
        "Render incoming empty values as empty marked targets or neutral non-merchant placeholders.",
        "Decorative constants and accessibility-only generic text may remain hardcoded and should be marked static when appropriate.",
        "merchant and media may provide registered-data or asset fallbacks, but must never resurrect the template author's demo business."
      ],
      "forbiddenPatterns": [
        "services.length ? services : DEMO_SERVICES",
        "title || 'Demo Company'",
        "contentText(description, 'Demo description')",
        "imageUrl || '/demo-business-photo.jpg'"
      ]
    },
    "livePreview": {
      "requiredProtocolStrings": [
        "MARKETPLACE_PREVIEW_SITE_DATA",
        "MARKETPLACE_PREVIEW_READY",
        "MARKETPLACE_PREVIEW_FOCUS_PAGE"
      ],
      "rules": [
        "Wrap the complete rendered site, including header and footer, in SiteDataProvider.",
        "Read editable UI through useSiteData, not direct JSON imports.",
        "Deep-merge objects and replace arrays when preview data arrives.",
        "Validate parent message source/origin and announce readiness.",
        "Use the same real components for local demo, live editor preview, admin test, and published static output."
      ]
    },
    "renderingAndBuild": {
      "rules": [
        "Keep component-boundary types optional and nullable.",
        "Use optional chaining and nullish coalescing for merchant values.",
        "Do not infer a rigid SiteData type from demo JSON.",
        "Configure output: export, images.unoptimized: true, and basePath from the manifest environment variable.",
        "Do not use runtime API routes, Server Actions, middleware, ISR, runtime databases, or ungenerated dynamic routes.",
        "Make internal routes and public assets work under a non-empty base path."
      ]
    },
    "package": {
      "requiredAtZipRoot": [
        "marketplace-template.json",
        "package.json",
        "lock file",
        "source",
        "configuration",
        "required public assets"
      ],
      "forbidden": [
        "node_modules",
        ".next",
        ".cache",
        ".turbo",
        ".yarn/cache",
        ".pnpm-store",
        "out",
        "dist",
        "build",
        "coverage",
        ".git",
        ".env files",
        "logs",
        "OS/editor metadata",
        "nested ZIP files",
        "the parent source directory as an extra archive level"
      ]
    }
  },
  "workflow": [
    {
      "phase": "audit",
      "actions": [
        "Inspect every required input before editing.",
        "Recursively inventory every content leaf and every merchant-specific rendered or behavioral value.",
        "Create route/component/value/content-path and selected-page usage tables.",
        "Create list path/item shape/demo count/minItems/maxItems/rendered routes table.",
        "Identify hardcoded merchant fallbacks, direct JSON UI imports, sparse indexes, parallel arrays, technical questions, unmarked image slots, and static-export risks."
      ],
      "requiredOutput": "A concrete audit with no generic assumptions about business type or routes."
    },
    {
      "phase": "content_model",
      "actions": [
        "Design the template-specific siteData.content tree from the real UI.",
        "Make repeated cards atomic object items and pure slides primitive image items.",
        "Move all demo merchant values into the data file and remove code fallbacks.",
        "Define optional template-specific TypeScript types."
      ]
    },
    {
      "phase": "runtime_and_markers",
      "actions": [
        "Add or repair SiteDataProvider/useSiteData and the exact message bridge.",
        "Connect header, navigation, footer, pages, forms, cards, and images to live content.",
        "Add exact page, field, list, and item markers on real visible targets.",
        "Keep empty targets and containers mounted."
      ]
    },
    {
      "phase": "manifest_and_schema",
      "actions": [
        "Create or repair strict manifest v2 and canonical pages.",
        "Declare accurate schema types, labels, required rules, options, minItems, and optional maxItems.",
        "Add only nonvisual system paths to controlOnlyPaths.",
        "Keep demo cardinality within declared bounds."
      ]
    },
    {
      "phase": "verification",
      "actions": [
        "Test all routes, selected/unselected pages, shared and cross-page fields, and verify selected-page HTML contains no links to unselected manifest routes.",
        "Test all primitive types and every list operation at zero/minimum/maximum states.",
        "Test missing IDs, nulls, empty arrays, cleared values, equal visible values at distinct paths, and empty image slots.",
        "Run install, lint, static build, base-path build, Marketplace local contract validation, archive integrity, and archive-content inspection."
      ]
    },
    {
      "phase": "package",
      "actions": [
        "Use the authoring kit package:template command to create and validate the exact final ZIP.",
        "Keep the manifest at ZIP root and never reuse an older archive.",
        "Report the exact ZIP path and every verification result."
      ]
    }
  ],
  "localCommands": {
    "templateInstall": "cd {{TEMPLATE_DIRECTORY}} && npm install",
    "templateLint": "cd {{TEMPLATE_DIRECTORY}} && npm run lint",
    "templateBuild": "cd {{TEMPLATE_DIRECTORY}} && npm run build",
    "marketplaceContractValidation": "cd {{MARKETPLACE_AUTHORING_KIT_DIRECTORY}} && npm run validate -- \"{{TEMPLATE_DIRECTORY}}\" --json",
    "validatedPackage": "cd {{MARKETPLACE_AUTHORING_KIT_DIRECTORY}} && npm run package:template -- \"{{TEMPLATE_DIRECTORY}}\" --output \"{{PACKAGE_NAME}}.zip\"",
    "zipIntegrity": "unzip -t {{PACKAGE_NAME}}.zip",
    "zipInventory": "unzip -Z1 {{PACKAGE_NAME}}.zip"
  },
  "requiredDeliverables": [
    "implemented source changes, not only recommendations",
    "content-path audit summary",
    "selected-page usage map",
    "list and image cardinality table",
    "system-managed path list",
    "hardcoded fallback removal summary",
    "exact install/lint/build/contract-validation outcomes",
    "clean ZIP path, integrity result, and archive inventory result",
    "honest remaining issues"
  ],
  "completionGate": [
    "Every merchant-visible or behavioral value has one content source and an exact real target.",
    "Every selected route exports its exact page and consumed field markers.",
    "Every list renders only existing current items with dynamic indexed markers.",
    "Every image placement is independently addressable and empty-safe.",
    "No technical ID is a merchant question or preview index.",
    "No editable value can resurrect template demo business content from code.",
    "Probe-content and empty-state Marketplace contract phases pass.",
    "The final source-only ZIP is valid and clean."
  ]
}
```

---

## 18. Visual customization (`themeSchema`)

Manual visual customization is available for both **Standard** and **Premium**
templates. AI-assisted design generation remains a Premium capability.

Website Agents can manually change colors, typography, font scale, alignment,
spacing, layout, cards, buttons, images, header/footer styling, and
section-level design **per customer project** in the Agent portal Design panel.
Shop Owners review the same project overrides in their own studio before launch.
Premium projects also offer AI-assisted design controls. The platform stores
overrides on the project and merges them into
`siteData.template.structure.theme` in both live-preview portals and at final
build time. Your uploaded ZIP is never rewritten.

### 18.1 Who must implement this

| Template tier | Manual Design panel | AI design | Theme overrides applied            |
| ------------- | ------------------- | --------- | ---------------------------------- |
| `STANDARD`    | Available           | Locked    | Yes, merged into `structure.theme` |
| `PREMIUM`     | Available           | Available | Yes, merged into `structure.theme` |

`themeSchema` is **optional**. If you omit it, every project still gets a
safe default token set centered on `primaryColor`. Add `themeSchema` when you
want to declare supported tokens and clearer defaults for the Design panel.

### 18.2 Opt-in steps

1. (Optional) Add a `themeSchema` block to `marketplace-template.json`.
2. Read theme values from `siteData.template.structure.theme` in layout /
   shared chrome (for example `SiteChrome`) because both the Agent editor and
   the Shop Owner studio preview merge project overrides there.
3. Expose them as CSS variables so preview updates through the existing
   `postMessage` bridge without a rebuild.
4. Use those CSS variables (with fallbacks) for buttons, links, accents,
   backgrounds, text, hero height, and section padding.
5. When optional CTA buttons, cards, or sections are cleared in project
   content, keep them cleared. Hide the optional wrapper instead of restoring
   hardcoded fallback copy so Remove/Undo works in both visual editors.

The platform also injects a universal design layer into previews and
published exports. This makes the expanded tokens visible in older
templates, while template-owned CSS-variable wiring remains the best way to
target a bespoke component exactly.

### 18.3 Theme fields the platform may merge

| Agent override path                                                                                   | Theme field on `structure.theme` | Suggested CSS variable                                      |
| ----------------------------------------------------------------------------------------------------- | -------------------------------- | ----------------------------------------------------------- |
| `colors.primary`                                                                                      | `primaryColor`                   | `--brand-color`                                             |
| `colors.secondary`                                                                                    | `secondaryColor`                 | `--brand-secondary`                                         |
| `colors.accent`                                                                                       | `accentColor`                    | `--brand-accent`                                            |
| `colors.background`                                                                                   | `backgroundColor`                | `--page-background`                                         |
| `colors.text`                                                                                         | `textColor`                      | `--page-text`                                               |
| `typography.headingFont`                                                                              | `headingFont`                    | (apply to headings)                                         |
| `typography.bodyFont`                                                                                 | `bodyFont`                       | (apply to root `font-family`)                               |
| `typography.baseSize`                                                                                 | `baseSize`                       | (apply to root font size)                                   |
| `spacing.heroMinHeight`                                                                               | `heroMinHeight`                  | `--hero-min-height`                                         |
| `spacing.sectionPadding`                                                                              | `sectionPadding`                 | `--section-padding`                                         |
| `spacing.contentMaxWidth` / `containerPadding`                                                        | matching theme fields            | `--content-max-width` / `--container-padding`               |
| `spacing.sectionGap` / `elementGap` / `gridGap`                                                       | matching theme fields            | matching `--*-gap` variables                                |
| `typography.headingScale`, line heights, weights, letter spacing                                      | matching theme fields            | template-specific or universal fallback                     |
| `layout.textAlign`, `contentAlign`, `heroTextAlign`, `cardTextAlign`, `gridColumns`                   | matching theme fields            | template-specific or universal fallback                     |
| `components.cardWidth`, `cardMinHeight`, `cardPadding`, `cardRadius`, `cardBorderWidth`, `cardShadow` | matching theme fields            | template-specific or universal fallback                     |
| `components.buttonPadding`, `buttonRadius`, `buttonShadow`, `imageRadius`, `headerHeight`             | matching theme fields            | template-specific or universal fallback                     |
| `sections.<id>.*`                                                                                     | `sections.<id>.*`                | add `data-design-section="<id>"` for exact custom targeting |

### 18.4 Example `themeSchema` block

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
        "primary": "#088395",
        "secondary": "#0B192C",
        "accent": "#22c55e",
        "background": "#ffffff",
        "text": "#0B192C"
      },
      "typography": {
        "headingFont": "Inter",
        "bodyFont": "Inter",
        "baseSize": "16px"
      },
      "spacing": {
        "heroMinHeight": "80vh",
        "sectionPadding": "4rem"
      }
    }
  }
}
```

### 18.5 Example layout wiring

```tsx
const theme = siteData.template?.structure?.theme;
const themeStyle = {
  '--brand-color': theme?.primaryColor ?? '#088395',
  '--brand-secondary': theme?.secondaryColor ?? '#0B192C',
  '--brand-accent': theme?.accentColor ?? '#22c55e',
  '--page-background': theme?.backgroundColor ?? '#ffffff',
  '--page-text': theme?.textColor ?? '#0B192C',
  '--hero-min-height': theme?.heroMinHeight ?? '80vh',
  '--section-padding': theme?.sectionPadding ?? '4rem',
  fontFamily: theme?.bodyFont ? `"${theme.bodyFont}", sans-serif` : undefined,
} as React.CSSProperties;

return (
  <div
    className="min-h-screen bg-[var(--page-background,#ffffff)] text-[var(--page-text,#0B192C)]"
    style={themeStyle}
  >
    {/* Use var(--brand-color) for CTAs, accents, and highlights */}
  </div>
);
```

### 18.6 Rules

- Never hardcode merchant-specific brand colors in components when the value
  should be customizable. Prefer theme tokens with CSS fallbacks.
- Templates that only read `primaryColor` (or ignore theme entirely) keep
  working through the platform fallback layer.
- Templates that skip CSS-variable wiring receive the platform's
  universal fallback styling. Add theme variables and `data-design-*` markers
  when the template needs more exact component-level targeting.
- Do not edit template source files from manual or AI design changes; overrides are
  project JSON only.

---

## 19. Standard and Premium production rules

Standard and Premium are not two different package contracts. Both require the
same strict content editing, marker coverage, page filtering, static export,
base-path behavior, testing, and clean ZIP. Build one strong package; the
Marketplace listing tier controls access to AI-assisted design generation.

| Capability                        | Standard                               | Premium                                |
| --------------------------------- | -------------------------------------- | -------------------------------------- |
| Manifest v2 strict visual editing | Required                               | Required                               |
| Merchant content editor           | Required                               | Required                               |
| Live `postMessage` preview        | Required                               | Required                               |
| Selected-page filtering           | Required                               | Required                               |
| Static export and base path       | Required                               | Required                               |
| Base design/default theme         | From template data/CSS                 | From template data/CSS                 |
| Manual Agent Design panel         | Available                              | Available                              |
| AI-assisted design                | Locked                                 | Available                              |
| Project theme overrides           | Merged into `template.structure.theme` | Merged into `template.structure.theme` |
| `themeSchema`                     | Recommended                            | Strongly recommended                   |

For **Standard**, do not remove the theme defaults or make the site depend on
manual editor overrides. The committed theme must look complete by itself.

For **Premium**, keep the same complete base design and consume the same theme
values through CSS variables. Premium is not permission to hardcode
merchant content, skip visual markers, or rely on runtime Next.js features.
The package must still pass every empty-state and selected-page test before it
is assigned a tier.

Recommended development policy:

1. Implement the strict shared contract first.
2. Validate all content, collections, selected pages, and empty states.
3. Add theme tokens and real component-level CSS-variable consumption.
4. Test with defaults and changed manual overrides on both tiers.
5. Upload the same validated source package and choose its catalog tier through
   the Marketplace workflow.

---

## 20. Canonical copy-paste starter and master prompt

The maintained authoring kit contains two authoritative resources:

```text
example/marketplace-template-starter/
prompts/marketplace-template-master-prompt.md
```

The starter contains complete working files—not fragments—for:

- strict `marketplace-template.json` with pages, editor schema,
  `controlOnlyPaths`, and design-ready `themeSchema`;
- demo `site-data.json` with shared, page, object-list, primitive-list, image,
  link, and contact examples;
- static-export/base-path `next.config.ts`;
- a defensive live-preview provider with exact protocol strings;
- selected-page-aware header, CTAs, and footer;
- Home, About, Services, and Contact pages with exact page/field/list/item
  markers;
- responsive CSS consuming merged theme variables;
- install, build, validation, and source-only ZIP commands in the kit's
  `README.md`.

### 20.1 What to copy unchanged

Copy the entire starter directory. Keep the following unchanged for the first
successful validation:

- `next.config.ts`;
- `src/lib/siteDataContext.tsx`;
- `src/lib/utils.ts`;
- the root `SiteDataProvider` placement;
- all three `MARKETPLACE_PREVIEW_*` strings;
- manifest version `2`, strict contract version `1`, output directory, and
  base-path environment variable.

Do not copy only one page component: the contract spans the manifest, data,
provider, layout, navigation, pages, build config, and package lock.

### 20.2 What to customize together

You may completely redesign the starter, but change each content field as one
atomic unit across:

1. the default value in `src/data/site-data.json`;
2. its manifest editor-schema declaration;
3. the real component reading it from `useSiteData()`;
4. its exact visible `data-preview-field-path`;
5. its page/list/item markers when applicable.

The starter's `home`, `about`, and `services` keys remain examples. Rename or
replace them to match the real website. Do not force an unrelated design into
the starter's example content shape.

### 20.3 Non-changing marker safety rule

This is always invalid:

```tsx
<section data-preview-static>
  <h2 data-preview-field-path="about.heading">{about.heading}</h2>
</section>
```

The `h2` is ignored because its ancestor is static. Either remove
`data-preview-static` from the section or move the static marker onto a separate
fixed leaf that contains no editable descendants.

### 20.4 Required final commands

From the Marketplace authoring-kit directory, run:

```bash
npm run validate -- /absolute/path/to/copied-marketplace-template-starter --json
npm run package:template -- /absolute/path/to/copied-marketplace-template-starter \
  --output /absolute/path/to/marketplace-template.zip
```

Use the real copied template path after customization. Do not add skip flags
for final verification. The package command validates the exact final archive
from a fresh extraction. Upload only the ZIP that command publishes.
