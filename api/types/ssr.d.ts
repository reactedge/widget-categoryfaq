import type { ReactElement } from "react";

export interface FaqItem {
  question: string;
  answer: string;
}

export interface PreviewProps {
  contract: unknown;
  hostElement?: HTMLElement;
  bootstrap?: FaqItem[];
}

export declare function WidgetComponent(props: PreviewProps): ReactElement;
