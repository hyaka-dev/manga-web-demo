import type { ReactNode } from "react";

export function Badge({
  children,
  accent = false,
}: {
  children: ReactNode;
  accent?: boolean;
}) {
  return (
    <span
      className={`inline-flex shrink-0 items-center gap-1 rounded border px-2 py-1 text-xs font-medium ${accent ? "border-[#6a4b29] bg-[#322519] text-amber" : "border-[#474039] bg-[#282420] text-paper"}`}
    >
      {children}
    </span>
  );
}
