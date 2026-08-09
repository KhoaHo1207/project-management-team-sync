import express, { type Express } from "express";
import cookieParser from "cookie-parser";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import { corsOptions } from "@/utils/cors.js";
import { env } from "@/config/env.config.js";
import connectDB from "@/config/database.config.js";

const app: Express = express();

//connectDB
connectDB();

//middlewares
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(helmet());
app.use(morgan("dev"));
app.use(cors(corsOptions(env.CORS_DEV_ORIGIN || "")));

//health route
app.get("/health", (_req, res) => {
  res.send("Server is running");
});

//routes

export default app;
