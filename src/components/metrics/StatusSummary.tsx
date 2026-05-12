import { Activity } from "lucide-react";
import { stateClass } from "../../lib/state";
import { useConsoleStore } from "../../store/consoleStore";
import { cn } from "../../lib/cn";

export function StatusSummary() {
  const metrics = useConsoleStore((state) => state.metrics);
  const deployment = useConsoleStore((state) => state.deployment);

  return (
    <section className="sticky top-12 z-20 border-b border-zinc-800 bg-zinc-950">
      <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6">
        {metrics.map((metric) => (
          <button
            key={metric.id}
            type="button"
            className="flex h-12 items-center justify-between border-r border-zinc-800 px-3 text-left hover:bg-zinc-900"
          >
            <span>
              <span className="mr-2 text-[12px] font-medium text-zinc-300">{metric.label}</span>
              <span className="text-[14px] font-semibold text-zinc-50">{metric.value}</span>
            </span>
            <span className={cn("border px-1.5 py-0.5 text-[11px]", stateClass[metric.state])}>
              {metric.delta}
            </span>
          </button>
        ))}
      </div>
      <div className="flex h-8 items-center gap-3 border-t border-zinc-800 px-3 text-[12px] text-zinc-400">
        <Activity size={14} className="text-blue-300" />
        <span className="text-zinc-200">{deployment.title}</span>
        <span>{deployment.currentStep}</span>
        <span className="text-zinc-500">
          {deployment.completedNodes}/{deployment.totalNodes} nodes updated
        </span>
        <progress
          className="h-1 w-40 accent-blue-400"
          value={deployment.completedNodes}
          max={deployment.totalNodes}
          aria-label="Deployment progress"
        />
      </div>
    </section>
  );
}
