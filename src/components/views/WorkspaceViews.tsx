import { regionHealth, traces } from "../../data/mock";
import { stateClass } from "../../lib/state";
import { useConsoleStore } from "../../store/consoleStore";
import type { ConsoleView } from "../../types/observability";
import type { ReactNode } from "react";
import { MetricsPanel } from "../charts/MetricsPanel";
import { Surface, StatusPill } from "../common";
import { EventTimeline } from "../logs/EventTimeline";
import { LogsPanel } from "../logs/LogsPanel";
import { PolicyEditor } from "../security/PolicyEditor";
import { SecurityPanel } from "../security/SecurityPanel";
import { ResourceTable } from "../table/ResourceTable";
import { TerminalPanel } from "../terminal/TerminalPanel";

export function WorkspaceViews() {
  const activeView = useConsoleStore((state) => state.activeView);

  const views: Record<ConsoleView, ReactNode> = {
    overview: <OverviewView />,
    edge: <EdgeView />,
    security: <SecurityView />,
    deployments: <DeploymentsView />,
    traces: <TracesView />,
    console: <ConsoleViewPanel />,
    access: <AccessView />,
  };

  return views[activeView];
}

function WorkspaceGrid({ children }: { children: ReactNode }) {
  return <div className="grid grid-cols-12 gap-3">{children}</div>;
}

function OverviewView() {
  return (
    <WorkspaceGrid>
      <div className="col-span-12 xl:col-span-8">
        <MetricsPanel />
      </div>
      <div className="col-span-12 xl:col-span-4">
        <EventTimeline />
      </div>
      <div className="col-span-12">
        <ResourceTable />
      </div>
      <div className="col-span-12">
        <LogsPanel />
      </div>
    </WorkspaceGrid>
  );
}

function EdgeView() {
  return (
    <WorkspaceGrid>
      <div className="col-span-12">
        <Surface title="Regional Health">
          <div className="grid grid-cols-1 gap-px bg-zinc-800 md:grid-cols-2 xl:grid-cols-4">
            {regionHealth.map((region) => (
              <article key={region.id} className="bg-zinc-950 p-3 text-[12px]">
                <div className="mb-3 flex items-center justify-between">
                  <h3 className="m-0 text-[13px] font-medium text-zinc-100">{region.name}</h3>
                  <StatusPill state={region.status} />
                </div>
                <div className="grid grid-cols-2 gap-2 text-zinc-400">
                  <span>Traffic</span>
                  <strong className="text-right font-medium text-zinc-100">{region.trafficRps.toLocaleString()} rps</strong>
                  <span>Nodes</span>
                  <strong className="text-right font-medium text-zinc-100">
                    {region.healthyNodes}/{region.totalNodes}
                  </strong>
                  <span>P99</span>
                  <strong className="text-right font-medium text-zinc-100">{region.p99Ms}ms</strong>
                </div>
              </article>
            ))}
          </div>
        </Surface>
      </div>
      <div className="col-span-12">
        <ResourceTable />
      </div>
    </WorkspaceGrid>
  );
}

function SecurityView() {
  return (
    <WorkspaceGrid>
      <div className="col-span-12 xl:col-span-4">
        <SecurityPanel />
      </div>
      <div className="col-span-12 xl:col-span-8">
        <PolicyEditor />
      </div>
      <div className="col-span-12">
        <EventTimeline />
      </div>
    </WorkspaceGrid>
  );
}

function DeploymentsView() {
  const deployment = useConsoleStore((state) => state.deployment);

  return (
    <WorkspaceGrid>
      <div className="col-span-12 xl:col-span-5">
        <Surface title="Active Deployment">
          <div className="space-y-3 p-3 text-[12px]">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="m-0 text-[14px] font-medium text-zinc-100">{deployment.title}</h3>
                <p className="m-0 text-zinc-500">{deployment.deploymentId}</p>
              </div>
              <StatusPill state={deployment.state} />
            </div>
            <div className="border border-zinc-800 p-3">
              <div className="mb-2 flex justify-between text-zinc-400">
                <span>{deployment.currentStep}</span>
                <span>
                  {deployment.completedNodes}/{deployment.totalNodes}
                </span>
              </div>
              <progress
                className="h-1.5 w-full accent-blue-400"
                value={deployment.completedNodes}
                max={deployment.totalNodes}
              />
            </div>
            {["Upload artifacts", "Start rollout", "Verify synthetic probes", "Wait for edge propagation"].map((step, index) => (
              <div key={step} className="flex items-center justify-between border border-zinc-800 px-2 py-1.5">
                <span className="text-zinc-300">{step}</span>
                <span className={index < 2 ? "text-emerald-300" : index === 3 ? "text-blue-300" : "text-zinc-500"}>
                  {index < 2 ? "complete" : index === 3 ? "running" : "pending"}
                </span>
              </div>
            ))}
          </div>
        </Surface>
      </div>
      <div className="col-span-12 xl:col-span-7">
        <LogsPanel />
      </div>
    </WorkspaceGrid>
  );
}

