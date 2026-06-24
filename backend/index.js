import express from "express";
import dotenv from "dotenv";
dotenv.config();
import mongoose from "mongoose";
import userRouter from "./routers/user.router.js";
import cookieParser from "cookie-parser";
import cors from "cors";
const port = process.env.PORT || 3000;
const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

app.use(
  cors({
    origin: process.env.BASE_URL,
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  }),
);
app.get("/", (req, res) => {
  res.send("Hello World");
});

// database
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("mongodb connected"))
  .catch((err) => {
    console.log("mongodb not connected");
    res.status(400).json({ message: "mongodb not connected" });
    process.exit(1);
  });
// router
app.use("/api/user", userRouter);

app.listen(port, () => {
  console.log(`server is running on ${port}`);
});
