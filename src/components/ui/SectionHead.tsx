import type { ReactNode } from "react";

export function SectionHead({
  eyebrow,
  title,
  lead,
  children,
}: {
  eyebrow?: string;
  title: string;
  lead?: string;
  children?: ReactNode;
}) {
  return (
    <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
      <div>
        {eyebrow && (
          <p className="eyebrow mb-3 flex items-center gap-2 text-spark">
            <span className="h-px w-8 bg-spark" aria-hidden="true" />
            {eyebrow}
          </p>
        )}
        <h2 className="display text-[clamp(2rem,6vw,3.5rem)]">{title}</h2>
        {lead && <p className="prose-measure mt-4 text-fg-muted">{lead}</p>}
      </div>
      {children}
    </div>
  );
}
