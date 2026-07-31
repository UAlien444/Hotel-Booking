import express from "express";
import connectDB from "./config/db";
import { clerkMiddleware } from "@clerk/express";
import clerkWebhook from "./controllers/clerkWebhooks";

const app = express();

connectDB();

app.use(express.json());

app.use(clerkMiddleware());

// For Clerk

app.use("/api/webhooks", clerkWebhook);

app.get("/", (req, res) => {
  res.send("API IS WORKING . . . ");
});

const port = process.env.PORT || 3000;

app.listen(port, () => {
  console.log("Listening To Port " + port);
});
