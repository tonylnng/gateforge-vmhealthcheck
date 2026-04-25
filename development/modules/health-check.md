# Module: Health Check

| Field | Value |
|-------|-------|
| **Document ID** | SHC-DEV-MOD-HC-001 |
| **Version** | 0.1.0 |
| **Status** | Draft |
| **Owner** | System Architect (SiiA.Tonic) |
| **Last Updated** | 2026-04-25 |
| **Approved By** | Pending |

---

## Overview

Two NestJS modules: `HealthModule` and `MetricsModule`. Both are stateless — no shared state, no DB.

## API Contract

### `GET /health`
- **Response**: `200 OK`, `application/json`
```json
{
  "status": "ok",
  "timestamp": "ISO-8601",
  "uptime_seconds": 86400,
  "service": "siia-health-check",
  "version": "0.1.0"
}
```

### `GET /metrics`
- **Response**: `200 OK`, `application/json`
```json
{
  "timestamp": "ISO-8601",
  "hostname": "string",
  "platform": "string",
  "uptime": { "seconds": 0, "human": "0d 0h 0m" },
  "cpu": { "load_percent": 0.0, "cores": 0 },
  "memory": { "total_mb": 0, "used_mb": 0, "free_mb": 0, "used_percent": 0.0 },
  "disk": [{ "mount": "/", "filesystem": "ext4", "size_gb": 0, "used_gb": 0, "available_gb": 0, "used_percent": 0.0 }],
  "network": [{ "interface": "eth0", "rx_bytes": 0, "tx_bytes": 0, "rx_sec": 0, "tx_sec": 0 }]
}
```

### `GET /`
- **Response**: `200 OK`, `text/html` — auto-refreshing dashboard

## Key Classes

| Class | File | Responsibility |
|-------|------|----------------|
| `HealthService` | `health/health.service.ts` | Reads uptime via `si.time()`, returns status object |
| `HealthController` | `health/health.controller.ts` | Handles `GET /health` |
| `MetricsService` | `metrics/metrics.service.ts` | Collects all system metrics via `systeminformation` |
| `MetricsController` | `metrics/metrics.controller.ts` | Handles `GET /metrics` (JSON) and `GET /` (HTML) |

## Dependencies

| Package | Version | Purpose |
|---------|---------|---------|
| `systeminformation` | ^5.21.0 | OS metrics collection |
| `@nestjs/common` | ^10.0.0 | Decorators, DI |
| `@nestjs/platform-express` | ^10.0.0 | HTTP adapter |
