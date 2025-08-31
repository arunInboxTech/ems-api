const ort = require("onnxruntime-node");
const path = require("path");

class LeadScoreModel {
    constructor() {
        this.session = null;
    }

    async initModel() {
        const modelPath = path.join(__dirname, "lead_score_model.onnx");
        this.session = await ort.InferenceSession.create(modelPath);
        console.log("ONNX model input names:", this.session.inputNames);
        console.log("ONNX model output names:", this.session.outputNames);
    }

    /**
     * Predict join probability for a single lead
     * lead = { enq_source, enq_status, enq_experience, enq_course_id, enq_expected_joiner, enq_comments }
     */
    async predict(lead) {
        if (!this.session) throw new Error("Model not initialized. Call initModel() first.");

        // Prepare input features in the same order as training:
        // ["enq_source", "enq_course_id", "enq_status", "enq_expected_joiner", "enq_experience", "enq_comments"]
        const featureArray = Float32Array.from([
            0, // placeholder for enq_source
            Number(lead.enq_course_id || 0),
            0, // placeholder for enq_status
            Number(lead.enq_expected_joiner || 0),
            0, // placeholder for enq_experience
            0  // placeholder for enq_comments
        ]);

        const inputTensor = new ort.Tensor("float32", featureArray, [1, featureArray.length]);
        const feeds = { input: inputTensor };

        const results = await this.session.run(feeds);

        // output node names: 'output_label', 'output_probability'
        const probs = results.output_probability.data; // shape [1,2]

        return probs[1]; // probability of joining
    }
}

module.exports = new LeadScoreModel();