import app from './app.js';
import { connectConsumer } from './infrastructure/kafka/consumer.js';
import { connectProducer, sendMessage } from './infrastructure/kafka/producer.js';

const run = async () => {
  try {
    await connectProducer()
    await connectConsumer()

    await sendMessage(
      'test-topic',
      'Hello from Job Board!',
    );
    
    app.listen(3000);
    console.log('SERVER STARTED');
  } catch {
    console.error('ERROR');
    process.exit(1);
  }
};

run();
