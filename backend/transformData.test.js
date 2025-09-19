const { transformData } = require('./dataTransform');

describe('transformData', () => {
  it('should transform valid raw data', () => {
    const rawData = {
      features: [
        {
          id: 1,
          name: 'async',
          description: 'Async functions',
          support: [
            { browser_id: 1, status: 'widely available', status_date: '2023-01-01' }
          ]
        }
      ]
    };
    const result = transformData(rawData);
    expect(result.features).toEqual([
      { id: 1, name: 'async', description: 'Async functions' }
    ]);
    expect(result.featureSupport).toEqual([
      { feature_id: 1, browser_id: 1, status: 'widely available', status_date: '2023-01-01' }
    ]);
  });

  it('should throw error for missing features array', () => {
    expect(() => transformData({})).toThrow('Invalid raw data format: missing features array');
  });

  it('should handle missing fields gracefully', () => {
    const rawData = {
      features: [
        {
          id: 2,
          name: null,
          description: null,
          support: [
            { browser_id: null, status: null, status_date: null }
          ]
        }
      ]
    };
    const result = transformData(rawData);
    expect(result.features[0].name).toBe('');
    expect(result.features[0].description).toBe('');
    expect(result.featureSupport[0].status).toBe('unknown');
  });
});
