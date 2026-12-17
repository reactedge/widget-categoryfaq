# @reactedge/categoryfaq

Install with `npm install @reactedge/categoryfaq`. See the [ReactEdge npm guide](https://github.com/reactedge/platform/blob/4a36246338d64bc500abbcd96765e9b6c5c5c552/docs/npm-guide.md) for React peers, styles, mounting, adapter compatibility and packaging.

## Render page-specific questions

```tsx
import { WidgetComponent, type FaqItem } from "@reactedge/categoryfaq/ssr";
import "@reactedge/categoryfaq/styles.css";

export function CategoryFaq({ contract, questions }: {
  contract: unknown;
  questions: FaqItem[];
}) {
  return <WidgetComponent contract={contract} bootstrap={questions} />;
}
```

Select the current page’s questions on the server. Pass the same array to the preview and the client `Widget`. An empty or missing array produces no FAQ list. The static disclosures differ from the interactive markup, so keep hydration disabled for the imperative mount.

For an existing adapter that imports `./widget.js` from a custom `index.js`, preserve that wrapper and its `hydrate: false` setting. Keep entity-specific `ssr/categoryfaq/output-<entityId>.json` files while that adapter uses them.
