import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import errorMiddleware from "./middlewares/error.middleware.js";
import cookieParser from "cookie-parser";
import mongoose from "mongoose";
import router from "./routes/router.js";

dotenv.config();

const app = express();
app.use(express.json());
app.use(cookieParser());
const corsOptions = {
  credentials: true,
  origin: function (origin, callback) {
    if (!origin) return callback(null, true);
    if (origin === process.env.FRONTEND_URL) {
      callback(null, true);
    } else {
      callback(new Error("Not allowed by CORS"));
    }
  },
};
app.use(cors(corsOptions));

app.use(errorMiddleware);

app.use("/", router);

const start = async () => {
  try {
    mongoose.connect(process.env.DB_URL);
    app.listen(process.env.PORT, () => {
      console.log(`Application started on port ${process.env.PORT}`);
    });
  } catch (e) {
    console.log(e);
  }
};

start();
