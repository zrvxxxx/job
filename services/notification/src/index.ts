import { connectConsumer } from './infrastructure/kafka/consumer.js';

const run = async () => {
  try {
    await connectConsumer();

    console.log('[NOTIFICATION SERVICE STARTED]');
  } catch {
    console.error('[NOTIFICATION SERVICE ERROR]');
    process.exit(1);
  }
};

run();
