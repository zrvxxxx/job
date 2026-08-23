import { Kafka } from 'kafkajs';

export const kafka = new Kafka({
  clientId: 'job-board-backend',
  brokers: ['kafka:9094'],
});