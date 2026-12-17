import type { ReactElement } from "react";

export interface PreviewProps {
  contract: unknown;
  hostElement?: HTMLElement;
  bootstrap?: { question: string; answer: string }[];
}

export declare function WidgetComponent(props: PreviewProps): ReactElement;
