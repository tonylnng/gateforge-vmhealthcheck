# Product Backlog

| Field | Value |
|-------|-------|
| **Document ID** | SHC-PROJ-BACK-001 |
| **Version** | 0.1.0 |
| **Status** | Draft |
| **Owner** | System Architect (SiiA.Tonic) |
| **Last Updated** | 2026-04-25 |
| **Approved By** | Pending |

---

## Backlog

| ID | Priority | Description | Status | Iteration | Linked FR |
|----|----------|-------------|--------|-----------|-----------|
| BL-001 | Must Have | Implement `GET /health` endpoint | ✅ Done | ITER-001 | FR-HC-001 |
| BL-002 | Must Have | Implement `GET /metrics` with CPU data | ✅ Done | ITER-001 | FR-HC-002, FR-HC-003 |
| BL-003 | Must Have | Implement memory metrics | ✅ Done | ITER-001 | FR-HC-004 |
| BL-004 | Must Have | Implement disk metrics per mount | ✅ Done | ITER-001 | FR-HC-005 |
| BL-005 | Must Have | Implement system uptime metric | ✅ Done | ITER-001 | FR-HC-007 |
| BL-006 | Must Have | Dockerize service with multi-stage build | ✅ Done | ITER-001 | FR-HC-010 |
| BL-007 | Should Have | Implement `GET /` HTML dashboard | ✅ Done | ITER-001 | FR-HC-008 |
| BL-008 | Should Have | Implement network I/O metrics | ✅ Done | ITER-001 | FR-HC-006 |
| BL-009 | Should Have | Color-coded progress bars on dashboard | ✅ Done | ITER-001 | FR-HC-009 |
| BL-010 | Could Have | Add Prometheus `/metrics` format endpoint | 🔲 Backlog | ITER-002 | — |
| BL-011 | Could Have | Add alert thresholds (Telegram notification when CPU > 90%) | 🔲 Backlog | ITER-002 | — |
| BL-012 | Could Have | Historical metrics with in-memory ring buffer (last 60 samples) | 🔲 Backlog | ITER-003 | — |
| BL-013 | Won't Have | Full metrics database / long-term retention | ❌ Out of scope | — | — |
