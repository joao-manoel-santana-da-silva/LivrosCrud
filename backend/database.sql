CREATE DATABASE IF NOT EXISTS dsw_crud;
USE dsw_crud;

DROP TABLE IF EXISTS produtos;
CREATE TABLE IF NOT EXISTS livros (
  id INT AUTO_INCREMENT PRIMARY KEY,
  titulo VARCHAR(150) NOT NULL,
  preco DECIMAL(10,2) NOT NULL,
  estoque INT NOT NULL DEFAULT 0,
  categoria VARCHAR(50),
  criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO livros (titulo, preco, estoque, categoria) VALUES
  ('O Senhor dos Anéis', 59.90, 15, 'Fantasia'),
  ('Dom Casmurro', 19.90, 30, 'Literatura Brasileira'),
  ('O Iluminado', 45.00, 8, 'Terror'),
  ('1984', 34.90, 22, 'Ficção Científica');
