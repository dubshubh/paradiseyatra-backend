// /*const express = require('express');
// const mongoose = require('mongoose');
// const cors = require('cors');
// const dotenv = require('dotenv');
// const path = require('path');
// const fs = require('fs');

// // Load environment variables
// dotenv.config({ path: path.join(__dirname, '.env') });

// const app = express();

// // Create uploads directory if it doesn't exist
// const uploadsDir = path.join(__dirname, 'uploads');
// if (!fs.existsSync(uploadsDir)) {
//   fs.mkdirSync(uploadsDir, { recursive: true });
// }

// // Middleware
// const allowedOrigins = [
//   'http://localhost:3000',
//   'http://localhost:3001',
//   process.env.CLIENT_ORIGIN
// ].filter(Boolean);

// app.use(cors({
//   origin: function (origin, callback) {
//     // Allow requests with no origin (like mobile apps or curl requests)
//     if (!origin) return callback(null, true);
    
//     if (allowedOrigins.indexOf(origin) !== -1) {
//       callback(null, true);
//     } else {
//       callback(new Error('Not allowed by CORS'));
//     }
//   },
//   credentials: true
// }));
// app.use(express.json());
// app.use(express.urlencoded({ extended: true }));

// // Serve uploaded files
// app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// // MongoDB Connection
// const MONGODB_URI = process.env.MONGODB_URI;


// if (!MONGODB_URI) {
//   console.error('MONGODB_URI environment variable is not set');
//   process.exit(1);
// }

// const connectDB = async () => {
//   try {
//     await mongoose.connect(MONGODB_URI);
//     console.log('Connected to MongoDB Atlas successfully');
//   } catch (error) {
//     console.error('MongoDB connection error:', error.message);
//   }
// };

// // Connect to database
// connectDB();

// // Routes
// const authRoutes = require('./routes/auth');
// const packageRoutes = require('./routes/packages');
// const destinationRoutes = require('./routes/destinations');
// const blogRoutes = require('./routes/blogs');
// const adminRoutes = require('./routes/admin');
// const testimonialRoutes = require('./routes/testimonials');
// const heroRoutes = require('./routes/hero');
// const headerRoutes = require('./routes/header');
// const ctaRoutes = require('./routes/cta');
// const holidayTypeRoutes = require('./routes/holidayTypes');
// const uploadRoutes = require('./routes/upload');
// const fixedDepartureRoutes = require('./routes/fixedDepartures');
// const footerRoutes = require('./routes/footer');
// const locationRoutes = require('./routes/locations');
// const seoRoutes = require('./routes/seo');

// app.use('/api/auth', authRoutes);
// app.use('/api/packages', packageRoutes);
// app.use('/api/destinations', destinationRoutes);
// app.use('/api/blogs', blogRoutes);
// app.use('/api/admin', adminRoutes);
// app.use('/api/testimonials', testimonialRoutes);
// app.use('/api/hero', heroRoutes);
// app.use('/api/header', headerRoutes);
// app.use('/api/cta', ctaRoutes);
// app.use('/api/holiday-types', holidayTypeRoutes);
// app.use('/api/upload', uploadRoutes);
// app.use('/api/fixed-departures', fixedDepartureRoutes);
// app.use('/api/footer', footerRoutes);
// app.use('/api/locations', locationRoutes);
// app.use('/api/seo', seoRoutes);

// // Basic route
// app.get('/', (req, res) => {
//   res.json({ message: 'Paradise Yatra API is running!' });
// });

// // Error handling middleware
// app.use((err, req, res, next) => {
//   console.error(err.stack);
//   res.status(500).json({ 
//     message: 'Something went wrong!',
//     error: process.env.NODE_ENV === 'development' ? err.message : 'Internal server error'
//   });
// });

// // 404 handler
// app.use('*', (req, res) => {
//   res.status(404).json({ message: 'Route not found' });
// });

// const PORT = process.env.PORT || 5000;

// const startServer = async () => {
//   try {
//     await connectDB();
    
