import { notificationService } from '@/instances.js';

import { sendToUser } from '../websocket/websocket.server.js';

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

      const notification = await notificationService.handleEvent(event);
      if (!notification) {
        return;
      }
      
      sendToUser(notification.userId, notification)
    },
  });
};
