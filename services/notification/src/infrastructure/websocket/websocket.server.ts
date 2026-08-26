import {
  WebSocketServer,
  type WebSocket as WebSocketType,
  WebSocket,
} from 'ws';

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
    console.log('Клиент подключился');

    socket.on('message', (message) => {
      const data = JSON.parse(message.toString());

      if (data.type === 'AUTH') {
        clients.set(data.userId, socket);

        console.log(
          `Пользователь ${data.userId} подключён`,
        );

        sendToUser(data.userId, {
          type: 'TEST_NOTIFICATION',
          message: 'Тестовое уведомление',
        });
      }
    });

    socket.on('close', () => {
      console.log('Клиент отключился');
    });
  });

  return wss;
};