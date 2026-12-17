import type { FaqItem } from "./ssr.js";
export type { FaqItem } from "./ssr.js";
export { WidgetComponent } from "./ssr.js";

export interface WidgetOptions {
  container: HTMLElement;
  contract: unknown;
  bootstrap?: FaqItem[];
  hydrate?: boolean;
}

export declare function Widget(options: WidgetOptions): void;
