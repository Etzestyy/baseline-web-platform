// backend/dataIngestion.js
const fetch = require('node-fetch');

/**
 * Fetches the latest web feature data from the Web Platform Dashboard API or web-features npm package.
 * @param {string} url - The API endpoint to fetch data from.
 * @returns {Promise<Object>} - Raw JSON payload from the API.
 */
async function fetchFeatureData(url) {
    try {
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error(`Network response was not ok: ${response.statusText}`);
        }
        const data = await response.json();
        return data;
    } catch (error) {
        console.error('Error fetching feature data:', error);
        throw error;
    }
}

module.exports = { fetchFeatureData };
