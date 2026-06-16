// server.js
// Main entry point - only contains server setup and middleware registration

const express = require("express");
const app = express();

// Middleware
const logger = require("./middleware/logger");
app.use(express.json());       // parse JSON request bodies
app.use(logger);               // log every request

// -----------------------------------------------
// Exercise 1 Routes - Users
// -----------------------------------------------
const userRoutes = require("./routes/userRoutes");
app.use("/users", userRoutes);

// -----------------------------------------------
// Exercise 2 Routes - Articles, Journalists, Categories
// -----------------------------------------------
const articleRoutes = require("./routes/articleRoutes");
const journalistRoutes = require("./routes/journalistRoutes");
const categoryRoutes = require("./routes/categoryRoutes");

app.use("/articles", articleRoutes);
app.use("/journalists", journalistRoutes);
app.use("/categories", categoryRoutes);

// Root
app.get("/", (req, res) => {
    res.status(200).json({ message: "W4 Practice API is running!" });
});

// 404 handler
app.use((req, res) => {
    res.status(404).json({ message: "Route not found" });
});

// Start server
const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});