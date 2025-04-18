const jwt = require("jsonwebtoken");

const verifyToken = (req, res, next) => {
    try {
      const authHeader = req.headers["authorization"];
      if (!authHeader) {
        return res.status(401).json({ message: "Access Denied. No token provided." });
      }
  
      const parts = authHeader?.split(" ");
      if (!parts || parts.length !== 2 || parts[0] !== "Bearer") {
        return res.status(401).json({ message: "Invalid token format." });
      }
  
      const token = parts[1];
      jwt.verify(token, process.env.JWT_SECRET, (err, decoded) => {
        if (err) return res.status(401).json({ message: "Invalid token." });
        req.user = decoded;
        next();
      });
    } catch (err) {
      console.error("verifyToken error:", err);
      return res.status(500).json({ message: "Server error in token verification." });
    }
  };
  

const verifyAdmin = (req, res, next) => {
    verifyToken(req, res, () => {
        if (!req.user || req.user.role !== "admin") {
            return res.status(403).json({ message: "Access Denied. Admins only." });
        }
        next();
    });
};

module.exports = { verifyToken, verifyAdmin };