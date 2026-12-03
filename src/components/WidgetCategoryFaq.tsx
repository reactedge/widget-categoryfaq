import type { WidgetConfig } from "../bootstrap/config/Config.ts";

type Props = {
    config: WidgetConfig;
};

export const WidgetCategoryFaq = ({ config }: Props) => {
    if (config.data.faqs.length === 0) return null;

    return (
        <section
            className="categoryfaq"
            aria-labelledby={config.data.title ? "categoryfaq-title" : undefined}
        >
            {config.data.title && (
                <h2
                    id="categoryfaq-title"
                    data-categoryfaq-title
                    style={{ color: config.settings.colour }}
                >
                    {config.data.title}
                </h2>
            )}
            {config.data.description && (
                <p className="categoryfaq__description" data-categoryfaq-description>
                    {config.data.description}
                </p>
            )}
            <ul className="categoryfaq__list">
                {config.data.faqs.map((faq, index) => (
                    <li className="categoryfaq__item" key={`${faq.question}-${index}`}>
                        <details>
                            <summary>{faq.question}</summary>
                            <p className="categoryfaq__answer">{faq.answer}</p>
                        </details>
                    </li>
                ))}
            </ul>
        </section>
    );
};
