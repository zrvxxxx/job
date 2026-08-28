import { Kafka, type KafkaConfig } from 'kafkajs';

import env from '@/config/env.js';

const prod = env.NODE_ENV === 'production';

const kafkaCert = env.KAFKA_CA_CERT ?? '';

const kafkaConfig: KafkaConfig = {
  clientId: 'job-board-notification',
  brokers: [env.KAFKA_BROKER || 'kafka:9092'],
};

if (prod) {
  kafkaConfig.ssl = {
    rejectUnauthorized: true,
    ca: [kafkaCert.replace(/\\n/g, '\n')],
  };

  kafkaConfig.sasl = {
    mechanism: 'scram-sha-256',
    username: env.KAFKA_USERNAME ?? '',
    password: env.KAFKA_PASSWORD ?? '',
  };
}

export const kafka = new Kafka(kafkaConfig);
