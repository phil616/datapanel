import type {
  DeploymentProgress,
  LogEntry,
  MetricPoint,
  MockUser,
  NavItem,
  RegionHealth,
  ResourceNode,
  SessionInfo,
  SummaryMetric,
  TimelineEvent,
  TraceSpan,
} from "../types/observability";

const now = Date.now();
type ResourceSeed = [string, ResourceNode["status"], string, string, number, number, number, number];
type TimelineSeed = [TimelineEvent["severity"], string, string, string];

export const mockUsers: MockUser[] = [
  {
    email: "operator@acme.example",
    password: "operator123",
    name: "Lin Operator",
    role: "Incident Commander",
    tenant: "acme-prod",
    permissions: ["metrics:read", "logs:read", "deploy:rollback", "waf:write"],
  },
  {
    email: "viewer@acme.example",
    password: "viewer123",
    name: "Read Only Viewer",
    role: "Read Only",
    tenant: "acme-prod",
    permissions: ["metrics:read", "logs:read"],
  },
];

export const navItems: NavItem[] = [
  { id: "overview", label: "Overview", description: "Global health, incidents, metrics" },
  { id: "edge", label: "Edge Nodes", badge: "8", description: "Resource inventory and regional health" },
  { id: "security", label: "Security", badge: "2", description: "WAF, sessions, permissions, audit actions" },
  { id: "deployments", label: "Deployments", badge: "3", description: "Rollouts, rollback readiness, progress" },
  { id: "traces", label: "Traces", description: "Correlation IDs and service spans" },
  { id: "console", label: "Console", description: "Terminal and policy editor" },
  { id: "access", label: "Access", description: "Active user, tenant, permissions" },
];

export const summaryMetrics: SummaryMetric[] = [
  { id: "cpu", label: "CPU", value: "82%", delta: "+4.1%", state: "warning", scope: "global" },
  { id: "mem", label: "MEM", value: "71%", delta: "+1.8%", state: "healthy", scope: "global" },
  { id: "p99", label: "P99", value: "382ms", delta: "+41ms", state: "degraded", scope: "edge" },
  { id: "err", label: "ERR", value: "0.12%", delta: "-0.03%", state: "healthy", scope: "api" },
  { id: "deploy", label: "Deploying", value: "3", delta: "17/42 nodes", state: "deploying", scope: "rollout" },
  { id: "alert", label: "Alerts", value: "2", delta: "1 critical", state: "failed", scope: "security" },
];

const resourceSeeds: ResourceSeed[] = [
  ["edge-sfo-01", "healthy", "us-west", "SFO", 41, 0.03, 52, 61],
  ["edge-sfo-02", "warning", "us-west", "SFO", 119, 0.21, 83, 77],
  ["edge-lax-03", "degraded", "us-west", "LAX", 281, 1.72, 91, 86],
  ["edge-iad-01", "healthy", "us-east", "IAD", 39, 0.02, 48, 58],
  ["edge-fra-02", "syncing", "eu-central", "FRA", 86, 0.08, 66, 69],
  ["edge-sin-04", "retrying", "ap-southeast", "SIN", 211, 0.91, 78, 81],
  ["agent-ops-07", "deploying", "global", "AI", 144, 0.16, 73, 64],
  ["waf-rule-12", "failed", "security", "WAF", 510, 4.82, 88, 90],
];

export const resources: ResourceNode[] = resourceSeeds.map(
  ([name, status, region, pop, latencyMs, errorRate, cpu, memory], index) => ({
    id: `res-${index + 1}`,
    name,
    status,
    region,
    pop,
    node: `node-${String(index + 1).padStart(2, "0")}`,
    version: index % 3 === 0 ? "2026.05.12-rc.4" : "2026.05.11",
    uptime: index % 4 === 0 ? "18d 04h" : "42d 13h",
    latencyMs,
    errorRate,
    cpu,
    memory,
    updatedAt: new Date(now - index * 47_000).toISOString(),
    traceId: `trc_${crypto.randomUUID().slice(0, 8)}`,
    requestId: `req_${crypto.randomUUID().slice(0, 8)}`,
  }),
);

const timelineSeeds: TimelineSeed[] = [
  ["critical", "waf-rule-12", "WAF propagation failed on 4 POPs", "evt_8f21a"],
  ["warning", "edge-lax-03", "P99 latency crossed 250ms threshold", "evt_2ac19"],
  ["info", "agent-ops-07", "Agent orchestration rollout reached 17/42 nodes", "evt_73b0d"],
  ["info", "edge-fra-02", "Configuration sync started after policy update", "evt_91e2c"],
  ["debug", "edge-sfo-01", "Synthetic probe completed from SFO", "evt_5af09"],
  ["error", "edge-sin-04", "Retry budget consumed for upstream payments-api", "evt_d34cb"],
];

