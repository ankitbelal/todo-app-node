import "reflect-metadata";
import express from "express";
import bodyParser from "body-parser";
import cookieParser from "cookie-parser";
import { AppDataSource } from "./data-source.js";
import authRoutes from "./routes/authRoutes.js";
import todoRoutes from "./routes/todoRoutes.js";

const app = express();
app.use(bodyParser.json());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Parse cookies (if needed)
app.use(cookieParser());

AppDataSource.initialize()
  .then(() => {
    console.log("database connected");
    app.use("/auth", authRoutes);
    app.use("/todos", todoRoutes);
    app.listen(3000, () => {
      console.log("server running on port 3000");
    });
  })
  .catch((err) => {
    console.error("error during db connection");
  });
