# Iteration 001 — Core Health Check Service

| Field | Value |
|-------|-------|
| **Document ID** | SHC-PROJ-ITER-001 |
| **Version** | 0.1.0 |
| **Status** | In Progress |
| **Owner** | System Architect (SiiA.Tonic) |
| **Last Updated** | 2026-04-25 |
| **Approved By** | Pending |

---

## Goal

Deliver a working health-check service with full resource metrics and an HTML dashboard, containerized and ready to deploy on the US VM.

## Scope

| Item | Description | Status |
|------|-------------|--------|
| `/health` endpoint | Returns service status + uptime | ✅ Done |
| `/metrics` endpoint | Returns full resource JSON | ✅ Done |
| `/` HTML dashboard | Browser-viewable dashboard, auto-refresh 10s | ✅ Done |
| Docker build | Multi-stage Dockerfile, production-ready | ✅ Done |
| Blueprint docs | Requirements, architecture, design, operations | ✅ Done |

## Acceptance Criteria

- [ ] `GET /health` returns HTTP 200 with `{ status: "ok" }`
- [ ] `GET /metrics` returns CPU, memory, disk, network, uptime data
- [ ] `GET /` returns HTML with auto-refresh
- [ ] `docker build -t siia-health-check .` succeeds
- [ ] `docker run -p 3000:3000 siia-health-check` starts and passes HEALTHCHECK
- [ ] All responses under 500ms

## Out of Scope

- Prometheus format endpoint (ITER-002)
- Alert notifications (ITER-002)
- Historical ring buffer (ITER-003)
