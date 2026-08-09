import app from './app.js';

const run = () => {
  try {
    app.listen(3000);
    console.log('SERVER START');
  } catch {
    console.error('ERROR');
    process.exit(1);
  }
};

run();
