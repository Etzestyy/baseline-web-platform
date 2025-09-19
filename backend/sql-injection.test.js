const { db } = require('./dbService');
describe('SQL Injection Protection', () => {
  it('should not allow SQL injection via query parameter', async () => {
    const malicious = "' OR '1'='1'";
    const result = await db('web_features').where('name', malicious);
    expect(result).toEqual([]);
  });
});
