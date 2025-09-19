const { db } = require('../dbService');

class BrowserRepository {
  async getAllBrowsers() {
    return db('browsers').select('*');
  }
  async getBrowserById(id) {
    return db('browsers').where({ id }).first();
  }
  // Add more DB logic as needed
}

module.exports = BrowserRepository;
