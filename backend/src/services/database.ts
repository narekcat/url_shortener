import { sequelize, connectDatabase } from '../config/database';
import '../models'; // Import models to ensure associations are set up

// Export sequelize instance and connection functions
export { sequelize, connectDatabase };

// Initialize database connection
export const initializeDatabase = async (): Promise<void> => {
  try {
    await connectDatabase();
    
    // Note: We don't sync models here anymore - use migrations instead
    // To run migrations: npx sequelize-cli db:migrate
    // To rollback: npx sequelize-cli db:migrate:undo
    
    console.log('📦 Database connection initialized successfully');
    console.log('ℹ️  To run migrations: npx sequelize-cli db:migrate');
  } catch (error) {
    console.error('❌ Failed to initialize database:', error);
    throw error;
  }
};

export default sequelize;
