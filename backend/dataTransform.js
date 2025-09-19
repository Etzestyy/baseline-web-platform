/**
 * Transforms raw feature data into structured objects for web_features and feature_support tables.
 * @param {Object} rawData - Raw JSON data from the ingestion service.
 * @returns {{ features: Array, featureSupport: Array }}
 */
function transformData(rawData) {
    const features = [];
    const featureSupport = [];

    if (!rawData || !Array.isArray(rawData.features)) {
        throw new Error('Invalid raw data format: missing features array');
    }

    rawData.features.forEach(feature => {
        // Prepare feature object for web_features table
        const featureObj = {
            id: feature.id || null,
            name: feature.name || '',
            description: feature.description || ''
        };
        features.push(featureObj);

        // Prepare feature support objects for feature_support table
        if (Array.isArray(feature.support)) {
            feature.support.forEach(support => {
                const supportObj = {
                    feature_id: feature.id || null,
                    browser_id: support.browser_id || null,
                    status: support.status || 'unknown',
                    status_date: support.status_date || null
                };
                featureSupport.push(supportObj);
            });
        }
    });

    return { features, featureSupport };
}

module.exports = { transformData };
