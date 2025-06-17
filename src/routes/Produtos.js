import mongoose from 'mongoose';

const ProdutosSchema = new mongoose.Schema({
  nome: {
    type: String,
    required: true,
  },
  preco: {
    type: Number,
    required: true,
  },
  estoque: {
    type: Number,
    required: true,
  },
})

export default mongoose.model('Produtos', ProdutosSchema);
// Exportando o modelo Produto para ser utilizado em outras partes da aplicação