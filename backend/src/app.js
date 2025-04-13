const express = require("express");
const cors = require("cors");
const app = express();
const authRoutes = require("./routes/authRoutes");
const propertyRoutes = require("./routes/propertyRoutes");
const blogRoutes = require("./routes/blogRoutes");
const bookmarkRoutes = require("./routes/bookmarkRoutes");
const blogBookmarkRoutes = require('./routes/blogBookmarkRoutes');

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use("/uploads", express.static("src/public/uploads"));

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/properties", propertyRoutes);
app.use("/api/blogs", blogRoutes);
app.use("/api/bookmarks", bookmarkRoutes);
app.use('/api/blog-bookmarks', blogBookmarkRoutes);

module.exports = app;

