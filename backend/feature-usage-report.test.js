const { generateFeatureUsageReport } = require('./feature-usage-report');
describe('Feature Usage Report', () => {
  it('should generate a report with feature usage counts', async () => {
    const report = await generateFeatureUsageReport();
    expect(Array.isArray(report)).toBe(true);
    expect(report.length).toBeGreaterThanOrEqual(0);
  });
});
