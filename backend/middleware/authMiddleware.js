const jwt = require("jsonwebtoken");
// Import JWT library to verify tokens

module.exports = (req, res, next) => {
    // Middleware function executed before protected routes

    const authHeader = req.headers.authorization;
    // Get Authorization header from the request

    if (!authHeader) {
        // No Authorization header found
        return res.status(401).json({ message: "No token provided" });
    }

    const token = authHeader.split(" ")[1];
    // Extract the token part from "Bearer <token>"

    try {
        // Verify token using secret key
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        // Attach user ID to the request object
        req.userId = decoded.userId;

        // Allow request to continue to the next handler
        next();
    } catch (err) {
        // Token is invalid or expired
        res.status(401).json({ message: "Invalid token" });
    }
};