function TracesView() {
  return (
    <WorkspaceGrid>
      <div className="col-span-12">
        <Surface title="Trace Correlation">
          <div className="overflow-auto">
            <table className="w-full min-w-[760px] text-[12px]">
              <thead className="bg-zinc-900 text-zinc-500">
                <tr>
                  <th className="border-b border-zinc-800 px-2 py-2 text-left">Trace</th>
                  <th className="border-b border-zinc-800 px-2 py-2 text-left">Service</th>
                  <th className="border-b border-zinc-800 px-2 py-2 text-left">Operation</th>
                  <th className="border-b border-zinc-800 px-2 py-2 text-left">Duration</th>
                  <th className="border-b border-zinc-800 px-2 py-2 text-left">Status</th>
                </tr>
              </thead>
              <tbody>
                {traces.map((trace) => (
                  <tr key={trace.id} className="border-b border-zinc-900 hover:bg-zinc-900">
                    <td className="px-2 py-2 font-mono text-sky-300">{trace.traceId}</td>
                    <td className="px-2 py-2 text-zinc-300">{trace.service}</td>
                    <td className="px-2 py-2 text-zinc-300">{trace.operation}</td>
                    <td className="px-2 py-2 text-zinc-300">{trace.durationMs}ms</td>
                    <td className="px-2 py-2">
                      <span className={`border px-1.5 py-0.5 ${stateClass[trace.status]}`}>{trace.status}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Surface>
      </div>
      <div className="col-span-12">
        <LogsPanel />
      </div>
    </WorkspaceGrid>
  );
}

function ConsoleViewPanel() {
  return (
    <WorkspaceGrid>
      <div className="col-span-12 xl:col-span-6">
        <TerminalPanel />
      </div>
      <div className="col-span-12 xl:col-span-6">
        <PolicyEditor />
      </div>
      <div className="col-span-12">
        <LogsPanel />
      </div>
    </WorkspaceGrid>
  );
}

function AccessView() {
  const session = useConsoleStore((state) => state.session);

  return (
    <WorkspaceGrid>
      <div className="col-span-12 xl:col-span-5">
        <Surface title="Current Session">
          <dl className="grid grid-cols-[130px_1fr] gap-2 p-3 text-[12px]">
            <dt className="text-zinc-500">User</dt>
            <dd className="m-0 text-zinc-100">{session.name}</dd>
            <dt className="text-zinc-500">Email</dt>
            <dd className="m-0 text-zinc-100">{session.user}</dd>
            <dt className="text-zinc-500">Role</dt>
            <dd className="m-0 text-zinc-100">{session.role}</dd>
            <dt className="text-zinc-500">Tenant</dt>
            <dd className="m-0 text-zinc-100">{session.tenant}</dd>
            <dt className="text-zinc-500">Device</dt>
            <dd className="m-0 text-zinc-100">{session.device}</dd>
            <dt className="text-zinc-500">Location</dt>
            <dd className="m-0 text-zinc-100">{session.location}</dd>
          </dl>
        </Surface>
      </div>
      <div className="col-span-12 xl:col-span-7">
        <Surface title="Permissions">
          <div className="grid grid-cols-1 gap-px bg-zinc-800 md:grid-cols-2">
            {session.permissions.map((permission) => (
              <div key={permission} className="bg-zinc-950 p-3 text-[12px]">
                <div className="text-zinc-100">{permission}</div>
                <div className="text-zinc-500">Granted by mock tenant policy</div>
              </div>
            ))}
          </div>
        </Surface>
      </div>
    </WorkspaceGrid>
  );
}
