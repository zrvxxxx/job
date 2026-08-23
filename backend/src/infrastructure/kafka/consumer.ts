import { kafka } from './kafka.js';

export const consumer = kafka.consumer({
  groupId: 'job-board-test-group',
});

export const connectConsumer = async () => {
  await consumer.connect();

  await consumer.subscribe({
    topic: 'test-topic',
    fromBeginning: true,
  });

  await consumer.run({
    eachMessage: async ({ message }) => {
      console.log(
        'MESSAGE:',
        message.value?.toString(),
      );
    },
  });
};