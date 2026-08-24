import { Kafka } from 'kafkajs';

export const kafka = new Kafka({
  clientId: 'job-board-notification',
  brokers: ['kafka:9092'],
});
