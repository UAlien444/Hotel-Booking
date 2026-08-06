import express from "express";
import connectDB from "./config/db.js";
import { clerkMiddleware } from "@clerk/express";
import clerkWebhook from "./controllers/clerkWebhooks.js";

import dotenv from "dotenv";
import userRouter from "./routes/usersRoute.js";
import hotelRouter from "./routes/hotelsRoute.js";
import roomRouter from "./routes/roomsRoute.js";
import connectCloudinary from "./config/cloudinary.js";

import cors from "cors";

dotenv.config();

const app = express();

app.use(cors());

connectDB();

connectCloudinary();

app.use(express.json());

app.use(clerkMiddleware());

// For Clerk

app.use("/api/webhooks", clerkWebhook);

//Routes

app.use("/api/user", userRouter);
app.use("/api/hotel", hotelRouter);
app.use("/api/rooms", roomRouter);
app.use("/api/bookings", bookingsRoute);

app.get("/", (req, res) => {
  res.send("API IS WORKING . . . ");
});

console.log("PORT : ", process.env.PORT);

const port = process.env.PORT || 3000;

app.listen(port, () => {
  console.log("Listening To Port " + port);
});
