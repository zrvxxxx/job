import { jwtVerify } from 'jose';
import {
  WebSocketServer,
  type WebSocket as WebSocketType,
  WebSocket,
} from 'ws';

import env from '@/config/env.js';

const clients = new Map<string, WebSocketType>();

export const sendToUser = (
  userId: string,
  message: unknown,
) => {
  const socket = clients.get(userId);

  if (!socket) {
    return;
  }

  if (socket.readyState !== WebSocket.OPEN) {
    return;
  }

  socket.send(JSON.stringify(message));
};

export const createWebSocketServer = () => {
  const wss = new WebSocketServer({
    port: 3001,
  });

  wss.on('connection', (socket) => {
    let userId: string | null = null
    
    socket.on('message', async (message) => {
      const data = JSON.parse(message.toString());

      if (data.type === 'AUTH') {
        const { payload: { userId: id } } = await jwtVerify(data.token, env.JWT_SECRET)

        userId = id as string
        
        clients.set(userId, socket);

        sendToUser(userId, {
          type: 'TEST_NOTIFICATION',
          message: 'Тестовое уведомление',
        });
      }
    });

    socket.on('close', () => {
      if (userId) {
        clients.delete(userId)
      }
    })
  });

  return wss;
};