export const timelineEvents: TimelineEvent[] = timelineSeeds.map(
  ([severity, resource, message, correlationId], index) => ({
    id: `event-${index + 1}`,
    timestamp: new Date(now - index * 14_000).toISOString(),
    severity,
    resource,
    message,
    correlationId,
  }),
);

export const logs: LogEntry[] = Array.from({ length: 80 }, (_, index) => {
  const level: LogEntry["level"] = index % 17 === 0 ? "error" : index % 11 === 0 ? "warning" : "info";
  return {
    id: `log-${index + 1}`,
    timestamp: new Date(now - index * 2_700).toISOString(),
    level,
    service: ["edge-router", "waf-engine", "agent-runtime", "deploy-controller"][index % 4] ?? "api",
    traceId: `trc_${(0x1234abcd + index * 991).toString(16)}`,
    message:
      level === "error"
        ? "upstream retry exhausted before circuit breaker reset"
        : "request processed with attached correlation metadata",
    payload: {
      region: ["us-west", "eu-central", "ap-southeast"][index % 3] ?? "global",
      latency_ms: 38 + ((index * 19) % 420),
      cache_hit: index % 3 !== 0,
      route: "/v1/inference/stream",
    },
  };
});

export const metricSeries: MetricPoint[] = Array.from({ length: 72 }, (_, index) => ({
  timestamp: new Date(now - (71 - index) * 60_000).toISOString(),
  latency: 90 + Math.round(Math.sin(index / 5) * 38 + (index % 9) * 7),
  throughput: 1400 + Math.round(Math.cos(index / 6) * 260 + index * 9),
  errors: Math.max(0, Number((0.08 + Math.sin(index / 7) * 0.05 + (index % 19 === 0 ? 0.42 : 0)).toFixed(2))),
  saturation: 56 + Math.round(Math.sin(index / 9) * 11 + (index % 13)),
}));

export const deployment: DeploymentProgress = {
  id: "deploy-current",
  title: "Edge WAF ruleset 2026.05.12-rc.4",
  state: "deploying",
  currentStep: "Waiting for edge propagation",
  completedNodes: 17,
  totalNodes: 42,
  deploymentId: "dep_20260512_0017",
};

export const session: SessionInfo = {
  id: "session-01",
  user: "operator@acme.example",
  name: "Lin Operator",
  role: "Incident Commander",
  tenant: "acme-prod",
  device: "Chrome on Linux",
  location: "Shanghai, CN",
  lastActivity: "active now",
  permissions: ["metrics:read", "logs:read", "deploy:rollback", "waf:write"],
};

export const regionHealth: RegionHealth[] = [
  { id: "us-west", name: "US West", trafficRps: 18240, healthyNodes: 17, totalNodes: 19, p99Ms: 281, status: "degraded" },
  { id: "us-east", name: "US East", trafficRps: 22410, healthyNodes: 22, totalNodes: 22, p99Ms: 93, status: "healthy" },
  { id: "eu-central", name: "EU Central", trafficRps: 11980, healthyNodes: 14, totalNodes: 15, p99Ms: 126, status: "syncing" },
  { id: "ap-southeast", name: "AP Southeast", trafficRps: 9320, healthyNodes: 10, totalNodes: 12, p99Ms: 211, status: "retrying" },
];

export const traces: TraceSpan[] = [
  { id: "span-1", traceId: "trc_1234abcd", service: "stream-gateway", operation: "POST /v1/inference/stream", durationMs: 382, status: "warning", startedAt: new Date(now - 42_000).toISOString() },
  { id: "span-2", traceId: "trc_1234abcd", service: "agent-runtime", operation: "tool.dispatch", durationMs: 174, status: "healthy", startedAt: new Date(now - 41_600).toISOString() },
  { id: "span-3", traceId: "trc_1234abcd", service: "waf-engine", operation: "ruleset.evaluate", durationMs: 29, status: "healthy", startedAt: new Date(now - 41_480).toISOString() },
  { id: "span-4", traceId: "trc_8f21a993", service: "deploy-controller", operation: "edge.propagate", durationMs: 1220, status: "failed", startedAt: new Date(now - 19_000).toISOString() },
];
