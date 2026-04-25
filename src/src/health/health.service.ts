import { Injectable } from '@nestjs/common';
import * as si from 'systeminformation';

@Injectable()
export class HealthService {
  async getHealth() {
    const time = await si.time();
    return {
      status: 'ok',
      timestamp: new Date().toISOString(),
      uptime_seconds: time.uptime,
      service: 'siia-health-check',
      version: '0.1.0',
    };
  }
}
