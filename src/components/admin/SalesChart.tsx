import { useMemo, useState } from 'react';
import type { Order } from '../../types';
import { dayKey, formatRs } from '../../utils/format';

interface SalesChartProps {
  orders: Order[];
}

export function SalesChart({ orders }: SalesChartProps) {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  const days = useMemo(() => {
    const result: { key: string; label: string; revenue: number; count: number }[] = [];
    for (let i = 6; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      const key = dayKey(d);
      const label =
        i === 0
          ? 'Today'
          : d.toLocaleDateString('en-PK', { weekday: 'short' });
      result.push({ key, label, revenue: 0, count: 0 });
    }

    const byKey = new Map(result.map((r) => [r.key, r]));
    for (const ord of orders) {
      if (ord.status === 'Rejected') continue;
      const d = new Date(ord.createdAt);
      const entry = byKey.get(dayKey(d));
      if (entry) {
        entry.revenue += ord.total;
        entry.count += 1;
      }
    }
    return result;
  }, [orders]);

  const maxRev = Math.max(...days.map((d) => d.revenue), 2000);
  const totalWeek = days.reduce((s, d) => s + d.revenue, 0);

  return (
    <div className="rounded-xl border border-white/8 bg-[#161619] p-5 sm:p-6">
      <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h3 className="text-sm font-semibold text-[#F5F3EF]">7-Day Sales Revenue</h3>
          <p className="text-xs text-[#A3A09A]">
            Excludes rejected orders · Hover or tap bars for totals
          </p>
        </div>
        <p className="font-mono-tabular text-sm font-semibold text-[#E69B2E]">
          {formatRs(totalWeek)}
        </p>
      </div>

      <div className="mt-6 grid grid-cols-7 items-end gap-2 sm:gap-3" style={{ height: 180 }}>
        {days.map((day, idx) => {
          const pct = day.revenue > 0 ? Math.max(8, Math.round((day.revenue / maxRev) * 100)) : 2;
          const isHovered = hoveredIdx === idx;
          const hasRevenue = day.revenue > 0;
          return (
            <button
              key={day.key}
              type="button"
              onMouseEnter={() => setHoveredIdx(idx)}
              onMouseLeave={() => setHoveredIdx(null)}
              onFocus={() => setHoveredIdx(idx)}
              onBlur={() => setHoveredIdx(null)}
              className="group relative flex h-full flex-col items-center justify-end focus:outline-none"
              aria-label={`${day.label}: ${formatRs(day.revenue)}, ${day.count} orders`}
            >
              {isHovered && (
                <div className="pointer-events-none absolute -top-9 z-10 whitespace-nowrap rounded-md border border-white/15 bg-[#222227] px-2 py-1 text-[11px] font-medium text-[#F5F3EF] shadow-lg">
                  <span className="font-mono-tabular text-[#E69B2E]">
                    {formatRs(day.revenue)}
                  </span>
                  <span className="mx-1 text-white/30">·</span>
                  <span>{day.count}</span>
                </div>
              )}

              <div className="flex w-full flex-1 items-end justify-center">
                <div
                  className={`w-full max-w-[44px] rounded-t-md transition-all duration-200 ${
                    hasRevenue
                      ? isHovered
                        ? 'bg-[#F0AC43]'
                        : 'bg-[#E69B2E]/85'
                      : 'bg-white/8'
                  }`}
                  style={{ height: `${pct}%` }}
                />
              </div>

              <span
                className={`mt-2.5 text-[11px] font-medium ${
                  isHovered || day.label === 'Today' ? 'text-[#F5F3EF]' : 'text-[#A3A09A]'
                }`}
              >
                {day.label}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
