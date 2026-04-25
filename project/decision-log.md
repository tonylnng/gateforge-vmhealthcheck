# Decision Log

| Field | Value |
|-------|-------|
| **Document ID** | SHC-PROJ-DEC-001 |
| **Version** | 0.1.0 |
| **Status** | Draft |
| **Owner** | System Architect (SiiA.Tonic) |
| **Last Updated** | 2026-04-25 |
| **Approved By** | Pending |

---

## ADR-001 — Use `systeminformation` for metrics collection

| Field | Detail |
|-------|--------|
| **Date** | 2026-04-25 |
| **Status** | Accepted |
| **Decided by** | SiiA.Tonic |

**Context:** The service needs to read CPU, memory, disk, and network stats from the host OS.

**Options considered:**
1. Parse `/proc` files manually (Linux-specific, brittle)
2. Shell out to `df`, `free`, `top` (OS-dependent, hard to parse)
3. Use `systeminformation` npm package (cross-platform, typed, maintained)

**Decision:** Use `systeminformation` v5. It abstracts OS differences cleanly, returns typed data, and is actively maintained.

**Consequences:** Additional npm dependency. Acceptable given the value it provides.

---

## ADR-002 — Stateless service, no database

| Field | Detail |
|-------|--------|
| **Date** | 2026-04-25 |
| **Status** | Accepted |
| **Decided by** | SiiA.Tonic |

**Context:** Metrics are real-time snapshots. Storing history adds complexity and storage overhead.

**Decision:** Service is fully stateless. Each request reads live data from the OS. No database, no file persistence.

**Consequences:** No historical trending in v0.1. Historical metrics deferred to ITER-003 (in-memory ring buffer) or a future Prometheus integration.

---

## ADR-003 — Single Docker container deployment

| Field | Detail |
|-------|--------|
| **Date** | 2026-04-25 |
| **Status** | Accepted |
| **Decided by** | SiiA.Tonic |

**Context:** The US VM is a simple deployment target. Kubernetes is overkill for a single monitoring sidecar.

**Decision:** Deploy as a single Docker container with `--restart unless-stopped`. No compose file needed at this scale.

**Consequences:** Simple, auditable. Scale-up path (compose, k8s) available if needed later.
