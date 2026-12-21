'use client';

import { useState } from 'react';
import { LayoutGrid, Table2 } from 'lucide-react';
import type { ServiceMachine } from '@/src/data/services';
import SafePicture from './SafePicture';

interface MachinerySectionProps {
  serviceTitle: string;
  machines: ServiceMachine[];
}

export default function MachinerySection({ serviceTitle, machines }: MachinerySectionProps) {
  const [view, setView] = useState<'cards' | 'table'>('cards');

  return (
    <div>
      <div className="mb-8 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <div className="flex items-center gap-3 text-xs font-semibold tracking-wider text-steel-600">
            <span className="h-[2px] w-5 bg-cta-red" aria-hidden="true" />
            <span>Our machinery for this service</span>
          </div>
          <h2 className="mt-3 font-display text-2xl font-bold tracking-tight text-navy-900 sm:text-3xl">
            Equipment supporting {serviceTitle}
          </h2>
        </div>

        {/* Interactive segmented toggle (functional buttons) */}
        <div
          role="group"
          aria-label="Machinery display view"
          className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-border-hairline bg-surface-slate p-1"
        >
          <button
            type="button"
            onClick={() => setView('cards')}
            aria-pressed={view === 'cards'}
            className={`inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
              view === 'cards'
                ? 'bg-white text-navy-900 shadow-xs'
                : 'text-ink-secondary hover:text-navy-900'
            }`}
          >
            <LayoutGrid className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Card View</span>
          </button>
          <button
            type="button"
            onClick={() => setView('table')}
            aria-pressed={view === 'table'}
            className={`inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
              view === 'table'
                ? 'bg-white text-navy-900 shadow-xs'
                : 'text-ink-secondary hover:text-navy-900'
            }`}
          >
            <Table2 className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Spec Table</span>
          </button>
        </div>
      </div>

      {view === 'cards' ? (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {machines.map((machine) => (
            <article
              key={machine.name}
              className="group flex flex-col overflow-hidden rounded-lg border border-border-hairline bg-white transition-shadow duration-200 hover:shadow-md"
            >
              <div className="aspect-[4/3] w-full overflow-hidden border-b border-border-hairline bg-white">
                <SafePicture
                  smSrc={machine.image.sm}
                  lgSrc={machine.image.lg}
                  alt={machine.image.alt}
                  width={machine.image.width || 600}
                  height={machine.image.height || 450}
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className={`h-full w-full transition-transform duration-500 ease-out group-hover:scale-[1.04] ${
                    machine.image.fit === 'contain' ? 'object-contain p-3 bg-white' : 'object-cover'
                  }`}
                  fallbackLabel={machine.name}
                />
              </div>
              <div className="flex flex-1 flex-col p-5">
                <p className="text-xs font-semibold text-steel-600 tabular-nums">
                  {machine.quantity}
                </p>
                <h3 className="mt-1.5 font-display text-lg font-bold text-navy-900">
                  {machine.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                  {machine.primaryWork}
                </p>
                <p className="mt-auto pt-3 text-xs leading-relaxed text-ink-muted">
                  {machine.note}
                </p>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="overflow-x-auto rounded-lg border border-border-hairline bg-white">
          <table className="w-full min-w-[600px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-border-hairline bg-surface-slate text-xs font-semibold tracking-wider text-ink-secondary">
                <th className="px-5 py-3.5">Equipment</th>
                <th className="px-5 py-3.5">Capacity / Qty</th>
                <th className="px-5 py-3.5">Primary Work</th>
                <th className="px-5 py-3.5">Profile Note</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border-hairline">
              {machines.map((machine) => (
                <tr key={machine.name} className="hover:bg-surface-slate/60">
                  <td className="px-5 py-4 font-semibold text-navy-900">{machine.name}</td>
                  <td className="px-5 py-4 font-medium text-steel-700 tabular-nums whitespace-nowrap">
                    {machine.quantity}
                  </td>
                  <td className="px-5 py-4 text-ink-secondary">{machine.primaryWork}</td>
                  <td className="px-5 py-4 text-xs text-ink-muted">{machine.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <p className="mt-4 text-xs text-ink-muted">
        *Machine counts reflect the current Rahul Industries company-profile presentation.
        Specific machine availability for your drawing should be confirmed at the time of enquiry.
      </p>
    </div>
  );
}
