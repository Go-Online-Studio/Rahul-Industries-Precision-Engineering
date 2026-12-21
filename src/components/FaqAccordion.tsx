import { Plus } from 'lucide-react';
import type { FaqItem } from '@/src/data/company';

interface FaqAccordionProps {
  items: FaqItem[];
  idPrefix?: string;
}

export default function FaqAccordion({ items, idPrefix = 'faq' }: FaqAccordionProps) {
  return (
    <div className="divide-y divide-border-hairline border-y border-border-hairline">
      {items.map((item, idx) => (
        <details
          key={`${idPrefix}-${idx}`}
          className="group py-1 [&_summary::-webkit-details-marker]:hidden"
        >
          <summary className="flex min-h-[56px] cursor-pointer list-none items-center justify-between gap-4 py-4 text-left font-display text-base font-semibold text-navy-900 transition-colors hover:text-steel-600 focus-visible:rounded">
            <span>{item.question}</span>
            <span
              className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded text-ink-muted transition-transform duration-200 group-open:rotate-45 group-open:text-navy-900"
              aria-hidden="true"
            >
              <Plus className="h-5 w-5" />
            </span>
          </summary>
          <div className="pb-5 pr-8 text-sm leading-relaxed text-ink-secondary sm:text-[15px]">
            {item.answer}
          </div>
        </details>
      ))}
    </div>
  );
}
