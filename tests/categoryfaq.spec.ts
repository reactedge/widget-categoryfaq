import {expect, test, type Locator, type Page} from "@playwright/test";

const questions = [
    {question: "Which size should I choose?", answer: "Compare your measurements with the size guide."},
    {question: "Can I return an item?", answer: "Returns are accepted within 30 days."},
    {question: "How do I care for my clothing?", answer: "Follow the care label."},
];
const contract = {
    data: {title: "Frequently asked questions", description: "Sizing, returns and care", faqs: []},
    settings: {colour: "rgb(18, 52, 86)"},
};
const start = "/?reactedge_debug=eager";

async function supplyFaq(page: Page, entries: typeof questions) {
    await page.route("**/default.json", route => route.fulfill({json: contract}), {times: 1});
    await page.route("**/data.json", route => route.fulfill({json: entries}));
}

test.describe("FAQ with questions", () => {
    let widget: Locator;
    let items: Locator;

    test.beforeEach(async ({page}, info) => {
        if (info.project.name === "local") await supplyFaq(page, questions);
        await page.goto(start);
        widget = page.locator("categoryfaq-widget").first();
        await expect(widget).toBeVisible();
        items = widget.getByRole("listitem");
        await expect(items.first().locator("summary")).toBeVisible();
    });

    test("Render the FAQ title using the colour defined in the contract when a title is provided.", async () => {
        test.skip(test.info().project.name !== "local", "Requires a known title and colour");
        const section = widget.getByRole("region", {name: contract.data.title});
        const title = section.getByRole("heading", {name: contract.data.title, exact: true});
        await expect(title).toBeVisible();
        await expect(title).toHaveCSS("color", contract.settings.colour);
    });

    test("Display the FAQ introduction when provided in the contract.", async () => {
        test.skip(test.info().project.name !== "local", "Requires a known introduction");
        await expect(widget.getByText(contract.data.description, {exact: true})).toBeVisible();
    });

    test("Display the questions supplied by the host website in their original order.", async ({page}) => {
        test.skip(test.info().project.name !== "local", "Requires known host questions");
        const expected = questions.map(entry => entry.question);
        await expect(widget.locator("summary")).toHaveText(expected);

        await test.step("The same questions appear without a heading or introduction", async () => {
            // The one-use contract route has expired. The default contract omits both.
            await page.reload();
            await expect(widget.locator("summary")).toHaveText(expected);
            await expect(widget.getByRole("heading")).toHaveCount(0);
            await expect(widget.locator("[data-categoryfaq-description]")).toHaveCount(0);
        });
    });

    test("Allow visitors to select a question to reveal its corresponding answer.", async () => {
        for (const [index, item] of (await items.all()).entries()) {
            const answer = item.locator(".categoryfaq__answer");
            await expect(answer).toBeHidden();
            await item.locator("summary").click();
            await expect(answer).toBeVisible();
            const expected = test.info().project.name === "local" ? questions[index]!.answer : /\S/;
            await expect(answer).toHaveText(expected);
        }
    });

    test("Allow visitors to select an expanded question to hide its answer.", async () => {
        const first = items.first();
        const summary = first.locator("summary");
        const answer = first.locator(".categoryfaq__answer");
        await summary.click();
        await expect(answer).toBeVisible();
        await summary.click();
        await expect(answer).toBeHidden();
    });

    test("Allow visitors to expand multiple answers simultaneously.", async () => {
        test.skip(test.info().project.name !== "local" && await items.count() < 2, "Needs two questions");
        const first = items.nth(0);
        const second = items.nth(1);
        await first.locator("summary").click();
        await second.locator("summary").click();
        await expect(first.locator(".categoryfaq__answer")).toBeVisible();
        await expect(second.locator(".categoryfaq__answer")).toBeVisible();
        await first.locator("summary").click();
        await expect(second.locator(".categoryfaq__answer")).toBeVisible();
    });
});

test("Hide the entire FAQ section when no questions are supplied.", async ({page}, info) => {
    test.skip(info.project.name !== "local", "Requires an empty host question list");
    await supplyFaq(page, []);
    await page.goto(start);
    const widget = page.locator("categoryfaq-widget").first();
    await expect(widget.locator(".reactedge-categoryfaq")).toBeAttached();
    await expect(widget.locator("section")).toHaveCount(0);
    await expect(widget).toBeHidden();
});
