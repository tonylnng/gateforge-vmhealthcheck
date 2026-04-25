# siia-health-check

> GateForge Health Check — Application VM uptime and resource utilization monitor

| Field | Value |
|-------|-------|
| **Document ID** | SHC-README-001 |
| **Version** | 0.1.0 |
| **Status** | Draft |
| **Owner** | System Architect (SiiA.Tonic) |
| **Last Updated** | 2026-04-25 |
| **Approved By** | Pending |

---

## What Is This?

`siia-health-check` is a lightweight NestJS service deployed on the GateForge application VM. It provides real-time visibility into VM uptime and server resource utilization via a REST API and a browser-accessible HTML dashboard.

## Tech Stack

| Component | Technology |
|-----------|-----------|
| Runtime | Node.js 20 |
| Framework | NestJS 10 |
| Language | TypeScript 5 (strict mode) |
| Metrics | systeminformation v5 |
| Container | Docker (multi-stage, node:20-alpine) |

## API Endpoints

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/` | GET | HTML dashboard — auto-refreshes every 10s |
| `/health` | GET | Simple up/down JSON status (for uptime monitors) |
| `/metrics` | GET | Full resource utilization JSON report |

## Quick Start

```bash
# Docker (recommended)
docker build -t siia-health-check .
docker run -d --name siia-health-check --restart unless-stopped -p 3000:3000 siia-health-check

# Local dev
npm install
npm run start:dev
```

## Health Check Response

```json
{
  "status": "ok",
  "timestamp": "2026-04-25T05:41:00.000Z",
  "uptime_seconds": 86400,
  "service": "siia-health-check",
  "version": "0.1.0"
}
```

## Metrics Response (summary)

```json
{
  "hostname": "gateforge-us-vm",
  "cpu": { "load_percent": 12.5, "cores": 4 },
  "memory": { "total_mb": 8192, "used_mb": 3200, "used_percent": 39.1 },
  "disk": [{ "mount": "/", "used_percent": 45.2, "size_gb": 100 }],
  "network": [{ "interface": "eth0", "rx_sec": 1024, "tx_sec": 512 }]
}
```
