// Example: Algolia search integration
const algoliasearch = require('algoliasearch');
const client = algoliasearch('YourAlgoliaAppId', 'YourAlgoliaAdminAPIKey');
const index = client.initIndex('web_features');

async function updateSearchIndex(features) {
  await index.saveObjects(features, { autoGenerateObjectIDIfNotExist: true });
}

async function searchFeatures(query) {
  const { hits } = await index.search(query);
  return hits;
}

module.exports = { updateSearchIndex, searchFeatures };
