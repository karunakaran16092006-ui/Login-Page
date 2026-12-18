 
import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import dns from "node:dns";
import authRoutes from "./routes/auth.js";

// Load environment variables
dotenv.config();

// DNS configuration
dns.setServers(["8.8.8.8"]);

// Create Express application
const app = express();

// Port configuration
const PORT = process.env.PORT || 5000;

// CORS configuration
app.use(
    cors({
        origin: [
            "http://localhost:5173",
            "https://login-information.vercel.app"
        ],
        methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
        credentials: true
    })
);

// Middleware
app.use(express.json());

// Home route - Backend testing
app.get("/", (req, res) => {
    res.status(200).send("Backend is working successfully!");
});

// API testing route
app.get("/api", (req, res) => {
    res.status(200).json({
        message: "Login API is running successfully!"
    });
});

// Authentication routes
app.use("/api/auth", authRoutes);

// Handle unknown routes
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: "API route not found"
    });
});

// Global error handler
app.use((err, req, res, next) => {
    console.error("Server Error:", err.message);

    res.status(500).json({
        success: false,
        message: "Internal Server Error"
    });
});

// Connect MongoDB and start server
const startServer = async () => {
    try {
        if (!process.env.MONGO_URI) {
            throw new Error("MONGO_URI is missing in environment variables");
        }

        await mongoose.connect(process.env.MONGO_URI);

        console.log("MongoDB Atlas Connected Successfully");

        app.listen(PORT, "0.0.0.0", () => {
            console.log(`Server running on port ${PORT}`);
        });

    } catch (error) {
        console.error("Startup Error:", error.message);
        process.exit(1);
    }
};

startServer();
