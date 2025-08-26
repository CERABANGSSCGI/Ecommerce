import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cors from "cors";
import authRoutes from "./routes/authRoutes.js";
import cookieParser from "cookie-parser";
import productRoutes from "./routes/productRoutes.js";
import cartRoutes from "./routes/cartRoutes.js";
import path from "path";
import { fileURLToPath } from "url";
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config();

const app = express();

app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);

app.use(express.json());
app.use(cookieParser());
app.use(express.static(path.resolve(__dirname, "./Client/dist")));

app.use("/api/auth", authRoutes);
// app.use("/api/create/admin", authRoutes);

app.use("/api/product", productRoutes);

app.use("/api/cart", cartRoutes);

app.get("/*splat", (req, res) => {
  res.sendFile(path.resolve(__dirname, "./Client/dist", "index.html"));
});

const PORT = process.env.PORT || 5100;

mongoose
  .connect(process.env.MONGO_URL)
  .then(() => {
    console.log("Connected to MongoDB");
    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
  })
  .catch((err) => console.log("Mongo connection error:", err));
