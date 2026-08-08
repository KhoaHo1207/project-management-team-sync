import express, { type Express } from "express";
import cookieParser from "cookie-parser";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import { corsOptions } from "@/utils/helper.js";

const app: Express = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(helmet());
app.use(morgan("dev"));
app.use(cors(corsOptions(process.env.CORS_ORIGINS || "")));

app.get("/health", (_req, res) => {
  res.send("Server is running");
});

export default app;
