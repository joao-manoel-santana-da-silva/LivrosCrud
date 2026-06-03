import db from '../config/database.js';

export const listar = async (req, res) => {
  try {
    const [rows] = await db.query('SELECT * FROM dsw_crud.livros ORDER BY id DESC');
    res.json(rows);
  } catch (error) {
    res.status(500).json({ erro: error.message });
  }
};

export const buscarPorId = async (req, res) => {
  try {
    const { id } = req.params;
    const [rows] = await db.query('SELECT * FROM dsw_crud.livros WHERE id = ?', [id]);

    if (rows.length === 0) {
      return res.status(404).json({ erro: 'Livro não encontrado' });
    }

    res.json(rows);
  } catch (error) {
    res.status(500).json({ erro: error.message });
  }
};

export const criar = async (req, res) => {
  try {
    const { titulo, preco, estoque, categoria } = req.body;

    if (!titulo || preco == null) {
      return res.status(400).json({ erro: 'Título e preço são obrigatórios' });
    }

    const [result] = await db.query(
      'INSERT INTO dsw_crud.livros (titulo, preco, estoque, categoria) VALUES (?, ?, ?, ?)',
      [titulo, preco, estoque ?? 0, categoria ?? null]
    );

    res.status(201).json({
      id: result.insertId,
      titulo,
      preco,
      estoque: estoque ?? 0,
      categoria: categoria ?? null
    });
  } catch (error) {
    res.status(500).json({ erro: error.message });
  }
};

export const atualizar = async (req, res) => {
  try {
    const { id } = req.params;
    const { titulo, preco, estoque, categoria } = req.body;

    const [result] = await db.query(
      'UPDATE dsw_crud.livros SET titulo = ?, preco = ?, estoque = ?, categoria = ? WHERE id = ?',
      [titulo, preco, estoque, categoria, id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ erro: 'Livro não encontrado' });
    }

    res.json({ id: Number(id), titulo, preco, estoque, categoria });
  } catch (error) {
    res.status(500).json({ erro: error.message });
  }
};

export const deletar = async (req, res) => {
  try {
    const { id } = req.params;
    const [result] = await db.query('DELETE FROM dsw_crud.livros WHERE id = ?', [id]);

    if (result.affectedRows === 0) {
      return res.status(404).json({ erro: 'Livro não encontrado' });
    }

    res.json({ mensagem: 'Livro removido com sucesso' });
  } catch (error) {
    res.status(500).json({ erro: error.message });
  }
};
