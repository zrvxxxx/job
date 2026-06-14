import app from './app.js';

const run = () => {
  try {
    app.listen(3000);
  } catch {
    console.error('ERROR');
    process.exit(1);
  }
};

run();
