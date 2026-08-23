import app from './app.js';
import { connectProducer } from './infrastructure/kafka/producer.js';

const run = async () => {
  try {
    await connectProducer()
    
    app.listen(3000);
    console.log('SERVER STARTED');
  } catch {
    console.error('ERROR');
    process.exit(1);
  }
};

run();
