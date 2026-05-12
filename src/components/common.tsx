import type { PropsWithChildren, ReactNode } from "react";
import { cn } from "../lib/cn";
import { stateClass, stateLabel } from "../lib/state";
import type { RuntimeState } from "../types/observability";

export function Surface({
  children,
  className,
  title,
  action,
}: PropsWithChildren<{ className?: string; title?: string; action?: ReactNode }>) {
  return (
    <section className={cn("border border-zinc-800 bg-zinc-950", className)}>
      {(title || action) && (
        <header className="flex h-9 items-center justify-between border-b border-zinc-800 px-3">
          {title && <h2 className="text-[13px] font-medium text-zinc-100">{title}</h2>}
          {action}
        </header>
      )}
      {children}
    </section>
  );
}

export function StatusPill({ state }: { state: RuntimeState }) {
  return (
    <span
      className={cn(
        "inline-flex h-5 items-center border px-1.5 text-[11px] font-medium uppercase leading-none",
        stateClass[state],
      )}
    >
      {stateLabel[state]}
    </span>
  );
}

export function MetaText({ children }: PropsWithChildren) {
  return <span className="text-[12px] text-zinc-500">{children}</span>;
}