//     const server = app.listen(PORT, () => {
//       console.log(`Server is running on port ${PORT}`);
//     });
    
//     server.on('error', (error) => {
//       if (error.code === 'EADDRINUSE') {
//         console.log(`Port ${PORT} is busy, trying port ${PORT + 1}...`);
//         const newPort = PORT + 1;
//         app.listen(newPort, () => {
//           console.log(`Server is running on port ${newPort}`);
//         });
//       } else {
//         console.error('Server error:', error);
//       }
//     });
//   } catch (error) {
//     console.error('Failed to start server:', error);
//     process.exit(1);
//   }
// };

// startServer(); */
// /*
// // server.js
// const express = require("express");
// const mongoose = require("mongoose");
// const cors = require("cors");
// const dotenv = require("dotenv");
// const path = require("path");
// const fs = require("fs");

// // Load environment variables
// dotenv.config({ path: path.join(__dirname, ".env") });

// const app = express();

// // ==============================
// // 📁 Create uploads directory
// // ==============================
// const uploadsDir = path.join(__dirname, "uploads");
// if (!fs.existsSync(uploadsDir)) {
//   fs.mkdirSync(uploadsDir, { recursive: true });
//   console.log("📁 Uploads directory created");
// }

// // ==============================
// // 🌍 Middleware
// // ==============================
// const allowedOrigins = [
//   "http://localhost:3000",
//   "http://localhost:3001",
//   process.env.CLIENT_ORIGIN,
// ].filter(Boolean);

// app.use(
//   cors({
//     origin: function (origin, callback) {
//       // Allow requests with no origin (like Postman or curl)
//       if (!origin) return callback(null, true);

//       if (allowedOrigins.includes(origin)) {
//         callback(null, true);
//       } else {
//         console.warn(`🚫 CORS blocked request from origin: ${origin}`);
//         callback(new Error("Not allowed by CORS"));
//       }
//     },
//     credentials: true,
//   })
// );

// app.use(express.json());
// app.use(express.urlencoded({ extended: true }));

// // Serve uploaded files
// app.use("/uploads", express.static(uploadsDir));

// // ==============================
// // 💾 MongoDB Connection
// // ==============================
// const MONGODB_URI = process.env.MONGODB_URI;
// if (!MONGODB_URI) {
//   console.error("❌ MONGODB_URI environment variable is not set in .env file");
//   process.exit(1);
// }

// const connectDB = async () => {
//   try {
//     await mongoose.connect(MONGODB_URI, {
//       useNewUrlParser: true,
//       useUnifiedTopology: true,
//     });
//     console.log("✅ Connected to MongoDB Atlas successfully");
//   } catch (error) {
//     console.error("❌ MongoDB connection error:", error.message);
//     process.exit(1);
//   }
// };

// // ==============================
// // 🛣️ Import Routes
// // ==============================
// const authRoutes = require("./routes/auth");
// const packageRoutes = require("./routes/packages");
// const destinationRoutes = require("./routes/destinations");
// const blogRoutes = require("./routes/blogs");
// const adminRoutes = require("./routes/admin");
// const testimonialRoutes = require("./routes/testimonials");
// const heroRoutes = require("./routes/hero");
// const headerRoutes = require("./routes/header");
// const ctaRoutes = require("./routes/cta");
// const holidayTypeRoutes = require("./routes/holidayTypes");
// const uploadRoutes = require("./routes/upload");
// const fixedDepartureRoutes = require("./routes/fixedDepartures");
// const footerRoutes = require("./routes/footer");
// const locationRoutes = require("./routes/locations");
// const seoRoutes = require("./routes/seo");

