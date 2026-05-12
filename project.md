# Enterprise Observability Dashboard Architecture Specification

Version: 1.0
Target: Codex / ClaudeCode / OpenCode / AI Coding Agent
Style Target: Cloudflare + Grafana + Datadog + Kubernetes Dashboard
Primary Goal: High-density operational console for infrastructure, edge, security, AI agent orchestration, observability, and realtime systems

---

# 1. Product Philosophy

This system is NOT a traditional SaaS admin panel.

This system is an operational console.

The product philosophy is:

* Information density over visual decoration
* Operational efficiency over onboarding simplicity
* Realtime state visibility over marketing aesthetics
* Fault localization over static reporting
* Engineer-first interaction model
* Minimal interaction latency
* Strong observability
* Explicit system state transparency

The UI should behave more like:

* terminal
* NOC screen
* cloud provider console
* Kubernetes management plane
* SIEM platform
* observability platform

Instead of:

* landing page
* CRM
* social platform
* marketing dashboard

---

# 2. Core Design Principles

---

## 2.1 Information Density

Every screen should maximize operational information throughput.

Avoid:

* giant cards
* excessive whitespace
* oversized typography
* decorative animations
* large marketing sections

Prefer:

* compact layouts
* inline metadata
* table-first architecture
* small typography (12px–14px)
* dense monitoring panels
* split layouts

Example:

BAD:

```txt
+----------------------+
| CPU Usage            |
|                      |
|         93%          |
|                      |
+----------------------+
```

GOOD:

```txt
CPU 93% | MEM 74% | P99 381ms | ERR 2.3%
```

---

## 2.2 State-Driven UI

Every component must expose explicit runtime state.

Each resource should support states such as:

```txt
healthy
degraded
warning
retrying
syncing
deploying
failed
pending
disabled
unknown
```

Never hide system uncertainty.

If a backend operation is still running:

BAD:

```txt
Loading...
```

GOOD:

```txt
Applying firewall rules...
Waiting for edge propagation...
17/42 nodes updated
```

---

## 2.3 Realtime First

The system should assume realtime operations.

Architecture must support:

* SSE
* WebSocket
* incremental updates
* streaming logs
* realtime charts
* live event timeline
* push-based status updates

Avoid polling-heavy designs where possible.

---

## 2.4 Drill-Down Navigation

Every summary metric must support deeper inspection.

Example:

```txt
Error Rate ↑
```

Must support:

```txt
Region
→ POP
→ Node
→ Request
→ Trace
→ Event Timeline
→ Raw Logs
```

The system must support operational debugging workflows.

---

## 2.5 Low Cognitive Friction

Operators should navigate quickly.

Requirements:

* keyboard shortcuts
* command palette
* fuzzy search
* inline filters
* persistent context
* low click count
* breadcrumb visibility

Target:

Users should diagnose common problems within 3 clicks.

---

# 3. Recommended Technology Stack

---

# 3.1 Frontend Stack

Recommended stack:

```txt
React
TypeScript
Vite
TailwindCSS
```

Reason:

* fastest ecosystem
* best observability tooling ecosystem
* strong realtime support
* mature enterprise libraries
* ideal for component systems

References:

