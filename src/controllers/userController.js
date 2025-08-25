// backend/src/controllers/userController.js

import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import {
  getUsers,
  getUserByEmail,
  createUser,
  updateUser,
  deleteUser,
} from "../models/userModel.js";

export async function listUsers(req, res) {
  const { page = 1, limit = 10, q = "" } = req.query;
  try {
    const data = await getUsers({
      page: Number(page),
      limit: Number(limit),
      q: String(q),
    });
    res.json(data);
  } catch (e) {
    console.error("Erro ao listar usuários:", e);
    res.status(500).json({ error: "Erro interno do servidor" });
  }
}

export async function register(req, res) {
  try {
    const { nome, email, senha } = req.body;
    if (!nome || !email || !senha)
      return res
        .status(400)
        .json({ error: "Campos obrigatórios: nome, email, senha" });

    const exists = await getUserByEmail(email);
    if (exists) return res.status(409).json({ error: "Email já cadastrado" });

    const hash = await bcrypt.hash(senha, 10);
    const id = await createUser({ nome, email, senha: hash });
    res.status(201).json({ id, nome, email });
  } catch (e) {
    console.error("Erro ao registar usuário:", e);
    res.status(500).json({ error: "Erro ao criar usuário" });
  }
}

export async function login(req, res) {
  try {
    const { email, senha } = req.body;
    if (!email || !senha)
      return res.status(400).json({ error: "Email e senha são obrigatórios" });

    const user = await getUserByEmail(email);
    if (!user) return res.status(401).json({ error: "Credenciais inválidas" });

    const ok = await bcrypt.compare(senha, user.senha);
    if (!ok) return res.status(401).json({ error: "Credenciais inválidas" });

    const token = jwt.sign({ id: user.id, email: user.email }, process.env.JWT_SECRET, { expiresIn: "1h" });
    res.json({ token });
  } catch (e) {
    console.error("Erro no login:", e);
    res.status(500).json({ error: "Erro interno do servidor" });
  }
}

export async function update(req, res) {
  try {
    const { id } = req.params;
    const { nome, email } = req.body;
    if (!nome || !email)
      return res.status(400).json({ error: "Campos obrigatórios: nome, email" });

    await updateUser(id, { nome, email });
    res.json({ message: "Usuário atualizado" });
  } catch (e) {
    console.error("Erro ao atualizar usuário:", e);
    res.status(500).json({ error: "Erro interno do servidor" });
  }
}


export async function remove(req, res) {
  try {
    const { id } = req.params;
    await deleteUser(id);
    res.json({ message: "Usuário deletado" });
  } catch (e) {
    console.error("Erro ao remover usuário:", e);
    res.status(500).json({ error: "Erro interno do servidor" });
  }
}