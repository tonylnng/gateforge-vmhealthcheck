# Functional Requirements

| Field | Value |
|-------|-------|
| **Document ID** | SHC-REQ-FUNC-001 |
| **Version** | 0.1.0 |
| **Status** | Draft |
| **Owner** | System Architect (SiiA.Tonic) |
| **Last Updated** | 2026-04-25 |
| **Approved By** | Pending |

---

## Requirements

| ID | Description | Priority | Acceptance Criteria | Linked US |
|----|-------------|----------|---------------------|-----------|
| FR-HC-001 | Service exposes `GET /health` endpoint | P0 | Returns HTTP 200 with `{ status: "ok", timestamp, uptime_seconds, service, version }` | US-001, US-004 |
| FR-HC-002 | Service exposes `GET /metrics` endpoint | P0 | Returns HTTP 200 with structured JSON containing all resource metrics | US-002 |
| FR-HC-003 | Metrics include CPU utilization | P0 | `cpu.load_percent` is a number 0–100, `cpu.cores` is an integer | US-002 |
| FR-HC-004 | Metrics include memory utilization | P0 | `memory` contains `total_mb`, `used_mb`, `free_mb`, `used_percent` | US-002 |
| FR-HC-005 | Metrics include disk utilization per mount | P0 | `disk` is an array with `mount`, `size_gb`, `used_gb`, `available_gb`, `used_percent` per filesystem | US-002 |
| FR-HC-006 | Metrics include network I/O stats | P1 | `network` is an array with `interface`, `rx_bytes`, `tx_bytes`, `rx_sec`, `tx_sec` | US-002 |
| FR-HC-007 | Metrics include system uptime | P0 | `uptime.seconds` and `uptime.human` (e.g. `2d 4h 30m`) are present | US-001, US-002 |
| FR-HC-008 | Service exposes `GET /` HTML dashboard | P1 | Returns `text/html` page with all metrics, auto-refreshes every 10 seconds | US-003 |
| FR-HC-009 | Dashboard uses color-coded progress bars | P2 | CPU/memory/disk bars are green (<70%), orange (<90%), red (≥90%) | US-003 |
| FR-HC-010 | Service runs as a Docker container | P0 | `docker build` and `docker run` succeed; container passes built-in HEALTHCHECK | US-001, US-004 |
