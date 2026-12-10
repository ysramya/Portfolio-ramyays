/**
 * Small, non-interactive visual blocks for the Mainstreet case study.
 * Nothing here looks like a button: flows are plain numbered lists joined by a line.
 */

const PATHS = {
  table: <><rect x="3" y="4" width="18" height="16" rx="2" /><path d="M3 10h18M9 4v16" /></>,
  refresh: <path d="M20 12a8 8 0 1 1-2.3-5.7M20 4v5h-5" />,
  chart: <path d="M4 20V10M10 20V4M16 20v-8M22 20H2" />,
  layers: <path d="M12 3l9 5-9 5-9-5 9-5zM3 13l9 5 9-5" />,
} as const;

type IconName = keyof typeof PATHS;

function Ico({ n, size = 24 }: { n: IconName; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      {PATHS[n]}
    </svg>
  );
}

/** A top-to-bottom flowchart: numbered steps joined by a line that runs down the page. Works the same on mobile. */
export function VFlow({ label, steps }: { label: string; steps: { t: string; d: string }[] }) {
  return (
    <figure data-reveal aria-label={label}>
      <p className="meta mb-5">{label}</p>
      <ol className="relative max-w-[40rem]">
        <span aria-hidden="true" className="absolute bottom-3 left-[15px] top-3 w-px" style={{ background: "linear-gradient(#e8b870,rgba(232,184,112,.25))" }} />
        {steps.map((s, i) => (
          <li key={s.t} className="relative flex gap-5 pb-7 last:pb-0">
            <span className="relative z-[1] grid h-8 w-8 flex-none place-items-center rounded-full bg-[#0b1017] text-[13px] text-[#e8b870]" style={{ boxShadow: "inset 0 0 0 1.5px rgba(232,184,112,.7)" }}>{i + 1}</span>
            <div className="pt-0.5">
              <p className="text-[19px] leading-tight text-[var(--ink)]" style={{ fontFamily: "var(--font-prata), serif" }}>{s.t}</p>
              <p className="mt-1 text-[14px] leading-snug text-[var(--body)]">{s.d}</p>
            </div>
          </li>
        ))}
      </ol>
    </figure>
  );
}

const FLOW: { icon: IconName; label: string }[] = [
  { icon: "table", label: "PMs keep updating their Excel workbooks" },
  { icon: "layers", label: "Excel stays the source, connected to Power BI" },
  { icon: "chart", label: "PMs open the Power BI dashboard" },
  { icon: "refresh", label: "PMs select Refresh to update the visuals" },
];

/** How Excel and Power BI work together: four icon steps. */
export function Workflow() {
  return (
    <figure data-reveal aria-label="How a Portfolio Manager uses Excel and Power BI together">
      <p className="meta mb-4">How Excel and Power BI work together</p>
      <ol className="grid gap-x-6 gap-y-5 sm:grid-cols-2 lg:grid-cols-4">
        {FLOW.map((f, i) => (
          <li key={f.label} className="flex flex-col gap-3 border-t border-[var(--rule)] pt-4">
            <span className="flex items-center gap-3 text-[#e8b870]"><Ico n={f.icon} size={26} /><span className="text-[13px]">{i + 1}</span></span>
            <span className="text-[15px] leading-snug text-[var(--ink)]">{f.label}</span>
          </li>
        ))}
      </ol>
    </figure>
  );
}
