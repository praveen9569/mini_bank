require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const accountRoutes = require("./routes/accounts");
const transferRoutes = require("./routes/transfer");

const app = express();
const port = process.env.PORT || 5000;

// middlewares
app.use(cors());
app.use(express.json());

// routes
app.use("/api/accounts", accountRoutes);
app.use("/api/transfer", transferRoutes);

// just a simple check route
app.get("/", (req, res) => {
    res.json({ message: "Bank API is running" });
});

// connect to mongodb then start server
mongoose
    .connect(process.env.MONGO_URI)
    .then(() => {
        console.log("MongoDB connected successfully");
        app.listen(port, () => {
            console.log("Server started on port " + port);
        });
    })
    .catch((err) => {
        console.log("DB connection error:", err.message);
    });
