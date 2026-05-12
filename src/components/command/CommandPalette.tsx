import { Modal } from "antd";
import { Activity, FileSearch, RotateCcw, Search, Shield, TerminalSquare } from "lucide-react";
import { useConsoleStore } from "../../store/consoleStore";
import type { ConsoleView } from "../../types/observability";

const actions = [
  { icon: Activity, title: "Open global edge health", meta: "metrics / p99 / saturation", view: "overview" },
  { icon: FileSearch, title: "Jump to trace trc_1234abcd", meta: "logs -> traces -> events", view: "traces" },
  { icon: Shield, title: "Inspect WAF propagation failure", meta: "security / waf-rule-12", view: "security" },
  { icon: TerminalSquare, title: "Open kubectl rollout console", meta: "terminal / edge-control", view: "console" },
  { icon: RotateCcw, title: "Prepare rollback for dep_20260512_0017", meta: "requires confirmation", view: "deployments" },
] satisfies Array<{ icon: typeof Activity; title: string; meta: string; view: ConsoleView }>;

export function CommandPalette() {
  const open = useConsoleStore((state) => state.commandOpen);
  const setOpen = useConsoleStore((state) => state.setCommandOpen);
  const setActiveView = useConsoleStore((state) => state.setActiveView);

  return (
    <Modal
      open={open}
      onCancel={() => setOpen(false)}
      footer={null}
      width={720}
      title={null}
      styles={{ body: { padding: 0 } }}
    >
      <div className="border-b border-zinc-800 p-3">
        <label className="flex h-9 items-center gap-2 border border-zinc-700 bg-zinc-950 px-2 text-zinc-500">
          <Search size={15} />
          <input
            autoFocus
            className="w-full bg-transparent text-[14px] text-zinc-100 outline-none"
            placeholder="Search commands, resources, traces"
          />
        </label>
      </div>
      <div className="max-h-[360px] overflow-auto p-2">
        {actions.map((action) => (
          <button
            key={action.title}
            type="button"
            className="grid h-11 w-full grid-cols-[28px_1fr] items-center gap-2 px-2 text-left hover:bg-zinc-900"
            onClick={() => {
              setActiveView(action.view);
              setOpen(false);
            }}
          >
            <action.icon size={15} className="text-zinc-400" />
            <span>
              <span className="block text-[13px] text-zinc-100">{action.title}</span>
              <span className="block text-[11px] text-zinc-500">{action.meta}</span>
            </span>
          </button>
        ))}
      </div>
    </Modal>
  );
}
