import { sequelize } from '../config/database';

// Test environment setup
beforeAll(async () => {
  // Connect to test database
  await sequelize.authenticate();
  
  // Sync database for tests (force recreate)
  await sequelize.sync({ force: true });
});

// Cleanup after each test
afterEach(async () => {
  // Clean up all tables after each test
  try {
    await sequelize.query('TRUNCATE TABLE visit_logs RESTART IDENTITY CASCADE');
    await sequelize.query('TRUNCATE TABLE urls RESTART IDENTITY CASCADE');
  } catch (error) {
    console.warn('Cleanup warning:', error);
  }
});

// Close database connection after all tests
afterAll(async () => {
  await sequelize.close();
});

// Increase timeout for database operations
jest.setTimeout(30000);
