const env = {
  POSTGRES_USER: process.env['POSTGRES_USER'],
  POSTGRES_NAME: process.env['POSTGRES_NAME'],
  POSTGRES_PASSWORD: process.env['POSTGRES_PASSWORD'],
  POSTGRES_HOST: process.env['POSTGRES_HOST'],
  POSTGRES_PORT: process.env['POSTGRES_PORT'],

  DATABASE_URL: process.env['DATABASE_URL'],

  BROKER: process.env['BROKER'],

  JWT_SECRET: new TextEncoder().encode(process.env['JWT_SECRET']),
};

export default env;
