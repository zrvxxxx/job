import { kafka } from './kafka.js';

export const producer = kafka.producer();

export const connectProducer = async () => {
  await producer.connect();
};

export const sendMessage = async (
  topic: string,
  message: unknown,
) => {
  await producer.send({
    topic,
    messages: [
      {
        value: JSON.stringify(message),
      },
    ],
  });
};