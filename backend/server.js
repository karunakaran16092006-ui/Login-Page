 
import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import dns from "node:dns";
import authRoutes from "./routes/auth.js";

dotenv.config();

// Use Google's DNS
dns.setServers(["8.8.8.8"]);

const app = express();

app.use(cors({
    origin: "http://localhost:5173"
}));

app.use(express.json());

// Test route
app.get("/", (req, res) => {
    res.send("Backend is working!");
});

// Authentication routes
app.use("/api/auth", authRoutes);

// Connect to MongoDB Atlas
const startServer = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);

        console.log("MongoDB Atlas Connected Successfully");

        app.listen(process.env.PORT || 5000, () => {
            console.log("Server running on port 5000");
        });

    } catch (error) {
        console.error("MongoDB Connection Error:", error.message);
    }
};

startServer();
