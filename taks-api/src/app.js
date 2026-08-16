const express = require("express");

const taskRoutes = require("./routes/task.routes");
const logger = require("./middleware/logger.middleware");
const errorMiddleware = require("./middleware/error.middleware");

const app = express();

// Built-in middleware
app.use(express.json());

// Custom middleware
app.use(logger);

// Routes
app.use("/api/tasks", taskRoutes);

// Error middleware
app.use(errorMiddleware);

module.exports = app;