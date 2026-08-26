import { Kafka } from 'kafkajs';

import env from '@/config/env.js';

export const kafka = new Kafka({
  clientId: 'job-board-backend',
  brokers: [env.BROKER ?? 'kafka:9092'],
});