// // ==============================
// // 🔗 Use Routes
// // ==============================
// app.use("/api/auth", authRoutes);
// app.use("/api/packages", packageRoutes);
// app.use("/api/destinations", destinationRoutes);
// app.use("/api/blogs", blogRoutes);
// app.use("/api/admin", adminRoutes);
// app.use("/api/testimonials", testimonialRoutes);
// app.use("/api/hero", heroRoutes);
// app.use("/api/header", headerRoutes);
// app.use("/api/cta", ctaRoutes);
// app.use("/api/holiday-types", holidayTypeRoutes);
// app.use("/api/upload", uploadRoutes);
// app.use("/api/fixed-departures", fixedDepartureRoutes);
// app.use("/api/footer", footerRoutes);
// app.use("/api/locations", locationRoutes);
// app.use("/api/seo", seoRoutes);

// // ==============================
// // 🏠 Base Route
// // ==============================
// app.get("/", (req, res) => {
//   res.json({ message: "✅ Paradise Yatra API is running locally!" });
// });

// // ==============================
// // ❗ Error Handling Middleware
// // ==============================
// app.use((err, req, res, next) => {
//   console.error("❌ Error:", err.message || err.stack);
//   res.status(500).json({
//     message: "Something went wrong!",
//     error:
//       process.env.NODE_ENV === "development"
//         ? err.message
//         : "Internal server error",
//   });
// });

// // 404 handler
// app.use("*", (req, res) => {
//   res.status(404).json({ message: "Route not found" });
// });

// // ==============================
// // 🚀 Start Server
// // ==============================
// const PORT = process.env.PORT || 5000;

// const startServer = async () => {
//   await connectDB();

//   const server = app.listen(PORT, () => {
//     console.log(`🚀 Server running on http://localhost:${PORT}`);
//   });

//   server.on("error", (error) => {
//     if (error.code === "EADDRINUSE") {
//       console.warn(`⚠️ Port ${PORT} is busy, trying ${PORT + 1}...`);
//       const newPort = PORT + 1;
//       app.listen(newPort, () => {
//         console.log(`🚀 Server running on http://localhost:${newPort}`);
//       });
//     } else {
//       console.error("❌ Server error:", error);
//     }
//   });
// };

// startServer();
// */
// // ==============================
// // 🌴 Paradise Yatra Backend
// // server.js
// // ==============================

// const express = require("express");
// const mongoose = require("mongoose");
// const cors = require("cors");
// const dotenv = require("dotenv");
// const path = require("path");
// const fs = require("fs");

// // ==============================
// // 🌍 Load Environment Variables
// // ==============================
// dotenv.config({ path: path.join(__dirname, ".env") });

// const app = express();

// // ==============================
// // 📁 Ensure Uploads Directory Exists
// // ==============================
// const uploadsDir = path.join(__dirname, "uploads");
// if (!fs.existsSync(uploadsDir)) {
//   fs.mkdirSync(uploadsDir, { recursive: true });
//   console.log("📂 Created 'uploads' directory");
// }

// // ==============================
// // ⚙️ Middleware Configuration
// // ==============================
// const allowedOrigins = [
//   "http://localhost:3000",
//   "http://localhost:3001",
//   process.env.CLIENT_ORIGIN, // from .env
// ].filter(Boolean);

// app.use(
//   cors({
//     origin: function (origin, callback) {
//       // Allow server-to-server, Postman, or curl (no origin)
//       if (!origin) return callback(null, true);

//       if (allowedOrigins.includes(origin)) {
//         callback(null, true);
//       } else {
//         console.warn(`🚫 CORS Blocked Request from: ${origin}`);
//         callback(new Error("Not allowed by CORS"));
//       }
//     },
//     credentials: true,
//   })
// );

// app.use(express.json({ limit: "10mb" }));
// app.use(express.urlencoded({ extended: true }));

// // Serve static uploads
// app.use("/uploads", express.static(uploadsDir));

// // ==============================
// // 💾 MongoDB Connection
// // ==============================
// const MONGODB_URI = process.env.MONGODB_URI;
// if (!MONGODB_URI) {
//   console.error("❌ Missing MONGODB_URI in .env file!");
//   process.exit(1);
// }

