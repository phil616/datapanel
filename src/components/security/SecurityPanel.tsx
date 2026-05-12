import { Modal } from "antd";
import { Lock, ShieldAlert } from "lucide-react";
import { useState } from "react";
import { useConsoleStore } from "../../store/consoleStore";
import { Surface } from "../common";

export function SecurityPanel() {
  const [open, setOpen] = useState(false);
  const [confirmation, setConfirmation] = useState("");
  const session = useConsoleStore((state) => state.session);
  const confirmed = confirmation === "ROLLBACK";

  return (
    <Surface title="Access & Dangerous Actions" className="min-h-[220px]">
      <div className="grid gap-3 p-3 text-[12px]">
        <div className="grid grid-cols-2 gap-2 text-zinc-400">
          <span>Role</span>
          <strong className="font-medium text-zinc-100">{session.role}</strong>
          <span>Tenant</span>
          <strong className="font-medium text-zinc-100">{session.tenant}</strong>
          <span>Session</span>
          <strong className="font-medium text-zinc-100">{session.device}</strong>
          <span>Location</span>
          <strong className="font-medium text-zinc-100">{session.location}</strong>
        </div>
        <div className="flex flex-wrap gap-1">
          {session.permissions.map((permission) => (
            <span key={permission} className="border border-zinc-700 px-1.5 py-0.5 text-zinc-400">
              {permission}
            </span>
          ))}
        </div>
        <button
          type="button"
          className="flex h-8 items-center justify-center gap-2 border border-red-500/40 bg-red-500/10 text-red-200 hover:bg-red-500/20"
          onClick={() => setOpen(true)}
        >
          <ShieldAlert size={14} />
          Rollback active WAF deployment
        </button>
      </div>
      <Modal
        open={open}
        title="Confirm rollback"
        okText="Rollback"
        okButtonProps={{ danger: true, disabled: !confirmed }}
        onOk={() => setOpen(false)}
        onCancel={() => setOpen(false)}
      >
        <div className="space-y-3 text-[13px] text-zinc-300">
          <p>
            This action targets deployment <strong>dep_20260512_0017</strong> and will generate an
            audit event with the current request and trace identifiers.
          </p>
          <label className="block">
            <span className="mb-1 flex items-center gap-1 text-zinc-400">
              <Lock size={13} /> Type ROLLBACK to continue
            </span>
            <input
              value={confirmation}
              onChange={(event) => setConfirmation(event.target.value)}
              className="h-8 w-full border border-zinc-700 bg-zinc-950 px-2 text-zinc-100 outline-none"
            />
          </label>
        </div>
      </Modal>
    </Surface>
  );
}
