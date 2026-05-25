import "dotenv/config";
import express from "express";
import cookieParser from "cookie-parser";
import morgan from "morgan"; // Logger middleware
import cors from "cors"; // CORS middleware
import { rateLimit } from "express-rate-limit"; // DoS protection middleware
import router from "./src/routes.js"; 

const app = express();
const port = process.env.PORT || 3000;

// Rate limiting setup (max 100 requests per 15 minutes per IP)
const limiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 100,
    standardHeaders: true,
    legacyHeaders: false,
    message: {
        status: 0,
        message: "Too many requests from this IP, please try again after 15 minutes."
    }
});

app.use(morgan("dev")); // HTTP request logging
app.use(cors({
    origin: true, // Allows cross-origin requests from the frontend origin dynamically
    credentials: true // Crucial to allow reading secure HTTP-Only cookies across domains
}));
app.use(limiter); // Apply DoS protection globally
app.use(express.json());
app.use(cookieParser());

app.use("/api", router);

app.use((req, res) => {
    res.status(404).send({ status: 0, message: "Route not found" });
});

app.use((err, req, res, next) => {
    console.error("Global error handler caught:", err);
    res.status(500).send({
        status: 0,
        message: "Internal server error.",
        error: err.message
    });
});

app.listen(port, () => {
    console.log(`successfully listen the port on http://localhost:${port}`);
});
