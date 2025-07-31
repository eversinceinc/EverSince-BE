import path from 'path';

export default ({ env }) => {
  // Check if we are in production and have the Railway DATABASE_URL
  const isProduction = env('NODE_ENV') === 'production' && env('DATABASE_URL');
  let client;
  let connection;

  if (isProduction) {
    // --- Configuration for Railway (Production) ---
    client = 'postgres';
    connection = {
      connectionString: env('DATABASE_URL'),
      // Railway requires SSL but may use self-signed certificates
      ssl: { rejectUnauthorized: false }, 
    };
  } else {
    // --- Configuration for Local Development ---
    client = env('DATABASE_CLIENT', 'sqlite');
    
    if (client === 'postgres') {
      connection = {
        host: env('DATABASE_HOST', '127.0.0.1'),
        port: env.int('DATABASE_PORT', 5432),
        database: env('DATABASE_NAME', 'strapi-local'),
        user: env('DATABASE_USERNAME', 'strapi'),
        password: env('DATABASE_PASSWORD', 'strapi'),
        ssl: env.bool('DATABASE_SSL', false),
      };
    } else {
      // Default to SQLite for simple local setup
      connection = {
        filename: path.join(
          __dirname,
          '..',
          '..',
          env('DATABASE_FILENAME', '.tmp/data.db')
        ),
      };
    }
  }
  
  return {
    connection: {
      client,
      connection,
      // `useNullAsDefault` is essential for SQLite
      useNullAsDefault: client === 'sqlite', 
      acquireConnectionTimeout: env.int('DATABASE_CONNECTION_TIMEOUT', 60000),
    },
  };
};