# User Requirements

| Field | Value |
|-------|-------|
| **Document ID** | SHC-REQ-USR-001 |
| **Version** | 0.1.0 |
| **Status** | Draft |
| **Owner** | System Architect (SiiA.Tonic) |
| **Last Updated** | 2026-04-25 |
| **Approved By** | Pending |

---

## Overview

Captured from Tony NG. These are the raw user needs driving the health-check service.

## User Stories

| ID | As... | I want to... | So that... | Priority |
|----|-------|-------------|-----------|---------|
| US-001 | Tony | Know if the application VM is up and running | I can be alerted to outages immediately | P0 |
| US-002 | Tony | See current CPU, memory, disk, and network usage | I can monitor resource health and anticipate capacity issues | P0 |
| US-003 | Tony | View a simple HTML dashboard in my browser | I can check metrics without any tooling or API clients | P1 |
| US-004 | Tony | Hit a `/health` endpoint from an uptime monitor | I can integrate automated alerting into third-party tools | P0 |

## Acceptance Criteria Summary

- US-001: Service responds to `/health` with `{ status: "ok" }` and HTTP 200 when the VM is healthy
- US-002: `/metrics` returns structured JSON with CPU, memory, disk, and network data
- US-003: Navigating to `/` in a browser shows a readable, auto-refreshing dashboard
- US-004: `/health` responds within 500ms with no authentication required
