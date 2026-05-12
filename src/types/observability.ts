export type RuntimeState =
  | "healthy"
  | "degraded"
  | "warning"
  | "retrying"
  | "syncing"
  | "deploying"
  | "failed"
  | "pending"
  | "disabled"
  | "unknown";

export type ThemeMode = "dark" | "light";

export type Severity = "debug" | "info" | "warning" | "error" | "critical";

export interface ApiEnvelope<T> {
  data: T;
  requestId: string;
  traceId: string;
  durationMs: number;
}

export interface SummaryMetric {
  id: string;
  label: string;
  value: string;
  delta: string;
  state: RuntimeState;
  scope: string;
}

export interface ResourceNode {
  id: string;
  name: string;
  status: RuntimeState;
  region: string;
  pop: string;
  node: string;
  version: string;
  uptime: string;
  latencyMs: number;
  errorRate: number;
  cpu: number;
  memory: number;
  updatedAt: string;
  traceId: string;
  requestId: string;
}

export interface TimelineEvent {
  id: string;
  timestamp: string;
  severity: Severity;
  resource: string;
  message: string;
  correlationId: string;
}

export interface LogEntry {
  id: string;
  timestamp: string;
  level: Severity;
  service: string;
  traceId: string;
  message: string;
  payload: Record<string, string | number | boolean>;
}

export interface MetricPoint {
  timestamp: string;
  latency: number;
  throughput: number;
  errors: number;
  saturation: number;
}

export interface DeploymentProgress {
  id: string;
  title: string;
  state: RuntimeState;
  currentStep: string;
  completedNodes: number;
  totalNodes: number;
  deploymentId: string;
}

export interface SessionInfo {
  id: string;
  user: string;
  name: string;
  role: string;
  tenant: string;
  device: string;
  location: string;
  lastActivity: string;
  permissions: string[];
}

export type ConsoleView =
  | "overview"
  | "edge"
  | "security"
  | "deployments"
  | "traces"
  | "console"
  | "access";

export interface NavItem {
  id: ConsoleView;
  label: string;
  badge?: string;
  description: string;
}

export interface MockUser {
  email: string;
  password: string;
  name: string;
  role: string;
  tenant: string;
  permissions: string[];
}

export interface TraceSpan {
  id: string;
  traceId: string;
  service: string;
  operation: string;
  durationMs: number;
  status: RuntimeState;
  startedAt: string;
}

export interface RegionHealth {
  id: string;
  name: string;
  trafficRps: number;
  healthyNodes: number;
  totalNodes: number;
  p99Ms: number;
  status: RuntimeState;
}
