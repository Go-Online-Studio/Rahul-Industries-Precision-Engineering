'use client';

import { useState } from 'react';
import { MACHINE_PARK, type MachineRow } from '@/src/data/company';

const CATEGORIES: Array<'All' | MachineRow['category']> = [
  'All',
  'Machining',
  'EDM',
  'Moulding',
  'Finishing',
];

export default function MachineParkTable() {
  const [selected, setSelected] = useState<'All' | MachineRow['category']>('All');

  const filtered =
    selected === 'All'
      ? MACHINE_PARK
      : MACHINE_PARK.filter((row) => row.category === selected);

  return (
    <div>
      <div
        role="group"
        aria-label="Filter equipment by category"
        className="mb-5 flex flex-wrap items-center gap-1.5 rounded-lg border border-border-hairline bg-surface-slate p-1 sm:inline-flex"
      >
        {CATEGORIES.map((category) => (
          <button
            key={category}
            type="button"
            onClick={() => setSelected(category)}
            aria-pressed={selected === category}
            className={`min-h-[36px] cursor-pointer rounded-md px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
              selected === category
                ? 'bg-navy-900 text-white'
                : 'text-ink-secondary hover:text-navy-900'
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="overflow-x-auto rounded-lg border border-border-hairline bg-white">
        <table className="w-full min-w-[640px] border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-border-hairline bg-surface-slate text-xs font-semibold tracking-wider text-ink-secondary">
              <th className="px-5 py-3.5">Equipment</th>
              <th className="px-5 py-3.5">Category</th>
              <th className="px-5 py-3.5">Quantity</th>
              <th className="px-5 py-3.5">Primary Work</th>
              <th className="px-5 py-3.5">Profile Note</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border-hairline">
            {filtered.map((row) => (
              <tr key={row.equipment} className="hover:bg-surface-slate/50">
                <td className="px-5 py-3.5 font-semibold text-navy-900">{row.equipment}</td>
                <td className="px-5 py-3.5 text-ink-muted">{row.category}</td>
                <td className="px-5 py-3.5 font-semibold text-navy-900 tabular-nums">
                  {row.quantity}
                </td>
                <td className="px-5 py-3.5 text-ink-secondary">{row.primaryWork}</td>
                <td className="px-5 py-3.5 text-xs text-ink-muted">{row.scheduleNote}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
