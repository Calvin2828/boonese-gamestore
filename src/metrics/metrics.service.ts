import { Injectable, OnModuleInit } from '@nestjs/common';
import * as client from 'prom-client';

@Injectable()
export class MetricsService implements OnModuleInit {
  private readonly register: client.Registry;

  constructor() {
    this.register = new client.Registry();
    // Mengumpulkan metrik default sistem & proses (CPU, Memory, Uptime)
    client.collectDefaultMetrics({ register: this.register });
  }

  onModuleInit() {
    // Inisialisasi registry
  }

  async getMetrics(): Promise<string> {
    return this.register.metrics();
  }

  getContentType(): string {
    return this.register.contentType;
  }
}