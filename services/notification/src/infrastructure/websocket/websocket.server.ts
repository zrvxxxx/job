import { WebSocketServer } from 'ws';

export const createWebSocketServer = () => {
  const wss = new WebSocketServer({
    port: 3001,
  });

  wss.on('connection', (socket) => {
    console.log('Клиент подключился');

    socket.send('Привет от WebSocket сервера!');

    socket.on('message', (message) => {
      const data = JSON.parse(message.toString());
    
      console.log('[WS] Message:', data);
    });

    socket.on('close', () => {
      console.log('Клиент отключился');
    });
  });

  return wss;
};