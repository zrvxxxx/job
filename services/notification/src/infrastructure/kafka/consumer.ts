import { notificationService } from '@/instances.js';

import { kafka } from './kafka.js';

export const consumer = kafka.consumer({
  groupId: 'job-board-notification-group',
});

export const connectConsumer = async () => {
  await consumer.connect();

  await consumer.subscribe({
    topic: 'notification-topic',
    fromBeginning: true,
  });

  await consumer.run({
    eachMessage: async ({ message }) => {
      if (!message.value) {
        return;
      }

      const event = JSON.parse(message.value.toString());

      await notificationService.handleEvent(event);
    },
  });
};
