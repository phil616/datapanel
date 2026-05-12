import { Activity, Lock, Mail, Moon, Sun } from "lucide-react";
import { useState } from "react";
import { mockUsers } from "../../data/mock";
import { useConsoleStore } from "../../store/consoleStore";

export function LoginScreen() {
  const login = useConsoleStore((state) => state.login);
  const authError = useConsoleStore((state) => state.authError);
  const themeMode = useConsoleStore((state) => state.themeMode);
  const toggleTheme = useConsoleStore((state) => state.toggleTheme);
  const [email, setEmail] = useState(mockUsers[0]?.email ?? "");
  const [password, setPassword] = useState(mockUsers[0]?.password ?? "");

  return (
    <main className="grid min-h-screen grid-cols-1 bg-zinc-950 text-zinc-100 lg:grid-cols-[420px_1fr]">
      <section className="border-r border-zinc-800 bg-zinc-950 p-6">
        <div className="mb-8 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Activity size={18} className="text-sky-300" />
            <div>
              <h1 className="m-0 text-[15px] font-semibold">Ops Control Plane</h1>
              <p className="m-0 text-[12px] text-zinc-500">Mock enterprise login boundary</p>
            </div>
          </div>
          <button
            type="button"
            aria-label="Toggle color theme"
            className="grid size-8 place-items-center border border-zinc-700 text-zinc-400 hover:bg-zinc-900 hover:text-zinc-100"
            onClick={toggleTheme}
          >
            {themeMode === "dark" ? <Sun size={15} /> : <Moon size={15} />}
          </button>
        </div>

        <form
          className="space-y-3"
          onSubmit={(event) => {
            event.preventDefault();
            login(email, password);
          }}
        >
          <label className="block text-[12px] text-zinc-400">
            Email
            <span className="mt-1 flex h-9 items-center gap-2 border border-zinc-700 bg-zinc-900 px-2">
              <Mail size={14} />
              <input
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                className="w-full bg-transparent text-zinc-100 outline-none"
                autoComplete="username"
              />
            </span>
          </label>
          <label className="block text-[12px] text-zinc-400">
            Password
            <span className="mt-1 flex h-9 items-center gap-2 border border-zinc-700 bg-zinc-900 px-2">
              <Lock size={14} />
              <input
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                className="w-full bg-transparent text-zinc-100 outline-none"
                type="password"
                autoComplete="current-password"
              />
            </span>
          </label>
          {authError && <p className="m-0 border border-red-500/40 bg-red-500/10 p-2 text-[12px] text-red-200">{authError}</p>}
          <button
            type="submit"
            className="h-9 w-full border border-sky-500/50 bg-sky-500/15 text-[13px] font-medium text-sky-100 hover:bg-sky-500/25"
          >
            Sign in
          </button>
        </form>

        <div className="mt-5 border border-zinc-800 p-3 text-[12px] text-zinc-400">
          <div className="mb-2 text-zinc-200">Mock accounts</div>
          {mockUsers.map((user) => (
            <button
              key={user.email}
              type="button"
              className="mb-1 block w-full text-left hover:text-zinc-100"
              onClick={() => {
                setEmail(user.email);
                setPassword(user.password);
              }}
            >
              {user.email} / {user.password}
            </button>
          ))}
        </div>
      </section>

      <section className="hidden content-center p-8 lg:grid">
        <div className="grid max-w-4xl grid-cols-3 gap-3 text-[12px]">
          {["Realtime metrics", "Streaming logs", "Trace correlation", "WAF controls", "Rollout safety", "Terminal ops"].map((item) => (
            <div key={item} className="border border-zinc-800 bg-zinc-900 p-4">
              <div className="mb-8 text-zinc-500">control</div>
              <div className="text-[14px] font-medium text-zinc-100">{item}</div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
