import { Injectable } from '@nestjs/common';
import * as si from 'systeminformation';

@Injectable()
export class MetricsService {
  async getMetrics() {
    const [cpuLoad, mem, fsSize, networkStats, time, osInfo] = await Promise.all([
      si.currentLoad(),
      si.mem(),
      si.fsSize(),
      si.networkStats(),
      si.time(),
      si.osInfo(),
    ]);

    return {
      timestamp: new Date().toISOString(),
      hostname: osInfo.hostname,
      platform: `${osInfo.platform} ${osInfo.release}`,
      uptime: {
        seconds: time.uptime,
        human: this.formatUptime(time.uptime),
      },
      cpu: {
        load_percent: Math.round(cpuLoad.currentLoad * 10) / 10,
        cores: cpuLoad.cpus.length,
      },
      memory: {
        total_mb: Math.round(mem.total / 1024 / 1024),
        used_mb: Math.round(mem.used / 1024 / 1024),
        free_mb: Math.round(mem.free / 1024 / 1024),
        used_percent: Math.round((mem.used / mem.total) * 100 * 10) / 10,
      },
      disk: fsSize.map((fs) => ({
        mount: fs.mount,
        filesystem: fs.fs,
        size_gb: Math.round((fs.size / 1024 / 1024 / 1024) * 10) / 10,
        used_gb: Math.round((fs.used / 1024 / 1024 / 1024) * 10) / 10,
        available_gb: Math.round(((fs.size - fs.used) / 1024 / 1024 / 1024) * 10) / 10,
        used_percent: Math.round(fs.use * 10) / 10,
      })),
      network: networkStats.map((iface) => ({
        interface: iface.iface,
        rx_bytes: iface.rx_bytes,
        tx_bytes: iface.tx_bytes,
        rx_sec: Math.round(iface.rx_sec || 0),
        tx_sec: Math.round(iface.tx_sec || 0),
      })),
    };
  }

  formatUptime(seconds: number): string {
    const d = Math.floor(seconds / 86400);
    const h = Math.floor((seconds % 86400) / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    return `${d}d ${h}h ${m}m`;
  }
}
