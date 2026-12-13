import rateLimit from "express-rate-limit"
export const limiter = rateLimit({
    windowMs: 15 * 60 * 1000, //15 minutes
    max: 20,
    message: "Too many requests. Try again later"
});