const { saveDataToDb } = require('./dbService');
const knex = require('knex');
const config = require('./knexfile');

describe('Data Corruption Test', () => {
  it('should handle corrupted data gracefully', async () => {
    const corrupted = { name: null, status: 'unknown', browser: 123 };
    await expect(saveDataToDb(corrupted)).rejects.toThrow();
  });
});

describe('Data Migration Failure Simulation', () => {
  let db;
  beforeAll(() => {
    db = knex(config);
  });
  afterAll(() => db.destroy());

  it('should rollback on migration failure', async () => {
    try {
      await db.schema.table('web_features', table => {
        table.integer('bad_column').notNullable(); // Simulate failure
      });
      throw new Error('Migration should have failed');
    } catch (err) {
      // Rollback should leave schema unchanged
      const columns = await db('information_schema.columns')
        .where({ table_name: 'web_features', column_name: 'bad_column' });
      expect(columns.length).toBe(0);
    }
  });
});
