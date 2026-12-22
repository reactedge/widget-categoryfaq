import assert from "node:assert/strict";
import test from "node:test";
import {readPreviewConfig, readWidgetConfig} from "../src/bootstrap/config/Config.ts";
import {renderHtml} from "../src/bootstrap/ssr/render.tsx";

const contract = {
    data: {
        title: "Buying advice",
        description: "Sizing and care",
        faqs: [{question: "Which size?", answer: "Check the size guide."}],
    },
    settings: {colour: "#334455"},
};
const bootstrap = [{question: "How do I wash it?", answer: "Wash at 30°C & dry flat."}];

test("preview and browser use frozen contract FAQs when the host omits entries", () => {
    const preview = readPreviewConfig(contract);
    const browser = readWidgetConfig(contract, undefined);
    assert.ok(Object.isFrozen(preview) && Object.isFrozen(browser));
    assert.deepEqual(preview, contract);
    assert.deepEqual(browser, preview);
});

test("host entries replace only the questions and leave the contract unchanged", () => {
    const config = readWidgetConfig(contract, bootstrap);
    assert.ok(Object.isFrozen(config));
    assert.deepEqual(config, {...contract, data: {...contract.data, faqs: bootstrap}});
    assert.equal(contract.data.faqs[0]?.question, "Which size?");
    assert.equal(readWidgetConfig(contract, []), null);
    assert.equal(readWidgetConfig(contract, {}), null);
});

test("invalid contract FAQs cannot be masked by a valid host override", () => {
    const invalid = {...contract, data: {...contract.data, faqs: [{question: "", answer: "Invalid"}]}};
    assert.throws(() => readPreviewConfig(invalid));
    assert.throws(() => readWidgetConfig(invalid, bootstrap));
});

test("malformed host entries cannot silently fall back to the contract", () => {
    const invalid = [{question: "Missing answer", answer: ""}];
    assert.throws(() => readWidgetConfig(contract, invalid));
    assert.throws(() => renderHtml(contract, undefined, invalid));
});

test("SSR distinguishes omitted, supplied and explicitly empty host entries", () => {
    const preview = renderHtml(contract);
    assert.match(preview, /reactedge-categoryfaq/);
    assert.match(preview, /Which size\?/);
    assert.match(preview, /Check the size guide\./);
    const hosted = renderHtml(contract, undefined, bootstrap);
    assert.match(hosted, /Buying advice/);
    assert.match(hosted, /Sizing and care/);
    assert.match(hosted, /How do I wash it\?/);
    assert.match(hosted, /Wash at 30°C &amp; dry flat\./);
    assert.doesNotMatch(hosted, /Which size\?/);
    assert.doesNotMatch(renderHtml(contract, undefined, []), /<section|Buying advice|Which size\?/);
});
