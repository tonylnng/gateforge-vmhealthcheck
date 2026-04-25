# Deployment Runbook

| Field | Value |
|-------|-------|
| **Document ID** | SHC-OPS-RUN-001 |
| **Version** | 0.1.0 |
| **Status** | Draft |
| **Owner** | System Architect (SiiA.Tonic) |
| **Last Updated** | 2026-04-25 |
| **Approved By** | Pending |

---

## Prerequisites

- Docker installed on the US VM
- SSH access via Tailscale: `ssh <user>@<us-vm-tailscale-ip>`
- Repo cloned or files transferred to VM

## Step 1 — Clone / Transfer Files

```bash
# Option A: Clone from GitHub (once repo is set up)
git clone https://github.com/siia-group/siia-health-check.git
cd siia-health-check/src

# Option B: SCP from local
scp -r ./src user@<us-vm-ip>:/opt/siia-health-check
cd /opt/siia-health-check
```

## Step 2 — Build Docker Image

```bash
cd src/   # directory containing Dockerfile
docker build -t siia-health-check:latest .
```

Expected output ends with: `Successfully tagged siia-health-check:latest`

## Step 3 — Run Container

```bash
docker run -d \
  --name siia-health-check \
  --restart unless-stopped \
  -p 3000:3000 \
  siia-health-check:latest
```

## Step 4 — Verify

```bash
# Check container is running
docker ps | grep siia-health-check

# Check health endpoint
curl http://localhost:3000/health

# Expected:
# {"status":"ok","timestamp":"...","uptime_seconds":...,"service":"siia-health-check","version":"0.1.0"}

# Check metrics
curl http://localhost:3000/metrics | python3 -m json.tool

# View logs
docker logs siia-health-check --tail 50 -f
```

## Step 5 — Access Dashboard

Open in browser: `http://<us-vm-tailscale-ip>:3000`

## Updating the Service

```bash
# Pull latest, rebuild, restart
docker stop siia-health-check && docker rm siia-health-check
docker build -t siia-health-check:latest .
docker run -d --name siia-health-check --restart unless-stopped -p 3000:3000 siia-health-check:latest
```

## Rollback

```bash
# Rollback to previous image tag
docker run -d --name siia-health-check --restart unless-stopped -p 3000:3000 siia-health-check:<previous-tag>
```

## Firewall Note

Ensure port 3000 is accessible only within the Tailscale network (not public internet):

```bash
sudo ufw allow from 100.0.0.0/8 to any port 3000
sudo ufw deny 3000
```
