import "dotenv/config";
import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import db from "./db/db"; // MySQL pool export
import router from "./routes";

const app = express();
const port = process.env.PORT || 3000;

// Test DB connection before starting the server
try {
  await db.query("SELECT 1");
  console.log("✅ MySQL connection successful");
} catch (err) {
  console.error("❌ MySQL connection failed:", err);
  process.exit(1); // Stop app if DB is unreachable
}

// Middleware
app.use(express.json());
app.use(
  cors({
    origin: ["http://localhost:5173", "http://localhost:3000"],
    methods: "GET,HEAD,PUT,PATCH,POST,DELETE",
    credentials: true,
    allowedHeaders: ["Content-Type", "Authorization", "Cookie"],
    exposedHeaders: ["Set-Cookie"]
  })
);
app.use(cookieParser());

// Routes
app.use("/api", router);

// Start server
app.listen(port, () => {
  console.log(`🚀 Server running at http://localhost:${port}`);
});
