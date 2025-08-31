const leadScoreService = require('../services/leadScoreService');

class LeadScoreController {

  async predict(req, res) {
    try {
      const features = [
        req.body.enq_source,
        req.body.enq_course_id,
        req.body.enq_status,
        req.body.enq_expected_joiner,
        req.body.enq_experience,
        req.body.enq_comments
      ];

      const score = await leadScoreService.predictLead(features);
      res.json({ join_probability: score });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }
}

function encodeFeatures(input) {
  const sourceMap = { facebook: 0, linkedin: 1, google: 2 };
  const statusMap = { new: 0, interested: 1, joined: 2 };

  return [
    sourceMap[input.source] ?? 0,
    input.course_id,
    statusMap[input.status] ?? 0,
    input.expected_joiner,
    input.experience,
    commentMap[enq_comments]
    // plus any numeric comment vectors...
  ];
}

module.exports = new LeadScoreController();