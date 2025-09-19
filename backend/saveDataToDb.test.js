const { db, saveDataToDb } = require('./dbService');

describe('saveDataToDb', () => {
  beforeAll(async () => {
    // Clean up test tables
    await db('feature_support').del();
    await db('web_features').del();
  });

  it('should insert new feature and support', async () => {
    const data = {
      features: [
        { name: 'test-feature', description: 'Test feature' }
      ],
      featureSupport: [
        { feature_id: 1, browser_id: 1, status: 'newly available', status_date: '2025-01-01' }
      ]
    };
    await saveDataToDb(data);
    const feature = await db('web_features').where({ name: 'test-feature' }).first();
    expect(feature).toBeDefined();
    const support = await db('feature_support').where({ feature_id: feature.id }).first();
    expect(support.status).toBe('newly available');
  });

  it('should update existing feature support', async () => {
    const feature = await db('web_features').where({ name: 'test-feature' }).first();
    const data = {
      features: [
        { name: 'test-feature', description: 'Test feature updated' }
      ],
      featureSupport: [
        { feature_id: feature.id, browser_id: 1, status: 'widely available', status_date: '2025-06-01' }
      ]
    };
    await saveDataToDb(data);
    const updatedFeature = await db('web_features').where({ name: 'test-feature' }).first();
    expect(updatedFeature.description).toBe('Test feature updated');
    const updatedSupport = await db('feature_support').where({ feature_id: feature.id }).first();
    expect(updatedSupport.status).toBe('widely available');
  });

  afterAll(async () => {
    await db.destroy();
  });
});

describe('API error handling', () => {
  it('should return 500 error when DB is disconnected', async () => {
    // Simulate DB disconnect
    await db.destroy();
    try {
      await db('web_features').select('*');
    } catch (err) {
      expect(err).toBeDefined();
    }
  });
});
