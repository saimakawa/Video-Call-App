import express from "express";
import dotenv from "dotenv";
import cors from "cors";
// import coockieParser from "cookie-parser";
import dbConnect from "./db/dbConnect.js";
import cookieParser from "cookie-parser";
dotenv.config();
const app = express();
const PORT = process.env.PORT || 3000;
const allowedOrigins = [""];
app.use(
  cors({
    origin: function (origin, callback) {
      if (!origin || allowedOrigins.includes(origin)) {
        callback(null, true);
      } else {
        callback(new Error("Not allowed by CORS"));
      }
    },
    credentials: true,
    methods: ["GET", "POST", "DELETE"],
  })
);
app.use(express.json());
app.use(cookieParser());

app.get("/", (req, res) => {
  res.json("Server Working");
});

// (async () => {
//   try {

app.listen(PORT, async () => {
  await dbConnect();
  console.log(`Server is running on port ${PORT}`);
});
//   } catch (err) {
//     console.log("Failed to connect to the database:", err);
//     process.exit(1);
//   }
// })();
