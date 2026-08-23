import { Kafka } from 'kafkajs';

export const kafka = new Kafka({
  clientId: 'job-board-backend',
  brokers: ['localhost:9092'],
});