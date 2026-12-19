import {expect, test, type Locator, type Page} from "@playwright/test";

const questions = [
    {question: "Which size should I choose?", answer: "Compare your measurements with the size guide."},
    {question: "How do I care for my clothing?", answer: "Follow the care label."},
];
const start = "/?reactedge_debug=eager";

async function openFaq(page: Page): Promise<Locator> {
    await page.goto(start);
    const widget = page.locator("categoryfaq-widget").first();
    await expect(widget).toBeVisible();
    return widget;
}

test.describe("FAQ with questions", () => {
    let widget: Locator;

    test.beforeEach(async ({page}, info) => {
        if (info.project.name === "local") {
            await page.route("**/data.json", route => route.fulfill({json: questions}));
        }
        widget = await openFaq(page);
    });

    test("Selecting an FAQ question reveals its answer and selecting it again hides the answer", async () => {
        const item = widget.locator(".categoryfaq__item").first();
        const answer = item.locator(".categoryfaq__answer");
        await expect(item.locator("summary")).toBeVisible();
        await expect(answer).toBeHidden();
        await item.locator("summary").click();
        await expect(answer).toBeVisible();
        await expect(answer).toHaveText(/\S/);
        await item.locator("summary").click();
        await expect(answer).toBeHidden();
    });

    test("FAQ questions display without an optional heading or description", async () => {
        test.skip(test.info().project.name !== "local", "Requires local bootstrap data");
        await expect(widget.locator("summary")).toHaveText(questions.map(item => item.question));
        await expect(widget.getByRole("heading")).toHaveCount(0);
        await expect(widget.locator("[data-categoryfaq-description]")).toHaveCount(0);
    });
});

test.describe("Custom FAQ fixtures", () => {
    test.beforeEach(async () => {
        test.skip(test.info().project.name !== "local", "Requires local bootstrap data");
    });

    test("The FAQ displays its configured heading and description above the questions", async ({page}) => {
        const data = {title: "Frequently asked questions", description: "Sizing and care", faqs: []};
        await page.route("**/default.json", route => route.fulfill({json: {data, settings: {colour: "#123456"}}}));
        await page.route("**/data.json", route => route.fulfill({json: questions}));
        const widget = await openFaq(page);
        const region = widget.getByRole("region", {name: data.title});
        await expect(region.getByRole("heading")).toHaveText(data.title);
        await expect(region.locator("[data-categoryfaq-description]")).toHaveText(data.description);
        await expect(region.locator("summary")).toHaveCount(questions.length);
    });

    test("An empty question list leaves the FAQ section hidden", async ({page}) => {
        await page.route("**/data.json", route => route.fulfill({json: []}));
        await page.goto(start);
        const widget = page.locator("categoryfaq-widget");
        await expect(widget.locator(".reactedge-categoryfaq")).toBeAttached();
        await expect(widget.locator(".categoryfaq")).toHaveCount(0);
    });
});
