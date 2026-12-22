import assert from "node:assert/strict";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { checkNpmPackage } from "../../../packages/widget-build/shared-resources/widget-preset/testNpmPackage.mjs";
import { Widget, WidgetComponent } from "../dist/npm/index.js";
import { WidgetComponent as Preview } from "../dist/npm/ssr.js";

const id = checkNpmPackage({ css: true });
assert.equal(typeof Widget, "function");
assert.equal(typeof WidgetComponent, "function");

const props = {contract:{data:{faqs:[]},settings:{colour:"#444"}},bootstrap:[{question:"When?",answer:"A & B"}]};
const html = renderToStaticMarkup(createElement(Preview, props));
assert.match(html, /A &amp; B/);
assert.ok(html.includes(`reactedge-${id}`));

const contract = {
  ...props.contract,
  data: {title: "Advice", faqs: [{question: "Which size?", answer: "Check the size guide."}]},
};
for (const Component of [WidgetComponent, Preview]) {
  const render = options => renderToStaticMarkup(createElement(Component, {contract, ...options}));
  assert.match(render(), /Which size\?/);
  const hosted = render({bootstrap: props.bootstrap});
  assert.match(hosted, /A &amp; B/);
  assert.doesNotMatch(hosted, /Which size\?/);
  assert.doesNotMatch(render({bootstrap: []}), /<section|Advice|Which size\?/);
}
