import { Router } from "express";
import { listUsers, register, login, update, remove } from "../controllers/userController.js";
import { verifyToken } from "../middlewares/auth.js";

const router = Router();

// --- Rotas Públicas ---
router.post("/register", register);
router.post("/login", login);

// --- Rotas Privadas ---
router.get("/", verifyToken, listUsers); 
router.put("/:id", verifyToken, update);
router.delete("/:id", verifyToken, remove);

export default router;