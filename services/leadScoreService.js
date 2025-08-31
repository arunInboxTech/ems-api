const leadScoreModel = require("../models/leadScoreModel");

class LeadScoreService {
  
  async predictLead(features) {
    try {
      // You can add feature validation or preprocessing here
      const score = await leadScoreModel.predict(features);
      return score;
    } catch (err) {
      throw err;
    }
  }
}

module.exports = new LeadScoreService();