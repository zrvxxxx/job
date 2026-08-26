import app from './app.js';
import { connectConsumer } from './infrastructure/kafka/consumer.js';
import { createWebSocketServer } from './infrastructure/websocket/websocket.server.js';

const run = async () => {
  try {
    createWebSocketServer();

    await connectConsumer();

    app.listen(3000);

    console.log('[NOTIFICATION SERVICE STARTED]');
  } catch {
    console.error('[NOTIFICATION SERVICE ERROR]');
    process.exit(1);
  }
};

run();
