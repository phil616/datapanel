import Editor from "@monaco-editor/react";
import { Save } from "lucide-react";
import { Surface } from "../common";

const policy = `ruleset: edge-waf-prod
version: 2026.05.12-rc.4
default_action: challenge
rollout:
  strategy: progressive
  max_unavailable: 3
  verify:
    p99_latency_ms: 250
    error_rate_pct: 0.5
rules:
  - id: block-suspicious-agent
    expression: http.user_agent contains "scanner"
    action: block
  - id: rate-limit-stream-ingest
    expression: http.request.uri.path eq "/v1/inference/stream"
    action: rate_limit
`;

export function PolicyEditor() {
  return (
    <Surface
      title="Policy Editor"
      className="min-h-[280px]"
      action={
        <button
          type="button"
          className="flex h-7 items-center gap-1 border border-zinc-700 px-2 text-[12px] text-zinc-300 hover:bg-zinc-900"
        >
          <Save size={13} /> Save
        </button>
      }
    >
      <Editor
        height="240px"
        defaultLanguage="yaml"
        value={policy}
        theme="vs-dark"
        options={{
          minimap: { enabled: false },
          fontSize: 12,
          lineNumbersMinChars: 3,
          scrollBeyondLastLine: false,
          wordWrap: "on",
          padding: { top: 8 },
        }}
      />
    </Surface>
  );
}
