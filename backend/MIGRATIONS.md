# Database Migrations Guide

This document explains how to manage database schema changes using Sequelize migrations.

## Migration Commands

### Run Migrations
```bash
# Run all pending migrations
npm run db:migrate

# Or using npx directly
npx sequelize-cli db:migrate
```

### Check Migration Status
```bash
# See which migrations have been run
npm run db:migrate:status
```

### Rollback Migrations
```bash
# Undo the last migration
npm run db:migrate:undo

# Undo all migrations (CAREFUL!)
npm run db:migrate:undo:all
```

## Initial Setup (First Time)

1. **Make sure your database exists** and credentials are correct in `.env`
2. **Run migrations** to create all tables:
   ```bash
   npm run db:migrate
   ```

## Development Workflow

### When Starting Fresh
1. Drop your database (if needed)
2. Create a new database
3. Run migrations: `npm run db:migrate`
4. Start your server: `npm run dev`

### When Adding New Features
1. Create a new migration:
   ```bash
   npx sequelize-cli migration:generate --name add-new-feature
   ```
2. Edit the migration file in `migrations/` folder
3. Run the migration: `npm run db:migrate`

### When Modifying Existing Tables
1. Create a new migration (never edit existing ones!)
2. Use migration commands like:
   - `queryInterface.addColumn()`
   - `queryInterface.removeColumn()`
   - `queryInterface.changeColumn()`
   - `queryInterface.addIndex()`

## Migration Files

Current migrations in order:
1. `20250807091307-create-users.js` - Creates users table
2. `20250807091346-create-urls.js` - Creates urls table
3. `20250807091444-create-visit-logs.js` - Creates visit_logs table

## Important Notes

- **Never modify existing migration files** after they've been run in production
- Always create new migrations for schema changes
- Migrations run in chronological order based on timestamp
- The `SequelizeMeta` table tracks which migrations have been executed
- Always test migrations on a copy of production data before deploying

## Example: Adding a New Column

```bash
# Generate migration
npx sequelize-cli migration:generate --name add-thumbnail-to-urls

# Edit the migration file:
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.addColumn('urls', 'thumbnail_url', {
      type: Sequelize.STRING,
      allowNull: true
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.removeColumn('urls', 'thumbnail_url');
  }
};

# Run migration
npm run db:migrate
```

## Troubleshooting

### Migration Fails
1. Check database connection
2. Verify migration syntax
3. Check if table/column already exists
4. Use `npm run db:migrate:status` to see current state

### Reset Everything (Development Only)
```bash
npm run db:migrate:undo:all
npm run db:migrate
```

### Production Deployment
1. Always backup database first
2. Test migrations on staging environment
3. Run migrations before deploying new code
4. Have rollback plan ready
