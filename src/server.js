import dotenv from "dotenv";
dotenv.config();

import express from "express";
import cors from "cors";
import userRoutes from "./routes/userRoutes.js";
import { connectDB } from "./config/db.js";

connectDB();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.get("/", (_req, res) => res.send("API OK"));
app.use("/usuarios", userRoutes);

app.listen(PORT, () => console.log(`Servidor rodando na porta ${PORT}`));
