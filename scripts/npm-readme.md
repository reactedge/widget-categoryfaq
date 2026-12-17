# @reactedge/categoryfaq

Install with `npm install @reactedge/categoryfaq`. The host supplies React and React DOM.

```tsx
import { WidgetComponent } from "@reactedge/categoryfaq/ssr";
```

Pass the contract and the page's questions as bootstrap. Keep hydration disabled where the preview differs from the client. See the exported declarations for the exact props.
Use the package component for initial HTML and retain the existing client handoff.
Load `@reactedge/categoryfaq/styles.css` through the host stylesheet pipeline.

## Existing adapter installations

Use with an existing ReactEdge Next.js adapter installation. Next.js supplies
React and React DOM. The adapter loads the named Widget export. WidgetComponent
remains available for server rendering.

This example targets the Café French Club store layout. Preserve its existing
`index.js` entry, which imports `./widget.js` and passes `hydrate: false` because
the static preview differs from the interactive markup. Do not overwrite that entry.

Install the tarball with `pnpm add ./reactedge-categoryfaq-<version>.tgz`.
Before starting Next.js or building the app, run this from the frontend
in a Node ESM preparation script with STORE_NAME set to your store name.

```js
import { copyFile, access } from "node:fs/promises";
import { createRequire } from "node:module";
const resolve = createRequire(import.meta.url).resolve;
const store = process.env.STORE_NAME;
if (!store || !/^[a-zA-Z0-9_-]+$/.test(store)) throw new Error("Set STORE_NAME");
const dir = `../reactedge/${store}/release/source/categoryfaq`;
await access(dir + "/index.js");
await copyFile(resolve("@reactedge/categoryfaq"), dir + "/widget.js");
await copyFile(resolve("@reactedge/categoryfaq/styles.css"), dir + "/widget-categoryfaq.css");
```

Use the matching store manifest, contract and SSR output. Keep the existing
adapter CSS publishing step and Categoryfaq component. Installation runs no scripts.

## Building from the platform checkout

From `widgets/categoryfaq`, run `npm run test:package` to build in `dist/npm`
and check the exports and npm file list. Run `npm pack ./dist/npm`
to create the tarball. The source project remains private.

## Page-specific content

The adapter selects `ssr/categoryfaq/output-<entityId>.json` for each page.
Keep these files in the store. The client receives the FAQ array as bootstrap.

## Server rendering

Import `WidgetComponent` from `@reactedge/categoryfaq/ssr` for initial HTML. See `ssr.d.ts` for props. This entry does not mount a React root or load external services. Pass the page questions as bootstrap alongside the contract.

## Typed imports

Use the named `Widget` export from `@reactedge/categoryfaq` for mounting and `WidgetComponent` from `@reactedge/categoryfaq/ssr` for the preview. Both entries include TypeScript declarations. Build from the platform checkout with the shared npm package preset.