* [Grafana Saga Design System](https://grafana.com/developers/saga/about/overview/?utm_source=chatgpt.com)
* [Cloudflare cf-ui](https://cloudflare.github.io/cf-ui/?utm_source=chatgpt.com)

([Grafana Labs][1])

---

# 3.2 Component/UI Layer

Recommended combination:

```txt
TailwindCSS
+
Ant Design
+
Custom Design System
```

Use Ant Design ONLY for:

* forms
* tables
* tree controls
* drawers
* modals
* pagination

Do NOT use full Ant Design visual styling.

Override with custom tokens.

---

# 3.3 State Management

Recommended:

```txt
Zustand
TanStack Query
```

Reason:

* lightweight
* cache-friendly
* realtime-friendly
* less boilerplate than Redux

---

# 3.4 Data Layer

Recommended:

```txt
REST + WebSocket/SSE hybrid
```

Rules:

REST:

* CRUD
* configuration
* snapshots

WebSocket/SSE:

* metrics
* logs
* alerts
* deployment state
* realtime updates

---

# 3.5 Charts

Recommended priority:

1. Apache ECharts
2. uPlot
3. Grafana Panels

Reason:

* high performance
* realtime capable
* large dataset support
* enterprise proven

Avoid:

* decorative chart libraries
* animation-heavy charts

---

# 3.6 Tables

Tables are the MOST IMPORTANT component.

Recommended:

```txt
TanStack Table
```

Alternative:

```txt
AG Grid
```

Required features:

* virtualization
* infinite scroll
* column pinning
* inline filtering
* multi-sort
* server-side pagination
* row expansion
* realtime row updates

---

# 3.7 Terminal Integration

Required for operational platforms.

Recommended:

```txt
xterm.js
```

Use cases:

* container shell
* deployment logs
* kubectl integration
* SSH console
* edge node console

---

# 3.8 Code Editor

Recommended:

```txt
Monaco Editor
```

Use cases:

* YAML editor
* firewall rules
* WAF expressions
* policy editor
* Terraform-like configs

---

# 4. Visual Language

---

# 4.1 Typography

Recommended:

```txt
Inter
IBM Plex Sans
SF Pro
```

Font sizes:

```txt
12px -> metadata
13px -> table
14px -> default
16px -> section title
```

Avoid oversized typography.

---

# 4.2 Color System

Use semantic colors ONLY.

Recommended states:

```txt
green   -> healthy
yellow  -> warning
orange  -> degraded
red     -> failed
blue    -> processing
gray    -> disabled
```

NEVER use color for decoration only.

Grafana specifically documents avoiding arbitrary color emphasis because colors represent operational states. ([Grafana Labs][2])

---

# 4.3 Shadows and Effects

Avoid:

* neumorphism
* glassmorphism
* blur-heavy UI
* large shadows
* floating cards

Prefer:

* flat surfaces
* subtle borders
* low contrast separators
* grid alignment

---

# 4.4 Border Radius

Recommended:

```txt
4px
6px
```

Avoid:

```txt
20px+
```

Large radius reduces operational density.

---

# 4.5 Motion

Animation rules:

ALLOWED:

* loading skeleton
* chart transition
* drawer transition
* hover feedback

FORBIDDEN:

* decorative motion
* animated dashboards
* delayed interactions
* marketing-style transitions

Target:

Everything should feel immediate.

---

# 5. Layout Architecture

---

# 5.1 Global Layout

Recommended structure:

```txt
------------------------------------------------
Top Navigation
------------------------------------------------
Sidebar | Main Workspace
        |
        | Breadcrumb
        |---------------------------------------
        | Status Summary Row
        |---------------------------------------
        | Main Metrics
        |---------------------------------------
        | Tables / Logs
        |---------------------------------------
        | Event Timeline
------------------------------------------------
```

---

# 5.2 Sidebar

Sidebar must support:

* collapse
* search
* nested navigation
* favorites
* recent resources

Recommended width:

```txt
220px
```

Collapsed:

```txt
72px
```

---

# 5.3 Main Workspace

Use:

```txt
CSS Grid
```

NOT excessive nested Flexbox.

Prefer:

```txt
12-column system
```

---

# 5.4 Responsive Philosophy

Desktop-first.

This is an operational platform.

Do NOT sacrifice desktop density for mobile-first layouts.

Mobile support should be secondary.

---

# 6. Critical Components

---

# 6.1 Status Summary Row

Example:

```txt
CPU 82%
MEM 71%
P99 382ms
Errors 0.12%
Deploying 3
Alerts 2
```

This must always remain visible.

---

# 6.2 Event Timeline

Required.

Example:

```txt
12:01:02 Firewall policy updated
12:01:05 WAF propagation started
12:01:12 Edge nodes synchronized
12:01:16 Configuration active
```

Supports:

* filtering
* severity
* correlation IDs
* resource linking

---

# 6.3 Metrics Panel

Requirements:

* zoom
* drag selection
* compare range
* live streaming
* annotations

Inspired by Grafana dashboards. ([Grafana Labs][3])

---

# 6.4 Logs Panel

Requirements:

* ANSI color
* search
* streaming
* virtualization
* JSON expansion
* copy support

Layout example:

```txt
timestamp | level | service | trace_id | message
```

---

# 6.5 Resource Table

Required metadata:

```txt
status
latency
region
node
version
uptime
error rate
updated_at
```

Operations:

```txt
filter
sort
pin
group
expand
bulk actions
```

---

# 6.6 Command Palette

Required shortcut:

```txt
Ctrl + K
```

Capabilities:

* navigate
* search resources
* execute actions
* jump to logs
* open traces
* deploy actions

Inspired by:

* GitHub
* Linear
* Cloudflare
* Vercel

---

# 7. Observability Architecture

---

# 7.1 Three Pillars

The platform should support:

```txt
Metrics
Logs
Traces
```

Recommended ecosystem:

```txt
Prometheus
Loki
Tempo
Grafana
```

---

# 7.2 Correlation IDs

Every operation must expose:

```txt
trace_id
request_id
event_id
deployment_id
```

Users must correlate metrics → logs → traces.

---

# 7.3 Auditability

All critical actions must generate events.

Example:

```txt
User modified firewall rule
User deleted node
Deployment rollback executed
```

---

# 8. Security Design

---

# 8.1 Explicit Permission Visibility

Users must always know:

* current role
* current tenant
* active permissions

Avoid hidden access logic.

---

# 8.2 Dangerous Action UX

Dangerous actions require:

* explicit confirmation
* resource visibility
* typed confirmation
* rollback visibility

Example:

```txt
Type DELETE to continue
```

---

# 8.3 Session Visibility

Show:

```txt
active sessions
device
location
last activity
```

---

# 9. Accessibility

Required:

* keyboard navigation
* screen reader labels
* focus states
* semantic HTML
* color contrast compliance

---

# 10. Backend API Philosophy

---

# 10.1 APIs Must Be Observable

Every API response should support:

```json
{
  "request_id": "...",
  "trace_id": "...",
  "duration_ms": 12
}
```

---

# 10.2 Long Operations

Long operations must expose progress.

BAD:

```txt
Deploying...
```

GOOD:

```txt
Uploading artifacts...
Starting rollout...
12/40 nodes updated...
```

---

# 11. Recommended Open Source References

---

# 11.1 Cloudflare

References:

* [Cloudflare Dashboard Redesign Blog](https://blog.cloudflare.com/a-new-look-on-your-cloudflare-dashboard/?utm_source=chatgpt.com)
* [Cloudflare cf-ui](https://cloudflare.github.io/cf-ui/?utm_source=chatgpt.com)
* [Cloudflare Teams Dashboard Design Story](https://blog.cloudflare.com/teams-dashboard-design-story/?utm_source=chatgpt.com)

([The Cloudflare Blog][4])

---

# 11.2 Grafana

References:

* [Grafana Saga Design System](https://grafana.com/developers/saga/about/overview/?utm_source=chatgpt.com)
* [Grafana Dashboard Documentation](https://grafana.com/docs/grafana/latest/visualizations/dashboards/?utm_source=chatgpt.com)
* [Grafana Design Principles](https://grafana.com/developers/saga/foundations/design-principles/?utm_source=chatgpt.com)

([Grafana Labs][1])

---

# 11.3 Kubernetes Ecosystem

Study:

* Lens
* Rancher
* Portainer

Focus areas:

* realtime state management
* YAML editing
* cluster navigation
* operational workflows

---

# 12. Recommended Final Stack

Recommended production stack:

```txt
Frontend
---------
React
TypeScript
Vite
TailwindCSS
Zustand
TanStack Query
TanStack Table
Apache ECharts
xterm.js
Monaco Editor

Backend
---------
Go / Rust / Node.js
PostgreSQL
Redis
NATS / Kafka
WebSocket/SSE

Observability
---------
Prometheus
Loki
Tempo
Grafana

Deployment
---------
Docker
Kubernetes
Cloudflare
```

---

# 13. Final Engineering Guidance

The most important principle:

DO NOT build pages.

Build operational workflows.

Users should:

* discover problems quickly
* locate failures quickly
* understand state quickly
* correlate events quickly
* execute actions quickly

The ideal UX is:

```txt
observe
→ inspect
→ correlate
→ diagnose
→ fix
→ verify
```

Everything in the interface should optimize this loop.

[1]: https://grafana.com/developers/saga/about/overview/?utm_source=chatgpt.com "Overview | Grafana Labs Design System"
[2]: https://grafana.com/developers/saga/components/text/?utm_source=chatgpt.com "Text | Grafana Labs Design System"
[3]: https://grafana.com/grafana/dashboards/?utm_source=chatgpt.com "Grafana dashboards | Grafana Labs"
[4]: https://blog.cloudflare.com/a-new-look-on-your-cloudflare-dashboard/?utm_source=chatgpt.com "A new look on your Cloudflare dashboard"
