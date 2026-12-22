import {renderToString} from "react-dom/server";
import type {PreviewProps} from "../../../api/types/ssr.js";
import {WidgetComponent} from "./WidgetComponent.tsx";

export function renderHtml(contract: unknown, _runtime?: unknown, bootstrap?: PreviewProps["bootstrap"]): string {
    const props = bootstrap === undefined ? {contract} : {contract, bootstrap};
    return renderToString(<WidgetComponent {...props} />);
}
