import "dotenv/config";
import express from 'express';
import authRoutes from "./routes/auth.route.js";
import messageRoutes from "./routes/message.route.js";
import { connectDB } from './lib/db.js';
import cookieParser from 'cookie-parser';
import { limiter } from "./middleware/ratelimiter.js";
import cors from 'cors'
import { ENV } from "./lib/env.js";
import { app, server } from "./lib/socket.js";

const PORT = process.env.PORT || 5000;

app.use(express.json({ limit: "5mb" })); // under req.body. a middleware to get access to fields that the user sends
app.use(cors({ origin: ENV.CLIENT_URL, credentials: true }))
app.use(cookieParser());
app.use(limiter);

app.use('/api/auth', authRoutes)
app.use('/api/messages', messageRoutes)

connectDB().then(() => {
    server.listen(PORT, () => { console.log("Server running on port " + PORT) });
    console.log("SMTP USER:", JSON.stringify(process.env.EMAIL_USER));
    console.log("SMTP PASS LENGTH:", process.env.EMAIL_PASS?.length);
}).catch((e) => {
    console.error(e);
})