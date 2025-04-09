const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const dotenv = require("dotenv");
const path = require("path");

dotenv.config();

const authRoutes = require("./routes/authRoutes");
const propertyRoutes = require("./routes/propertyRoutes");
const bookmarkRoutes = require("./routes/bookmarkRoutes");
const uploadRoutes = require("./routes/uploadRoutes"); 
const blogRoutes = require("./routes/blogRoutes");
const blogBookmarkRoutes = require("./routes/blogBookmarkRoutes"); // blog

const app = express();

app.use(cors());
app.use(bodyParser.json());


app.use(express.static(path.join(__dirname, "public")));

app.use("/api/auth", authRoutes);
app.use("/api/properties", propertyRoutes);
app.use("/api/bookmarks", bookmarkRoutes);
app.use("/api/upload", uploadRoutes); 

app.use("/api/blogs", blogRoutes);
app.use("/api/blog-bookmarks", blogBookmarkRoutes); // blog

module.exports = app;
