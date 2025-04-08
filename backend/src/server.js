// server.js or index.js or app.js
const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const bodyParser = require("body-parser");

const authRoutes = require("./routes/authRoutes");
const propertyRoutes = require("./routes/propertyRoutes");
const bookmarkRoutes = require("./routes/bookmarkRoutes");  // property
const blogRoutes = require("./routes/blogRoutes");
const blogBookmarkRoutes = require("./routes/blogBookmarkRoutes"); // blog

dotenv.config();
const app = express();

app.use(cors());
app.use(bodyParser.json());

// Now mount them
app.use("/api/auth", authRoutes);
app.use("/api/properties", propertyRoutes);
app.use("/api/bookmarks", bookmarkRoutes);         // property
app.use("/api/blogs", blogRoutes);
app.use("/api/blog-bookmarks", blogBookmarkRoutes); // blog

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));