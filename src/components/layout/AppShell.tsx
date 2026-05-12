import {
  Activity,
  Bell,
  Boxes,
  ChevronRight,
  Command,
  Database,
  GitBranch,
  Lock,
  Moon,
  PanelLeftClose,
  PanelLeftOpen,
  Search,
  Shield,
  Sun,
  TerminalSquare,
} from "lucide-react";
import { useEffect, useState, type PropsWithChildren } from "react";
import { navItems } from "../../data/mock";
import { cn } from "../../lib/cn";
import { useConsoleStore } from "../../store/consoleStore";
import type { ConsoleView } from "../../types/observability";

const navIcon: Record<ConsoleView, typeof Activity> = {
  overview: Activity,
  edge: Boxes,
  security: Shield,
  deployments: GitBranch,
  traces: Database,
  console: TerminalSquare,
  access: Lock,
};

export function AppShell({ children }: PropsWithChildren) {
  const [collapsed, setCollapsed] = useState(false);
  const activeView = useConsoleStore((state) => state.activeView);
  const setActiveView = useConsoleStore((state) => state.setActiveView);
  const setCommandOpen = useConsoleStore((state) => state.setCommandOpen);
  const logout = useConsoleStore((state) => state.logout);
  const session = useConsoleStore((state) => state.session);
  const themeMode = useConsoleStore((state) => state.themeMode);
  const toggleTheme = useConsoleStore((state) => state.toggleTheme);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setCommandOpen(true);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [setCommandOpen]);

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100">
      <header className="sticky top-0 z-30 grid h-12 grid-cols-[auto_1fr_auto] items-center border-b border-zinc-800 bg-zinc-950">
        <div className="flex h-full items-center border-r border-zinc-800 px-3">
          <button
            type="button"
            aria-label="Toggle sidebar"
            className="mr-3 grid size-7 place-items-center border border-zinc-700 text-zinc-300 hover:bg-zinc-900"
            onClick={() => setCollapsed((value) => !value)}
          >
            {collapsed ? <PanelLeftOpen size={15} /> : <PanelLeftClose size={15} />}
          </button>
          <div className={cn("leading-tight", collapsed && "hidden")}>
            <div className="text-[13px] font-semibold">Ops Control Plane</div>
            <div className="text-[11px] text-zinc-500">prod / global edge</div>
          </div>
        </div>
        <button
          type="button"
          className="mx-3 flex h-8 max-w-[520px] items-center gap-2 border border-zinc-800 bg-zinc-900 px-2 text-left text-[12px] text-zinc-500 hover:border-zinc-700"
          onClick={() => setCommandOpen(true)}
        >
          <Search size={14} />
          Search resources, traces, actions
          <span className="ml-auto inline-flex items-center gap-1 border border-zinc-700 px-1.5 text-[11px] text-zinc-400">
            <Command size={11} /> K
          </span>
        </button>
        <div className="flex h-full items-center gap-3 border-l border-zinc-800 px-3 text-[12px]">
          <Bell size={15} className="text-red-300" />
          <button
            type="button"
            aria-label="Toggle color theme"
            title={`Switch to ${themeMode === "dark" ? "light" : "dark"} mode`}
            className="grid size-7 place-items-center border border-zinc-700 text-zinc-400 hover:bg-zinc-900 hover:text-zinc-100"
            onClick={toggleTheme}
          >
            {themeMode === "dark" ? <Sun size={14} /> : <Moon size={14} />}
          </button>
          <button type="button" className="text-zinc-400 hover:text-zinc-100" onClick={() => setActiveView("access")}>
            {session.role}
          </button>
          <span className="border border-zinc-700 px-2 py-1 text-zinc-300">{session.tenant}</span>
          <button type="button" className="border border-zinc-700 px-2 py-1 text-zinc-400 hover:bg-zinc-900" onClick={logout}>
            Sign out
          </button>
        </div>
      </header>

      <div className={cn("grid", collapsed ? "grid-cols-[72px_1fr]" : "grid-cols-[220px_1fr]")}>
        <aside className="sticky top-12 h-[calc(100vh-48px)] border-r border-zinc-800 bg-zinc-950">
          <nav className="space-y-1 p-2" aria-label="Primary">
            {navItems.map((item) => (
              <button
                key={item.id}
                type="button"
                title={item.label}
                aria-current={activeView === item.id ? "page" : undefined}
                onClick={() => setActiveView(item.id)}
                className={cn(
                  "flex h-8 w-full items-center gap-2 border border-transparent px-2 text-left text-[13px] text-zinc-400 hover:border-zinc-800 hover:bg-zinc-900",
                  activeView === item.id && "border-zinc-700 bg-zinc-900 text-zinc-100",
                  collapsed && "justify-center px-0",
                )}
              >
                {(() => {
                  const Icon = navIcon[item.id];
                  return <Icon size={15} />;
                })()}
                {!collapsed && (
                  <>
                    <span>{item.label}</span>
                    {item.badge && (
                      <span className="ml-auto border border-zinc-700 px-1 text-[10px] text-zinc-500">
                        {item.badge}
                      </span>
                    )}
                  </>
                )}
              </button>
            ))}
          </nav>
          {!collapsed && (
            <div className="border-t border-zinc-800 p-3 text-[12px]">
              <div className="mb-2 text-zinc-500">Recent Resources</div>
              {[
                { label: "waf-rule-12", view: "security" as const },
                { label: "edge-lax-03", view: "edge" as const },
                { label: "dep_20260512_0017", view: "deployments" as const },
              ].map((item) => (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => setActiveView(item.view)}
                  className="flex h-7 w-full items-center justify-between text-zinc-400 hover:text-zinc-100"
                >
                  {item.label}
                  <ChevronRight size={13} />
                </button>
              ))}
            </div>
          )}
        </aside>
        <main className="min-w-0">{children}</main>
      </div>
    </div>
  );
}
