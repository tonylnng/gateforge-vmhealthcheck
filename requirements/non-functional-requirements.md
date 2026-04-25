# Non-Functional Requirements

| Field | Value |
|-------|-------|
| **Document ID** | SHC-REQ-NFR-001 |
| **Version** | 0.1.0 |
| **Status** | Draft |
| **Owner** | System Architect (SiiA.Tonic) |
| **Last Updated** | 2026-04-25 |
| **Approved By** | Pending |

---

## Requirements

| ID | Category | Description | Target | Measurement |
|----|----------|-------------|--------|-------------|
| NFR-PERF-001 | Performance | All API endpoints respond within 500ms under normal load | p95 < 500ms | Timed via `curl -w "%{time_total}"` |
| NFR-REL-001 | Reliability | Service maintains 99.9% uptime | ≥ 99.9% monthly | Docker `--restart unless-stopped` + HEALTHCHECK |
| NFR-SEC-001 | Security | No sensitive system data (env vars, secrets, process list) is exposed via API | Zero sensitive fields in responses | Manual review of `/metrics` output |
| NFR-MAIN-001 | Maintainability | Single-command Docker deployment | `docker run` sufficient to start | Verified in deployment runbook |
| NFR-SCALE-001 | Scalability | Handles 10 concurrent requests without error | 0 failures at 10 concurrent | Load tested with `ab -c 10 -n 100` |
| NFR-SIZE-001 | Efficiency | Docker image size under 200MB | < 200MB | `docker image inspect` |
| NFR-LOG-001 | Observability | Service logs startup, errors, and port binding to stdout | Structured log output | `docker logs` verification |