// const connectDB = async () => {
//   try {
//     await mongoose.connect(MONGODB_URI, {
//       useNewUrlParser: true,
//       useUnifiedTopology: true,
//     });
//     console.log("✅ Connected to MongoDB Atlas successfully");
//   } catch (error) {
//     console.error("❌ MongoDB Connection Error:", error.message);
//     process.exit(1);
//   }
// };

// // ==============================
// // 🛣️ Import All Routes
// // ==============================
// const authRoutes = require("./routes/auth");
// const packageRoutes = require("./routes/packages");
// const destinationRoutes = require("./routes/destinations");
// const blogRoutes = require("./routes/blogs");
// const adminRoutes = require("./routes/admin");
// const testimonialRoutes = require("./routes/testimonials");
// const heroRoutes = require("./routes/hero");
// const headerRoutes = require("./routes/header");
// const ctaRoutes = require("./routes/cta");
// const holidayTypeRoutes = require("./routes/holidayTypes");
// const uploadRoutes = require("./routes/upload");
// const fixedDepartureRoutes = require("./routes/fixedDepartures");
// const footerRoutes = require("./routes/footer");
// const locationRoutes = require("./routes/locations");
// const seoRoutes = require("./routes/seo");

// // ==============================
// // 🔗 Register API Routes
// // ==============================
// app.use("/api/auth", authRoutes);
// app.use("/api/packages", packageRoutes);
// app.use("/api/destinations", destinationRoutes);
// app.use("/api/blogs", blogRoutes);
// app.use("/api/admin", adminRoutes);
// app.use("/api/testimonials", testimonialRoutes);
// app.use("/api/hero", heroRoutes);
// app.use("/api/header", headerRoutes);
// app.use("/api/cta", ctaRoutes);
// app.use("/api/holiday-types", holidayTypeRoutes);
// app.use("/api/upload", uploadRoutes);
// app.use("/api/fixed-departures", fixedDepartureRoutes);
// app.use("/api/footer", footerRoutes);
// app.use("/api/locations", locationRoutes);
// app.use("/api/seo", seoRoutes);

// // ==============================
// // 🏠 Default Route
// // ==============================
// app.get("/", (req, res) => {
//   res.status(200).json({
//     message: "🌴 Paradise Yatra API is running successfully!",
//     environment: process.env.NODE_ENV || "development",
//     mongoStatus: mongoose.connection.readyState === 1 ? "Connected" : "Disconnected",
//   });
// });

// // ==============================
// // ❗ Centralized Error Handling
// // ==============================
// app.use((err, req, res, next) => {
//   console.error("🔥 ERROR DETAILS START 🔥");
//   console.error("URL:", req.originalUrl);
//   console.error("Message:", err.message);
//   console.error("Stack:", err.stack);
//   console.error("🔥 ERROR DETAILS END 🔥");

//   const status = err.statusCode || 500;
//   res.status(status).json({
//     success: false,
//     message: "Server Error Occurred!",
//     error:
//       process.env.NODE_ENV === "development"
//         ? err.message
//         : "Internal server error",
//   });
// });

// // 404 - Not Found
// app.use("*", (req, res) => {
//   res.status(404).json({
//     success: false,
//     message: "Route not found",
//   });
// });

// // ==============================
// // 🚀 Start the Server
// // ==============================
// const PORT = process.env.PORT || 5000;

// const startServer = async () => {
//   await connectDB();

//   const server = app.listen(PORT, () => {
//     console.log(`🚀 Server running at http://localhost:${PORT}`);
//   });

//   server.on("error", (error) => {
//     if (error.code === "EADDRINUSE") {
//       console.warn(`⚠️ Port ${PORT} busy, trying ${PORT + 1}...`);
//       app.listen(PORT + 1, () =>
//         console.log(`🚀 Server running at http://localhost:${PORT + 1}`)
//       );
//     } else {
//       console.error("❌ Server startup error:", error);
//     }
//   });
// };

// startServer();
// =========================================
// ✅ Paradise Yatra Backend - FINAL server.js
// =========================================

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const dotenv = require("dotenv");
const path = require("path");
const fs = require("fs");

