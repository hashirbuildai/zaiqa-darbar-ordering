import { BUSINESS } from '../data/seed';

export function DemoBadge() {
  return (
    <div
      className="fixed top-0 left-0 right-0 z-50 flex h-7 items-center justify-center border-b border-[#E69B2E]/25 bg-[#191612]/95 px-3 text-[11px] font-medium tracking-wide text-[#F0C276] backdrop-blur-md"
      role="region"
      aria-label="Demo plan information"
    >
      <span className="truncate">{BUSINESS.demoBadge}</span>
    </div>
  );
}
