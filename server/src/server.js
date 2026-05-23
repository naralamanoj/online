const dotenv = require('dotenv');
const path = require('path');

// Load environment variables before importing app
dotenv.config({ path: path.join(__dirname, '../.env') });
// Fallback to parent path env file if needed
dotenv.config({ path: path.join(__dirname, '../../.env') });

const app = require('./app');
const connectDB = require('./config/db');
const env = require('./config/env');

// Connect to Database but don't block server startup
connectDB();

// Start server listening immediately
const server = app.listen(env.PORT, () => {
  console.log(`[ShopVerse Server] running in ${env.NODE_ENV} mode on port ${env.PORT}`);
  console.log(`[ShopVerse Server] health check available at http://localhost:${env.PORT}/health`);
});

// Handle unhandled promise rejections gracefully
process.on('unhandledRejection', (err) => {
  console.error(`Unhandled Rejection Details: ${err.message}`);
  // Keep server running in dev unless it's a critical port error
  if (env.NODE_ENV === 'production') {
    server.close(() => {
      process.exit(1);
    });
  }
});

// Handle system termination signals gracefully
process.on('SIGTERM', () => {
  console.log('SIGTERM signal received. Closing server...');
  server.close(() => {
    console.log('Server closed successfully.');
    process.exit(0);
  });
});