dotenv.config();

const app = express();

// -----------------------------------------
// ✅ Create Uploads Directory
// -----------------------------------------
const uploadsDir = path.join(__dirname, "uploads");
if (!fs.existsSync(uploadsDir)) {
    fs.mkdirSync(uploadsDir, { recursive: true });
    console.log("📂 Created uploads folder");
}

// -----------------------------------------
// ✅ Middleware
// -----------------------------------------
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true }));
app.use("/uploads", express.static(uploadsDir));

app.use(
    cors({
        origin: ["http://localhost:3000", "http://localhost:3001"],
        credentials: true,
    })
);

// -----------------------------------------
// ✅ MongoDB Connect
// -----------------------------------------
const MONGO = process.env.MONGODB_URI;
if (!MONGO) {
    console.error("❌ ERROR: Missing MONGODB_URI in .env file");
    process.exit(1);
}

mongoose
    .connect(MONGO)
    .then(() => console.log("✅ MongoDB Connected"))
    .catch((err) => {
        console.error("❌ MongoDB Error:", err.message);
        process.exit(1);
    });

// =========================================
// ✅ ✅ Lead Capture Schema + Route HERE
// =========================================

const LeadSchema = new mongoose.Schema(
    {
        fullName: String,
        phone: String,
        email: String,
        destination: String,
        budget: String,
        message: String,
        packageTitle: String,
        packagePrice: String,
    },
    { timestamps: true }
);

const Lead = mongoose.model("Lead", LeadSchema);

// ✅ Lead Capture API
app.post("/api/lead-capture", async (req, res) => {
    try {
        console.log("✅ Lead received:", req.body);

        const lead = await Lead.create(req.body);

        return res.status(200).json({
            success: true,
            message: "Lead captured successfully!",
            data: lead,
        });
    } catch (err) {
        console.error("❌ Lead Error:", err.message);
        return res.status(500).json({
            success: false,
            message: "Server error",
        });
    }
});

// =========================================
// ✅ IMPORT OTHER ROUTES
// =========================================
const authRoutes = require("./routes/auth");
const packageRoutes = require("./routes/packages");
const destinationRoutes = require("./routes/destinations");
const blogRoutes = require("./routes/blogs");
const adminRoutes = require("./routes/admin");
const testimonialRoutes = require("./routes/testimonials");
const heroRoutes = require("./routes/hero");
const headerRoutes = require("./routes/header");
const ctaRoutes = require("./routes/cta");
const holidayTypeRoutes = require("./routes/holidayTypes");
const uploadRoutes = require("./routes/upload");
const fixedDepartureRoutes = require("./routes/fixedDepartures");
const footerRoutes = require("./routes/footer");
const locationRoutes = require("./routes/locations");
const seoRoutes = require("./routes/seo");

// ✅ Use Routes
app.use("/api/auth", authRoutes);
app.use("/api/packages", packageRoutes);
app.use("/api/destinations", destinationRoutes);
app.use("/api/blogs", blogRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/testimonials", testimonialRoutes);
app.use("/api/hero", heroRoutes);
app.use("/api/header", headerRoutes);
app.use("/api/cta", ctaRoutes);
app.use("/api/holiday-types", holidayTypeRoutes);
app.use("/api/upload", uploadRoutes);
app.use("/api/fixed-departures", fixedDepartureRoutes);
app.use("/api/footer", footerRoutes);
app.use("/api/locations", locationRoutes);
app.use("/api/seo", seoRoutes);

// ✅ Root Endpoint
app.get("/", (req, res) => {
    res.json({
        message: "🌴 Paradise Yatra API is running successfully!",
        environment: process.env.NODE_ENV || "development",
        mongoStatus: mongoose.connection.readyState === 1 ? "Connected" : "Disconnected",
    });
});

// ✅ 404 Handler
app.use("*", (req, res) => {
    res.status(404).json({ success: false, message: "Route not found" });
});

// ✅ Start Server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`🚀 Server running at http://localhost:${PORT}`);
});
