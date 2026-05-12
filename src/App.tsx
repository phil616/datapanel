import { useEffect } from "react";
import { LoginScreen } from "./components/auth/LoginScreen";
import { CommandPalette } from "./components/command/CommandPalette";
import { AppShell } from "./components/layout/AppShell";
import { StatusSummary } from "./components/metrics/StatusSummary";
import { WorkspaceViews } from "./components/views/WorkspaceViews";
import { navItems } from "./data/mock";
import { useConsoleStore } from "./store/consoleStore";

export function App() {
  const tick = useConsoleStore((state) => state.tick);
  const authenticated = useConsoleStore((state) => state.authenticated);
  const activeView = useConsoleStore((state) => state.activeView);
  const currentView = navItems.find((item) => item.id === activeView);

  // Mock realtime stream boundary. Replace this interval with SSE/WebSocket ingestion later.
  useEffect(() => {
    const timer = window.setInterval(tick, 3_000);
    return () => window.clearInterval(timer);
  }, [tick]);

  if (!authenticated) {
    return <LoginScreen />;
  }

  return (
    <AppShell>
      <StatusSummary />
      <div className="space-y-3 p-3">
        <div className="flex items-center gap-2 text-[12px] text-zinc-500">
          <span>Control Plane</span>
          <span>/</span>
          <span>{currentView?.label ?? "Workspace"}</span>
          <span>/</span>
          <span className="text-zinc-300">{currentView?.description ?? "Operational workflow"}</span>
        </div>
        <WorkspaceViews />
      </div>
      <CommandPalette />
    </AppShell>
  );
}
