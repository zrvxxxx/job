const env = {
  POSTGRES_USER: process.env['POSTGRES_USER'],
  POSTGRES_NAME: process.env['POSTGRES_NAME'],
  POSTGRES_PASSWORD: process.env['POSTGRES_PASSWORD'],
  POSTGRES_HOST: process.env['POSTGRES_HOST'],
  POSTGRES_PORT: process.env['POSTGRES_PORT'],

  DATABASE_URL: process.env['DATABASE_URL'],

  KAFKA_BROKER: process.env['KAFKA_BROKER'],
  KAFKA_CA_CERT: process.env['KAFKA_CA_CERT'],
  KAFKA_USERNAME: process.env['KAFKA_USERNAME'],
  KAFKA_PASSWORD: process.env['KAFKA_PASSWORD'],
  
  JWT_SECRET: new TextEncoder().encode(process.env['JWT_SECRET']),

  NODE_ENV: process.env['NODE_ENV']
};

export default env;
