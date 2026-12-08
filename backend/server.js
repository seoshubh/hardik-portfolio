
const express = require("express");
const cors = require("cors");
const cloudinary = require("cloudinary").v2;
const multer = require("multer");
const { Pool } = require("pg");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const cookieParser = require("cookie-parser");
const rateLimit = require("express-rate-limit");
require("dotenv").config();
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 5 * 1024 * 1024,
  },
});

const app = express();

const PORT = process.env.PORT || 5000;
const FRONTEND_URL =
  process.env.FRONTEND_URL || "http://localhost:5173";

const isProduction = process.env.NODE_ENV === "production";

app.use(cors({
  origin: FRONTEND_URL,
  credentials: true,
}));

app.use(express.json({ limit: "2mb" }));
app.use(cookieParser());

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: { rejectUnauthorized: false },
});

const cookieOptions = {
  httpOnly: true,
  secure: isProduction,
  sameSite: isProduction ? "none" : "lax",
  path: "/",
};

const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 5,
  standardHeaders: "draft-8",
  legacyHeaders: false,
  message: {
    success: false,
    message: "Too many login attempts. Please try again later.",
  },
});

// Check that requests changing account or website data
// originate from the configured frontend.
function checkFrontendOrigin(req, res, next) {
  if (req.get("origin") !== FRONTEND_URL) {
    return res.status(403).json({
      success: false,
      message: "Request not allowed.",
    });
  }

  next();
}

// Verify the Admin login session
function requireAdmin(req, res, next) {
  const token = req.cookies.adminToken;

  if (!token) {
    return res.status(401).json({
      success: false,
      message: "Please log in first.",
    });
  }

  try {
    req.admin = jwt.verify(token, process.env.JWT_SECRET);
    next();
  } catch (error) {
    return res.status(401).json({
      success: false,
      message: "Your login session has expired.",
    });
  }
}

// Create the database table
async function setupDatabase() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS portfolio_content (
      id INTEGER PRIMARY KEY CHECK (id = 1),
      published_data JSONB NOT NULL DEFAULT '{}'::jsonb,
      updated_data JSONB NOT NULL DEFAULT '{}'::jsonb,
      updated_at TIMESTAMPTZ DEFAULT NOW(),
      published_at TIMESTAMPTZ
    )
  `);

  await pool.query(`
    INSERT INTO portfolio_content (id)
    VALUES (1)
    ON CONFLICT (id) DO NOTHING
  `);

  console.log("Portfolio content table is ready!");
}

// Basic backend test
app.get("/", (req, res) => {
  res.json({
    message: "Hardik Portfolio Backend is running!",
  });
});

// Database test
app.get("/api/db-test", async (req, res) => {
  try {
    const result = await pool.query("SELECT NOW()");

    res.json({
      success: true,
      message: "Database connected successfully!",
      time: result.rows[0].now,
    });
  } catch (error) {
    console.error("Database test failed:", error.message);

    res.status(500).json({
      success: false,
      message: "Database connection failed.",
    });
  }
});

// Public: retrieve published portfolio content
app.get("/api/portfolio", async (req, res) => {
  try {
    const result = await pool.query(
      "SELECT published_data FROM portfolio_content WHERE id = 1"
    );

    res.json({
      success: true,
      data: result.rows[0]?.published_data || {},
    });
  } catch (error) {
    console.error("Portfolio fetch failed:", error.message);

    res.status(500).json({
      success: false,
      message: "Unable to retrieve portfolio content.",
    });
  }
});

// Admin: log in
app.post(
  "/api/admin/login",
  checkFrontendOrigin,
  loginLimiter,
  async (req, res) => {
    try {
      const { email, password } = req.body;

      if (
        typeof email !== "string" ||
        typeof password !== "string"
      ) {
        return res.status(400).json({
          success: false,
          message: "Email and password are required.",
        });
      }

      const correctEmail = process.env.ADMIN_EMAIL;
      const passwordHash = process.env.ADMIN_PASSWORD_HASH;

      if (!correctEmail || !passwordHash || !process.env.JWT_SECRET) {
        return res.status(500).json({
          success: false,
          message: "Admin login is not configured.",
        });
      }

      const emailMatches =
        email.trim().toLowerCase() === correctEmail.toLowerCase();

      const passwordMatches = await bcrypt.compare(
        password,
        passwordHash
      );

      if (!emailMatches || !passwordMatches) {
        return res.status(401).json({
          success: false,
          message: "Incorrect email or password.",
        });
      }

      const token = jwt.sign(
        { role: "admin" },
        process.env.JWT_SECRET,
        { expiresIn: "8h" }
      );

      res.cookie("adminToken", token, {
        ...cookieOptions,
        maxAge: 8 * 60 * 60 * 1000,
      });

      res.json({
        success: true,
        message: "Login successful.",
      });
    } catch (error) {
      console.error("Login error:", error.message);

      res.status(500).json({
        success: false,
        message: "Login failed.",
      });
    }
  }
);

// Admin: check whether the session is active
app.get("/api/admin/session", requireAdmin, (req, res) => {
  res.json({
    success: true,
    authenticated: true,
  });
});

// Admin: log out
app.post(
  "/api/admin/logout",
  checkFrontendOrigin,
  requireAdmin,
  (req, res) => {
    res.clearCookie("adminToken", cookieOptions);

    res.json({
      success: true,
      message: "Logged out successfully.",
    });
  }
);

// Admin: publish website content
// Admin: upload image to Cloudinary
app.post(
  "/api/admin/upload",
  checkFrontendOrigin,
  requireAdmin,
  upload.single("image"),
  async (req, res) => {
    try {
      if (!req.file) {
        return res.status(400).json({
          success: false,
          message: "Please select an image.",
        });
      }

      const imageUrl = await new Promise((resolve, reject) => {
        const stream = cloudinary.uploader.upload_stream(
          {
            folder: "hardik-portfolio",
            resource_type: "image",
          },
          (error, result) => {
            if (error) {
              reject(error);
            } else {
              resolve(result.secure_url);
            }
          }
        );

        stream.end(req.file.buffer);
      });

      res.json({
        success: true,
        imageUrl,
      });
    } catch (error) {
      console.error("Image upload failed:", error.message);

      res.status(500).json({
        success: false,
        message: "Unable to upload image.",
      });
    }
  }
);
app.post(
  "/api/admin/publish",
  checkFrontendOrigin,
  requireAdmin,
  async (req, res) => {
    try {
      const data = req.body.data;

      if (
        !data ||
        typeof data !== "object" ||
        Array.isArray(data)
      ) {
        return res.status(400).json({
          success: false,
          message: "Valid portfolio content is required.",
        });
      }

      await pool.query(
        `UPDATE portfolio_content
         SET published_data = $1::jsonb,
             updated_data = $1::jsonb,
             updated_at = NOW(),
             published_at = NOW()
         WHERE id = 1`,
        [JSON.stringify(data)]
      );

      res.json({
        success: true,
        message: "Portfolio published successfully!",
      });
    } catch (error) {
      console.error("Publishing error:", error.message);

      res.status(500).json({
        success: false,
        message: "Unable to publish portfolio content.",
      });
    }
  }
);

// Start server after database setup
async function startServer() {
  try {
    await setupDatabase();

    app.listen(PORT, () => {
      console.log(`Backend server running on port ${PORT}`);
    });
  } catch (error) {
    console.error("Backend could not start:", error.message);
    process.exit(1);
  }
}

startServer();
