import type { WidgetConfig } from "../../src/bootstrap/config/ConfigSchema.ts";
import type { FaqItem } from "./ssr.js";

type ParsedFaq = WidgetConfig["data"]["faqs"][number];

// Assert accepts only true. If either comparison below evaluates to false,
// TypeScript reports incompatible public and parsed FAQ types during type checking.
type Assert<T extends true> = T;

// The published declarations must stand alone without Zod or private source paths.
export type CheckFaqInput = Assert<FaqItem extends ParsedFaq ? true : false>;
export type CheckFaqOutput = Assert<ParsedFaq extends FaqItem ? true : false>;
