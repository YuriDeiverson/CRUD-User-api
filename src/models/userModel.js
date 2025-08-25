// backend/src/models/userModel.js

import { db } from "../config/db.js";

export async function getUsers({ page = 1, limit = 10, q = "" }) {
  const offset = (page - 1) * limit;
  const like = `%${q}%`;

  // Query para obter o total de resultados (para paginação)
  const totalResult = await db.query(
    "SELECT COUNT(*) FROM usuarios WHERE nome ILIKE $1",
    [like]
  );
  const total = parseInt(totalResult.rows[0].count, 10);

  // Query para obter os dados da página atual
  const result = await db.query(
    "SELECT id, nome, email, data_criacao FROM usuarios WHERE nome ILIKE $1 ORDER BY id DESC LIMIT $2 OFFSET $3",
    [like, limit, offset]
  );

  return { data: result.rows, total };
}

export async function getUserByEmail(email) {
  const result = await db.query("SELECT * FROM usuarios WHERE email = $1", [
    email,
  ]);
  return result.rows[0];
}

export async function createUser({ nome, email, senha }) {
  // Usamos "RETURNING id" para obter o ID do novo utilizador em PostgreSQL
  const result = await db.query(
    "INSERT INTO usuarios (nome, email, senha) VALUES ($1, $2, $3) RETURNING id",
    [nome, email, senha]
  );
  return result.rows[0].id;
}

export async function updateUser(id, { nome, email }) {
  await db.query("UPDATE usuarios SET nome = $1, email = $2 WHERE id = $3", [
    nome,
    email,
    id,
  ]);
}

export async function deleteUser(id) {
  await db.query("DELETE FROM usuarios WHERE id = $1", [id]);
}
