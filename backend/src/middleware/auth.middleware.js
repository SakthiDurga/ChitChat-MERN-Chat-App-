import jwt from 'jsonwebtoken';
import User from "../models/User.js";
import { ENV } from "../lib/env.js"
import rateLimit from 'express-rate-limit';

export const protectRoute = async (req, res, next) => {
    try {
        const token = req.cookies?.jwt;
        if (!token) return res.status(401).json({ message: "Not Authorized - No token provided" });
        const decoded = jwt.verify(token, ENV.JWT_SECRET);
        if (!decoded) return res.status(401).json({ message: "Not Authorized - Invalid token" });
        const user = await User.findById(decoded.userId).select("-password");
        if (!user) return res.status(404).json({ message: "User not found" });
        req.user = user;
        next();
    } catch (error) {
        console.log("Error in protectRoute middleware: ", error);
        return res.status(500).json({ message: "Internal server error" });
    }
};

export const loginLimit = rateLimit({
    windowMs: 5 * 60 * 1000, // 5 minutes
    max: 5, // limit to 5 attempts
    message: 'Too many login attempts. Try again in 5 minutes.'
});