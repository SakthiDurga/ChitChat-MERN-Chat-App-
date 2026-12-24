import rateLimit from "express-rate-limit"
export const limiter = rateLimit({
    windowMs: 59 * 60 * 1000, //59 minutes
    max: 100,
    message: "Too many requests. Try again later"
});