import { Controller, Get, Header } from '@nestjs/common';
import { MetricsService } from './metrics.service';

@Controller()
export class MetricsController {
  constructor(private readonly metricsService: MetricsService) {}

  @Get('metrics')
  async getMetrics() {
    return this.metricsService.getMetrics();
  }

  @Get()
  @Header('Content-Type', 'text/html')
  async getDashboard(): Promise<string> {
    const m = await this.metricsService.getMetrics();

    const bar = (pct: number) => {
      const color = pct >= 90 ? '#e74c3c' : pct >= 70 ? '#f39c12' : '#2ecc71';
      return `<div style="background:#333;border-radius:4px;height:18px;width:100%;margin-top:4px">
        <div style="background:${color};width:${Math.min(pct, 100)}%;height:18px;border-radius:4px;transition:width 0.3s"></div>
      </div><small>${pct}%</small>`;
    };

    const diskRows = m.disk
      .map(
        (d) => `<tr>
        <td>${d.mount}</td>
        <td>${d.filesystem}</td>
        <td>${d.size_gb} GB</td>
        <td>${d.used_gb} GB</td>
        <td>${d.available_gb} GB</td>
        <td>${bar(d.used_percent)}</td>
      </tr>`,
      )
      .join('');

    const netRows = m.network
      .map(
        (n) => `<tr>
        <td>${n.interface}</td>
        <td>${(n.rx_bytes / 1024 / 1024).toFixed(1)} MB</td>
        <td>${(n.tx_bytes / 1024 / 1024).toFixed(1)} MB</td>
        <td>${n.rx_sec} B/s</td>
        <td>${n.tx_sec} B/s</td>
      </tr>`,
      )
      .join('');

    return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta http-equiv="refresh" content="10">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>SiiA Health Check — ${m.hostname}</title>
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body { font-family: 'Segoe UI', sans-serif; background: #1a1a2e; color: #e0e0e0; padding: 20px; }
    h1 { color: #00d4ff; font-size: 1.4rem; margin-bottom: 4px; }
    .subtitle { color: #888; font-size: 0.85rem; margin-bottom: 24px; }
    .grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 16px; margin-bottom: 24px; }
    .card { background: #16213e; border-radius: 10px; padding: 18px; border: 1px solid #0f3460; }
    .card h2 { font-size: 0.8rem; text-transform: uppercase; color: #00d4ff; letter-spacing: 1px; margin-bottom: 12px; }
    .stat { font-size: 1.8rem; font-weight: bold; color: #fff; }
    .stat-sub { font-size: 0.8rem; color: #888; margin-top: 4px; }
    table { width: 100%; border-collapse: collapse; margin-top: 8px; }
    th { background: #0f3460; color: #00d4ff; font-size: 0.75rem; text-transform: uppercase; padding: 8px; text-align: left; }
    td { padding: 8px; font-size: 0.85rem; border-bottom: 1px solid #1e3a5f; vertical-align: middle; }
    tr:last-child td { border-bottom: none; }
    .section { background: #16213e; border-radius: 10px; padding: 18px; border: 1px solid #0f3460; margin-bottom: 16px; }
    .section h2 { font-size: 0.8rem; text-transform: uppercase; color: #00d4ff; letter-spacing: 1px; margin-bottom: 12px; }
    footer { text-align: center; color: #555; font-size: 0.75rem; margin-top: 24px; }
  </style>
</head>
<body>
  <h1>🏗️ SiiA Health Check</h1>
  <div class="subtitle">${m.hostname} &nbsp;|&nbsp; ${m.platform} &nbsp;|&nbsp; Uptime: ${m.uptime.human} &nbsp;|&nbsp; ${m.timestamp}</div>

  <div class="grid">
    <div class="card">
      <h2>CPU Load</h2>
      <div class="stat">${m.cpu.load_percent}%</div>
      <div class="stat-sub">${m.cpu.cores} cores</div>
      ${bar(m.cpu.load_percent)}
    </div>
    <div class="card">
      <h2>Memory</h2>
      <div class="stat">${m.memory.used_percent}%</div>
      <div class="stat-sub">${m.memory.used_mb} MB / ${m.memory.total_mb} MB &nbsp;(${m.memory.free_mb} MB free)</div>
      ${bar(m.memory.used_percent)}
    </div>
    <div class="card">
      <h2>Uptime</h2>
      <div class="stat">${m.uptime.human}</div>
      <div class="stat-sub">${m.uptime.seconds.toLocaleString()} seconds</div>
    </div>
  </div>

  <div class="section">
    <h2>💾 Disk Usage</h2>
    <table>
      <tr><th>Mount</th><th>FS</th><th>Size</th><th>Used</th><th>Available</th><th>Usage</th></tr>
      ${diskRows}
    </table>
  </div>

  <div class="section">
    <h2>🌐 Network</h2>
    <table>
      <tr><th>Interface</th><th>RX Total</th><th>TX Total</th><th>RX/s</th><th>TX/s</th></tr>
      ${netRows}
    </table>
  </div>

  <footer>SiiA.Tonic &nbsp;|&nbsp; GateForge Health Check &nbsp;|&nbsp; Auto-refreshes every 10s</footer>
</body>
</html>`;
  }
}
