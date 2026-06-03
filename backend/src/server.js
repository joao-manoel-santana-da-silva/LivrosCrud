import express from 'express';
import cors from 'cors';
import livroRoutes from './routes/livroRoutes.js';
import db from './config/database.js';

const app = express();

// MIDDLEWARES
app.use(cors());
app.use(express.json());

// ROTAS (Mantém /produtos mapeado para o fetch do script.js não quebrar)
app.use('/produtos', livroRoutes);

// FUNÇÃO AUTOMÁTICA PARA CRIAR O BANCO E AS TABELAS
async function inicializarBanco() {
  try {
    console.log('Verificando e estruturando o banco de dados...');
    
    await db.query('CREATE DATABASE IF NOT EXISTS dsw_crud;');
    
    await db.query(`
      CREATE TABLE IF NOT EXISTS dsw_crud.livros (
        id INT AUTO_INCREMENT PRIMARY KEY,
        titulo VARCHAR(150) NOT NULL,
        preco DECIMAL(10,2) NOT NULL,
        estoque INT NOT NULL DEFAULT 0,
        categoria VARCHAR(50),
        criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);

    const [rows] = await db.query('SELECT COUNT(*) as total FROM dsw_crud.livros');
    if (rows.total === 0) {
      await db.query(`
        INSERT INTO dsw_crud.livros (titulo, preco, estoque, categoria) VALUES
        ('O Senhor dos Anéis', 59.90, 15, 'Fantasia'),
        ('Dom Casmurro', 19.90, 30, 'Literatura Brasileira'),
        ('O Iluminado', 45.00, 8, 'Terror'),
        ('1984', 34.90, 22, 'Ficção Científica');
      `);
      console.log('Dados de teste de livros inseridos com sucesso!');
    }
    
    console.log('Banco de dados pronto para uso!');
  } catch (error) {
    console.error('Erro ao inicializar o banco de dados:', error.message);
  }
}

// INICIAR O SERVIDOR
const PORT = 3000;
app.listen(PORT, async () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
  await inicializarBanco();
});
