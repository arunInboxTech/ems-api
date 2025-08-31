const express = require("express");
const cors = require("cors");
const app = express();

require("dotenv").config();

app.use(cors());
app.use(express.json());


// Sample route
app.get("/", (req, res) => res.send("API is running..."));

// Include routes
const enquiryRoutes = require("./routes/enquiryRoutes");
app.use("/api/enquiries", enquiryRoutes);
const courseRoutes = require("./routes/courseRoutes");
app.use("/api/courses", courseRoutes);
const batchRoutes = require("./routes/batchRoutes");
app.use("/api/batches", batchRoutes);
const traineeRoutes = require("./routes/traineeRoutes");
app.use("/api/trainees", traineeRoutes);
const branchRoutes = require("./routes/branchRoutes");
app.use("/api/branches", branchRoutes);
const userRoutes = require("./routes/userRoutes");
app.use("/users", userRoutes);
const trainerRoutes = require("./routes/trainerRoutes");
app.use("/api/trainers", trainerRoutes);
const reportRoutes = require("./routes/reportRoutes");
app.use("/reports", reportRoutes);
const leadScoreRoutes = require("./routes/leadScoreRoute");
app.use("/api/leadScore", leadScoreRoutes);
// Swagger setup
const setupSwagger = require("./swagger");
setupSwagger(app);

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));