import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { User } from "../models/userModel.js";

export async function register(req, res) {
  try {
    const { nome, email, senha } = req.body;
    if (!nome || !email || !senha)
      return res.status(400).json({ error: "Campos obrigatórios" });

    const exists = await User.findOne({ email });
    if (exists) return res.status(409).json({ error: "Email já cadastrado" });

    const hash = await bcrypt.hash(senha, 10);
    const user = await User.create({ nome, email, senha: hash });
    res.status(201).json({ id: user._id, nome: user.nome, email: user.email });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Erro ao criar usuário" });
  }
}

export async function login(req, res) {
  try {
    const { email, senha } = req.body;
    if (!email || !senha)
      return res.status(400).json({ error: "Email e senha são obrigatórios" });

    const user = await User.findOne({ email });
    if (!user) return res.status(401).json({ error: "Credenciais inválidas" });

    const ok = await bcrypt.compare(senha, user.senha);
    if (!ok) return res.status(401).json({ error: "Credenciais inválidas" });

    const token = jwt.sign({ id: user._id, email: user.email }, process.env.JWT_SECRET, { expiresIn: "1h" });
    res.json({ token });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Erro interno do servidor" });
  }
}

export async function listUsers(req, res) {
  const { page = 1, limit = 10, q = "" } = req.query;
  try {
    const filter = q ? { nome: { $regex: q, $options: "i" } } : {};
    const total = await User.countDocuments(filter);
    const users = await User.find(filter)
      .sort({ _id: -1 })
      .skip((page - 1) * limit)
      .limit(Number(limit));
    res.json({ data: users, total });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Erro interno do servidor" });
  }
}

export async function update(req, res) {
  const { id } = req.params;
  const { nome, email } = req.body;
  try {
    await User.findByIdAndUpdate(id, { nome, email });
    res.json({ message: "Usuário atualizado" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Erro ao atualizar usuário" });
  }
}

export async function remove(req, res) {
  const { id } = req.params;
  try {
    await User.findByIdAndDelete(id);
    res.json({ message: "Usuário deletado" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Erro ao remover usuário" });
  }
}
