require("dotenv").config();
const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const multer = require("multer");
const mongoose = require("mongoose");
const rateLimit = require("express-rate-limit");
const connectDB = require("./config/db");

// Import routes
const authRoutes = require("./routes/auth");
const leadsRoutes = require("./routes/leads");
const blogsRoutes = require("./routes/blogs");
const eligibilityRoutes = require("./routes/eligibility");
const serviceLeadsRoutes = require("./routes/serviceLeads");

const app = express();

// Render (and most hosts) sit behind a proxy. Without this, every visitor shares
// the proxy IP and one rate-limit bucket, so real form submissions get 429s.
app.set("trust proxy", 1);

// Security Middleware - Helmet (sets various HTTP headers for security)
app.use(helmet({
  crossOriginResourcePolicy: { policy: "cross-origin" },
  crossOriginEmbedderPolicy: false,
}));

// CORS first, so preflights and 429 responses still carry CORS headers
app.use(
  cors({
    origin: [
      "http://localhost:5173",
      "https://captonvisapoint.vercel.app",
      "https://www.captonvisapoint.com",
      "https://captonvisapoint.com",
      // Vercel preview deployments of this project
      /^https:\/\/captonvisapoint(-[a-z0-9-]+)?\.vercel\.app$/,
    ],
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"]
  })
);

// Rate limiting - general cap for anonymous traffic. Authenticated admin
// requests skip it (they are protected by JWT, and the dashboard makes many calls).
const generalLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  limit: 100, // Limit each IP to 100 requests per windowMs
  message: { message: "Too many requests, please try again later" },
  standardHeaders: true,
  legacyHeaders: false,
  skip: (req) => req.method === "OPTIONS" || !!req.headers.authorization,
});

// Stricter rate limit for public form submissions
const formLimiter = rateLimit({
  windowMs: 60 * 60 * 1000, // 1 hour
  limit: 20, // Limit each IP to 20 form submissions per hour
  message: { message: "Too many submissions, please try again later" },
  standardHeaders: true,
  legacyHeaders: false,
});

app.use(generalLimiter);

// Body parsing with size limits to prevent large payload attacks
app.use(express.json({ limit: "10kb" }));
app.use(express.urlencoded({ extended: true, limit: "10kb" }));

// Health check routes
app.get("/", (req, res) => {
  res.json({ message: "Capton Visa Point API is running!" });
});
app.get("/health", (req, res) => {
  const dbUp = mongoose.connection.readyState === 1;
  res.status(dbUp ? 200 : 503).json({ status: dbUp ? "ok" : "degraded", db: dbUp });
});

// API Routes
app.use("/api/auth", authRoutes);
app.use("/api/blogs", blogsRoutes);

// The form limiter applies only to public "create" POSTs (POST to the collection
// or a service-lead form path), not to admin actions like /:id/telecrm-retry
const publicCreateLimiter = (req, res, next) => {
  if (req.method === "POST" && !req.path.includes("/telecrm-retry")) {
    return formLimiter(req, res, next);
  }
  return next();
};

app.use("/api/leads", publicCreateLimiter, leadsRoutes);
app.use("/api/eligibility", publicCreateLimiter, eligibilityRoutes);
app.use("/api/service-leads", publicCreateLimiter, serviceLeadsRoutes);

// 404 handler
app.use((req, res) => {
  res.status(404).json({ message: "Route not found" });
});

// Error handling middleware
// eslint-disable-next-line no-unused-vars
app.use((err, req, res, next) => {
  // Malformed JSON body
  if (err.type === "entity.parse.failed") {
    return res.status(400).json({ message: "Invalid JSON in request body" });
  }
  // Body over the 10kb limit
  if (err.type === "entity.too.large") {
    return res.status(413).json({ message: "Request body too large" });
  }
  // Multer upload errors
  if (err instanceof multer.MulterError) {
    const message = err.code === "LIMIT_FILE_SIZE"
      ? "File too large. Maximum size is 5MB."
      : `Upload error: ${err.message}`;
    return res.status(400).json({ message });
  }
  if (err.message && err.message.includes("Invalid file type")) {
    return res.status(400).json({ message: err.message });
  }

  console.error("Server Error:", err.stack || err.message);
  const status = err.status || err.statusCode || 500;
  res.status(status).json({ message: status === 500 ? "Internal server error" : err.message });
});

const PORT = process.env.PORT || 5000;

const start = async () => {
  if (!process.env.JWT_SECRET) {
    console.error("JWT_SECRET is not set. Refusing to start.");
    process.exit(1);
  }

  // Connect before accepting traffic so early requests don't hang on the DB
  await connectDB();

  const server = app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });

  // Graceful shutdown (Render sends SIGTERM on every deploy)
  const shutdown = (signal) => {
    console.log(`${signal} received, shutting down...`);
    const force = setTimeout(() => process.exit(1), 10000);
    force.unref();
    server.close(async () => {
      await mongoose.connection.close().catch(() => {});
      process.exit(0);
    });
  };
  process.on("SIGTERM", () => shutdown("SIGTERM"));
  process.on("SIGINT", () => shutdown("SIGINT"));
};

process.on("unhandledRejection", (reason) => {
  console.error("Unhandled promise rejection:", reason);
});

start();
