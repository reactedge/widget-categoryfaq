import {parseBootstrap, parseConfig, type WidgetConfig as ParsedConfig} from "./ConfigSchema.ts";
import type {WidgetActivity} from "@reactedge/framework/activity";

export type WidgetConfig = Readonly<ParsedConfig>;

export const WIDGET_ID = 'categoryfaq';

export function readPreviewConfig(rawContract: unknown): WidgetConfig {
    return Object.freeze(parseConfig(rawContract));
}

export function resolveFaqs(contract: WidgetConfig, bootstrap: unknown): WidgetConfig | null {
    if (bootstrap === undefined) return contract;
    if (!Array.isArray(bootstrap) || bootstrap.length === 0) return null;

    const faqs = parseBootstrap(bootstrap);
    return Object.freeze({...contract, data: {...contract.data, faqs}});
}

export function readWidgetConfig(
    rawContract: unknown,
    bootstrap: unknown,
    activity?: WidgetActivity
): WidgetConfig | null {
    try {
        const config = resolveFaqs(readPreviewConfig(rawContract), bootstrap);
        if (config) activity?.log('bootstrap', 'Config resolved', config);
        return config;
    } catch (error) {
        activity?.log(
            'bootstrap',
            'Invalid widget contract',
            error instanceof Error ? error.message : error,
            'error'
        );
        throw error;
    }
}
