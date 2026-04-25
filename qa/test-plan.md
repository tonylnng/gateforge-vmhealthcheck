# Test Plan

| Field | Value |
|-------|-------|
| **Document ID** | SHC-QA-PLAN-001 |
| **Version** | 0.1.0 |
| **Status** | Draft |
| **Owner** | System Architect (SiiA.Tonic) |
| **Last Updated** | 2026-04-25 |
| **Approved By** | Pending |

---

## Test Approach

Manual smoke testing for ITER-001. Automated testing (Jest) deferred to ITER-002.

## Test Cases

| ID | Title | Steps | Expected Result | Linked FR |
|----|-------|-------|-----------------|-----------|
| TC-HC-001 | Health endpoint returns 200 | `curl -o /dev/null -w "%{http_code}" http://localhost:3000/health` | HTTP 200; body contains `"status":"ok"` | FR-HC-001 |
| TC-HC-002 | Metrics endpoint returns valid JSON | `curl http://localhost:3000/metrics \| python3 -m json.tool` | Valid JSON with `cpu`, `memory`, `disk`, `network`, `uptime` keys | FR-HC-002–007 |
| TC-HC-003 | Dashboard returns HTML | `curl -I http://localhost:3000/` | `Content-Type: text/html`; body contains `<html` | FR-HC-008 |
| TC-HC-004 | Response time under 500ms | `curl -w "%{time_total}" http://localhost:3000/metrics` | `time_total` < 0.500 | NFR-PERF-001 |
| TC-HC-005 | Container restarts on failure | `docker kill siia-health-check; sleep 5; docker ps` | Container re-appears with status `Up` | NFR-REL-001 |

## Pass Criteria for ITER-001

All 5 test cases must pass before the iteration is closed.
