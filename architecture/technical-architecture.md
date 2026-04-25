# Technical Architecture

| Field | Value |
|-------|-------|
| **Document ID** | SHC-ARCH-001 |
| **Version** | 0.1.0 |
| **Status** | Draft |
| **Owner** | System Architect (SiiA.Tonic) |
| **Last Updated** | 2026-04-25 |
| **Approved By** | Pending |

---

## C4 — Context Diagram

```mermaid
graph TB
    Tony["👤 Tony NG<br/>(Browser / Uptime Monitor)"]
    SHC["🏗️ siia-health-check<br/>NestJS Service on US VM<br/>Port 3000"]
    OS["🖥️ Host OS<br/>(Linux — US VM)"]

    Tony -->|"HTTP GET /health<br/>HTTP GET /metrics<br/>HTTP GET /"| SHC
    SHC -->|"reads system metrics via<br/>systeminformation"| OS
```

## C4 — Container Diagram

```mermaid
graph TB
    subgraph USvm["US VM (Deployment Target)"]
        subgraph Docker["Docker Container — siia-health-check"]
            NestJS["NestJS App<br/>TypeScript<br/>Port 3000"]
            SI["systeminformation<br/>npm package"]
            NestJS --> SI
        end
        HostOS["Host Linux OS<br/>/proc, /sys, /dev/disk"]
        SI -->|"reads"| HostOS
    end

    Browser["Tony's Browser"] -->|"HTTP :3000"| NestJS
    Monitor["Uptime Monitor"] -->|"HTTP GET /health"| NestJS
```

## Design Decisions

| Decision | Choice | Rationale |
|----------|--------|-----------|
| Framework | NestJS | Consistent with GateForge stack (TypeScript/NestJS) |
| Metrics source | systeminformation | Cross-platform, well-maintained, no native deps |
| State | Stateless | Metrics are real-time; no persistence needed |
| Deployment | Single Docker container | Simple, self-contained, matches US VM strategy |
| Auth | None | Internal VM only; not internet-exposed |

## Module Structure

```
src/
├── app.module.ts          # Root module — imports HealthModule + MetricsModule
├── main.ts                # Bootstrap — listens on PORT (default 3000)
├── health/
│   ├── health.module.ts   # Module declaration
│   ├── health.controller.ts  # GET /health
│   └── health.service.ts  # Returns status + uptime
└── metrics/
    ├── metrics.module.ts  # Module declaration
    ├── metrics.controller.ts  # GET /metrics + GET / (HTML)
    └── metrics.service.ts # Collects CPU, mem, disk, network via si
```

## Network

- **Port**: 3000 (configurable via `PORT` env var)
- **Protocol**: HTTP (internal VM only)
- **No TLS**: Service is behind the Tailscale VPN; encryption handled at network layer
