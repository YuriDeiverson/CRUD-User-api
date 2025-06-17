import express from "express";
import dotenv from "dotenv";
import mongoose from "mongoose";
import cors from "cors";


// Importando o modelo Produto
import Produtos from "./routes/Produtos.js";

dotenv.config();

const app = express();
const PORT = 3000;


// Middleware para analisar o corpo das requisições como JSON
app.use(cors());
app.use(express.json());


const connetDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB conectado com sucesso!");
  } catch (error) {
    console.error("Erro ao conectar ao MongoDB:", error);
    process.exit(1); // Encerra o processo se a conexão falhar
  }
};

connetDB();


// CREATE - Criar um novo produto
app.post("/produtos", async (req, res) => {

  try {
    const novoProduto = await Produtos.create(req.body);
   res.json(novoProduto);
  } catch (error) {
    res.json({error: error});
  }
 });


 // READ  - Listar todos os produtos
app.get("/produtos", async (req, res) => {
  try {
    const TodosProdutos = await Produtos.find();
    res.json(TodosProdutos);
  } catch (error) {
    res.json({error: error});
  }
});

//UPDATE - Atualizar um produto
app.put("/produtos/:id", async (req, res) => {
  try {
    const produtoAtualizado = await Produtos.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(produtoAtualizado);
  } catch (error) {
    res.json({error: error});
  }
});

// DELETE - Deletar um produto
app.delete("/produtos/:id", async (req, res) => {
  try {
    const produtoDeletado = await Produtos.findByIdAndDelete(req.params.id);
    res.json(produtoDeletado );
  } catch (error) {
    res.json({error: error ? "Erro ao deletar o produto" : error});
  }
});

app.listen(PORT, () => console.log(`Servidor está rodando na porta ${PORT}`));
