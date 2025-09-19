const FeatureRepository = require('../repositories/FeatureRepository');

class FeatureService {
  constructor() {
    this.featureRepo = new FeatureRepository();
  }
  async listFeatures() {
    return this.featureRepo.getAllFeatures();
  }
  async getFeature(id) {
    return this.featureRepo.getFeatureById(id);
  }
  async addFeature(feature) {
    // Business logic can go here
    return this.featureRepo.saveFeature(feature);
  }
  // Add more business logic as needed
}

module.exports = FeatureService;
