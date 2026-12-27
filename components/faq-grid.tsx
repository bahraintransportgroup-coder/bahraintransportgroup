import { Children, isValidElement, type ReactElement, type ReactNode } from 'react';
import { faqPageSchema, type FAQ } from '@/lib/seo';

type AnyElement = ReactElement<{ children?: ReactNode }>;

function textOf(node: ReactNode): string {
    return Children.toArray(node)
        .map((child) => (isValidElement(child) ? textOf((child as AnyElement).props.children) : String(child)))
        .join('');
}

/** Reads each card's heading as the question and its paragraphs as the answer. */
function readFaqs(children: ReactNode): FAQ[] {
    return Children.toArray(children).flatMap((card) => {
        if (!isValidElement(card)) return [];
        let question = '';
        const answers: string[] = [];
        const visit = (node: ReactNode) => {
            for (const child of Children.toArray(node)) {
                if (!isValidElement(child)) continue;
                const el = child as AnyElement;
                if (typeof el.type === 'string' && /^h[2-6]$/.test(el.type)) question = textOf(el.props.children).trim();
                else if (el.type === 'p') answers.push(textOf(el.props.children).trim());
                else visit(el.props.children);
            }
        };
        visit((card as AnyElement).props.children);
        return question && answers.length ? [{ question, answer: answers.join(' ') }] : [];
    });
}

/** Lays out FAQ cards and publishes the same questions as FAQ schema, so the two never drift apart. */
export function FaqGrid({ children, className = 'grid md:grid-cols-2 gap-8' }: { children: ReactNode; className?: string }) {
    const faqs = readFaqs(children);
    return (
        <>
            {faqs.length > 0 && (
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', ...faqPageSchema(faqs) }) }}
                />
            )}
            <div className={className}>{children}</div>
        </>
    );
}
