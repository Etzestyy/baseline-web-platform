const { db } = require('../dbService');

class FeatureRepository {
  async getAllFeatures() {
    return db('web_features').select('*');
  }
  async getFeatureById(id) {
    return db('web_features').where({ id }).first();
  }
  async saveFeature(feature) {
    return db('web_features').insert(feature);
  }
  // Add more DB logic as needed
}

module.exports = FeatureRepository;
