import type { RuntimeState, Severity } from "../types/observability";

export const stateLabel: Record<RuntimeState, string> = {
  healthy: "Healthy",
  degraded: "Degraded",
  warning: "Warning",
  retrying: "Retrying",
  syncing: "Syncing",
  deploying: "Deploying",
  failed: "Failed",
  pending: "Pending",
  disabled: "Disabled",
  unknown: "Unknown",
};

export const stateClass: Record<RuntimeState, string> = {
  healthy: "border-emerald-500/40 bg-emerald-500/10 text-emerald-300",
  degraded: "border-orange-500/40 bg-orange-500/10 text-orange-300",
  warning: "border-yellow-500/40 bg-yellow-500/10 text-yellow-300",
  retrying: "border-sky-500/40 bg-sky-500/10 text-sky-300",
  syncing: "border-blue-500/40 bg-blue-500/10 text-blue-300",
  deploying: "border-blue-500/40 bg-blue-500/10 text-blue-300",
  failed: "border-red-500/40 bg-red-500/10 text-red-300",
  pending: "border-zinc-500/40 bg-zinc-500/10 text-zinc-300",
  disabled: "border-zinc-600 bg-zinc-800 text-zinc-500",
  unknown: "border-zinc-500/40 bg-zinc-500/10 text-zinc-300",
};

export const severityClass: Record<Severity, string> = {
  debug: "text-zinc-400",
  info: "text-sky-300",
  warning: "text-yellow-300",
  error: "text-red-300",
  critical: "text-red-200",
};
