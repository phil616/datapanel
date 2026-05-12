import { Terminal } from "@xterm/xterm";
import { useEffect, useRef } from "react";
import { useConsoleStore } from "../../store/consoleStore";
import { Surface } from "../common";

export function TerminalPanel() {
  const containerRef = useRef<HTMLDivElement>(null);
  const themeMode = useConsoleStore((state) => state.themeMode);

  useEffect(() => {
    if (!containerRef.current) {
      return;
    }

    const terminal = new Terminal({
      cols: 80,
      rows: 9,
      cursorBlink: true,
      fontSize: 12,
      fontFamily: "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace",
      theme: {
        background: themeMode === "dark" ? "#09090b" : "#ffffff",
        foreground: themeMode === "dark" ? "#d4d4d8" : "#18181b",
        cursor: "#0284c7",
      },
    });

    terminal.open(containerRef.current);
    terminal.writeln("$ kubectl get rollout waf-ruleset -n edge-control");
    terminal.writeln("NAME          READY   UPDATED   AVAILABLE   STATE");
    terminal.writeln("waf-ruleset   17/42   17        17          propagating");
    terminal.writeln("");
    terminal.write("$ ");

    return () => terminal.dispose();
  }, [themeMode]);

  return (
    <Surface title="Operator Terminal" className="min-h-[190px]">
      <div ref={containerRef} className="h-[154px]" aria-label="Operator terminal" />
    </Surface>
  );
}
