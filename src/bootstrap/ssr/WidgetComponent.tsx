import {WIDGET_ID} from "../config/Config.ts";
import {WidgetView} from "../view/WidgetView.tsx";
import type {PreviewProps} from "../../../api/types/ssr.js";

export function WidgetComponent({
       contract, bootstrap
   }: PreviewProps) {
    return (
        <div className={`reactedge-${WIDGET_ID}`}>
            <WidgetView contract={contract} bootstrap={bootstrap} />
        </div>
    );
}
