import { create } from "zustand";
import {
  deployment,
  logs,
  metricSeries,
  mockUsers,
  resources,
  session,
  summaryMetrics,
  timelineEvents,
} from "../data/mock";
import type {
  ConsoleView,
  DeploymentProgress,
  LogEntry,
  MetricPoint,
  MockUser,
  ResourceNode,
  SessionInfo,
  SummaryMetric,
  ThemeMode,
  TimelineEvent,
} from "../types/observability";

interface ConsoleState {
  themeMode: ThemeMode;
  authenticated: boolean;
  authError: string;
  session: SessionInfo;
  activeView: ConsoleView;
  commandOpen: boolean;
  selectedResourceId: string;
  liveMode: boolean;
  query: string;
  metrics: SummaryMetric[];
  resources: ResourceNode[];
  events: TimelineEvent[];
  logs: LogEntry[];
  series: MetricPoint[];
  deployment: DeploymentProgress;
  setThemeMode: (mode: ThemeMode) => void;
  toggleTheme: () => void;
  login: (email: string, password: string) => boolean;
  logout: () => void;
  setActiveView: (view: ConsoleView) => void;
  setCommandOpen: (open: boolean) => void;
  setSelectedResourceId: (resourceId: string) => void;
  setLiveMode: (enabled: boolean) => void;
  setQuery: (query: string) => void;
  tick: () => void;
}

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));

const readInitialTheme = (): ThemeMode => {
  if (typeof window === "undefined") {
    return "dark";
  }

  const saved = window.localStorage.getItem("ops-console-theme");
  if (saved === "light" || saved === "dark") {
    return saved;
  }

  return window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";
};

const createSession = (user: MockUser): SessionInfo => ({
  id: `session-${crypto.randomUUID().slice(0, 8)}`,
  user: user.email,
  name: user.name,
  role: user.role,
  tenant: user.tenant,
  device: "Chrome on Linux",
  location: "Shanghai, CN",
  lastActivity: "active now",
  permissions: user.permissions,
});

export const useConsoleStore = create<ConsoleState>((set) => ({
  themeMode: readInitialTheme(),
  authenticated: false,
  authError: "",
  session,
  activeView: "overview",
  commandOpen: false,
  selectedResourceId: resources[0]?.id ?? "",
  liveMode: true,
  query: "",
  metrics: summaryMetrics,
  resources,
  events: timelineEvents,
  logs,
  series: metricSeries,
  deployment,
  setThemeMode: (mode) => {
    window.localStorage.setItem("ops-console-theme", mode);
    set({ themeMode: mode });
  },
  toggleTheme: () =>
    set((state) => {
      const themeMode: ThemeMode = state.themeMode === "dark" ? "light" : "dark";
      window.localStorage.setItem("ops-console-theme", themeMode);
      return { themeMode };
    }),
  login: (email, password) => {
    const user = mockUsers.find(
      (candidate) => candidate.email === email.trim() && candidate.password === password,
    );

    if (!user) {
      set({ authError: "Invalid mock credentials. Try operator@acme.example / operator123." });
      return false;
    }

    set({
      authenticated: true,
      authError: "",
      session: createSession(user),
      activeView: "overview",
    });
    return true;
  },
  logout: () =>
    set({
      authenticated: false,
      authError: "",
      session,
      activeView: "overview",
      commandOpen: false,
    }),
  setActiveView: (view) => set({ activeView: view }),
  setCommandOpen: (open) => set({ commandOpen: open }),
  setSelectedResourceId: (resourceId) => set({ selectedResourceId: resourceId }),
  setLiveMode: (enabled) => set({ liveMode: enabled }),
  setQuery: (query) => set({ query }),
  tick: () =>
    set((state) => {
      if (!state.liveMode) {
        return state;
      }

      const timestamp = new Date().toISOString();
      const resources = state.resources.map((resource, index) => {
        const pressure = Math.sin(Date.now() / 8_000 + index);
        return {
          ...resource,
          latencyMs: clamp(Math.round(resource.latencyMs + pressure * 11), 20, 650),
          cpu: clamp(Math.round(resource.cpu + pressure * 3), 8, 98),
          memory: clamp(Math.round(resource.memory + pressure * 2), 12, 96),
          updatedAt: timestamp,
        };
      });

      const latest = state.series.at(-1);
      const nextPoint: MetricPoint = {
        timestamp,
        latency: clamp((latest?.latency ?? 120) + Math.round(Math.sin(Date.now() / 4_000) * 16), 40, 520),
        throughput: clamp((latest?.throughput ?? 1500) + Math.round(Math.cos(Date.now() / 5_000) * 80), 500, 3000),
        errors: Number(clamp((latest?.errors ?? 0.1) + Math.sin(Date.now() / 7_000) * 0.03, 0, 2.5).toFixed(2)),
        saturation: clamp((latest?.saturation ?? 60) + Math.round(Math.sin(Date.now() / 6_000) * 4), 20, 95),
      };

      const nextLog: LogEntry = {
        id: `log-live-${Date.now()}`,
        timestamp,
        level: nextPoint.errors > 0.6 ? "warning" : "info",
        service: "stream-gateway",
        traceId: `trc_${Date.now().toString(16)}`,
        message:
          nextPoint.errors > 0.6
            ? "stream retry observed during realtime ingest"
            : "stream heartbeat accepted with bounded latency",
        payload: { latency_ms: nextPoint.latency, live: true, region: "global" },
      };

      return {
        resources,
        series: [...state.series.slice(-71), nextPoint],
        logs: [nextLog, ...state.logs].slice(0, 120),
      };
    }),
}));
