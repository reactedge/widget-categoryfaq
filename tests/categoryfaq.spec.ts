import {expect, test} from "@playwright/test";

const questions = [
    {question: "Which size should I choose?", answer: "Compare your measurements with the size guide."},
    {question: "How do I care for my clothing?", answer: "Follow the care label."},
];
const start = "/?reactedge_debug=eager";

test("expands and collapses the first answer", async ({page}) => {
    await page.goto(start);
    const item = page.locator("categoryfaq-widget .categoryfaq__item").first();
    const answer = item.locator(".categoryfaq__answer");
    await expect(item.locator("summary")).toBeVisible();
    await expect(answer).toBeHidden();
    await item.locator("summary").click();
    await expect(answer).toBeVisible();
    await expect(answer).toHaveText(/\S/);
    await item.locator("summary").click();
    await expect(answer).toBeHidden();
});

test.describe("FAQ bootstrap and optional copy", () => {
    test.beforeEach(async ({page}, info) => {
        test.skip(info.project.name !== "local", "Requires local bootstrap data");
        await page.route("**/data.json", route => route.fulfill({json: questions}));
    });

    test("renders the questions without optional copy", async ({page}) => {
        await page.goto(start);
        const widget = page.locator("categoryfaq-widget");
        await expect(widget.locator("summary")).toHaveText(questions.map(item => item.question));
        await expect(widget.getByRole("heading")).toHaveCount(0);
        await expect(widget.locator("[data-categoryfaq-description]")).toHaveCount(0);
    });

    test("uses the supplied title and description", async ({page}) => {
        const data = {title: "Frequently asked questions", description: "Sizing and care", faqs: []};
        await page.route("**/default.json", route => route.fulfill({json: {data, settings: {colour: "#123456"}}}));
        await page.goto(start);
        const region = page.getByRole("region", {name: data.title});
        await expect(region.getByRole("heading")).toHaveText(data.title);
        await expect(region.locator("[data-categoryfaq-description]")).toHaveText(data.description);
        await expect(region.locator("summary")).toHaveCount(questions.length);
    });

    test("renders nothing for an empty bootstrap", async ({page}) => {
        await page.route("**/data.json", route => route.fulfill({json: []}));
        await page.goto(start);
        await expect(page.locator("categoryfaq-widget .reactedge-categoryfaq")).toBeAttached();
        await expect(page.locator("categoryfaq-widget .categoryfaq")).toHaveCount(0);
    });
});
