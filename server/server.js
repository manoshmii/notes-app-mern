require("dotenv").config();

const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");
const noteRoutes = require("./routes/noteRoutes");

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Routes
app.use("/api/notes", noteRoutes);

// Test route
app.get("/", (req, res) => {
    res.send("Hello Manu");
});

// Connect DB first, then start server
connectDB();

const PORT = 5000;

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});