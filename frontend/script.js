const API = 'http://localhost:3000/produtos';

const form = document.getElementById('form-produto');
const inputId = document.getElementById('produto-id');
const inputNome = document.getElementById('nome');
const inputPreco = document.getElementById('preco');
const inputEstoque = document.getElementById('estoque');
const inputCategoria = document.getElementById('categoria');
const btnCancelar = document.getElementById('btn-cancelar');
const tbody = document.querySelector('#tabela-produtos tbody');

function criarCelula(texto) {
  const td = document.createElement('td');
  td.textContent = texto;
  return td;
}

function criarBotao(rotulo, classe, id) {
  const botao = document.createElement('button');
  botao.textContent = rotulo;
  botao.className = classe;
  botao.dataset.id = id;
  return botao;
}

// 1. LISTAR LIVROS
async function listarProdutos() {
  try {
    const resposta = await fetch(API);
    const livros = await resposta.json();

    tbody.replaceChildren();
    livros.forEach((l) => {
      const tr = document.createElement('tr');
      tr.append(
        criarCelula(l.id),
        criarCelula(l.titulo || l.nome),
        criarCelula(`R$ ${Number(l.preco).toFixed(2)}`),
        criarCelula(l.estoque),
        criarCelula(l.categoria ?? '')
      );

      const tdAcoes = document.createElement('td');
      tdAcoes.append(
        criarBotao('Editar', 'btn-editar', l.id),
        criarBotao('Excluir', 'btn-excluir', l.id),
      );
      tr.append(tdAcoes);

      tbody.append(tr);
    });
  } catch (error) {
    console.error('Erro ao listar livros:', error);
  }
}

// 2. SALVAR OU ATUALIZAR LIVRO
async function salvarProduto(evento) {
  evento.preventDefault();


  const dados = {
    titulo: inputNome.value, 
    preco: parseFloat(inputPreco.value),
    estoque: parseInt(inputEstoque.value, 10),
    categoria: inputCategoria.value
  };

  const id = inputId.value;

  try {
    if (id) {
      // Atualizando livro existente
      const resposta = await fetch(`${API}/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(dados),
      });
      
      if (resposta.ok) {
        alert(' Livro atualizado com sucesso!');
      }
    } else {
      // Criando livro novo
      const resposta = await fetch(API, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(dados),
      });
      
      if (resposta.ok) {
        alert(' Livro cadastrado com sucesso!');
      }
    }

    resetarFormulario();
    listarProdutos();
  } catch (error) {
    console.error('Erro ao salvar livro:', error);
    alert(' Erro ao salvar o livro. Verifique o console do backend.');
  }
}

// 3. EDITAR LIVRO (Carregar dados no formulário)
async function editarProduto(id) {
  try {
    const resposta = await fetch(`${API}/${id}`);
    const dadosLivro = await resposta.json();
    
    const livro = Array.isArray(dadosLivro) ? dadosLivro[0] : dadosLivro;

    if (!livro) return;

    inputId.value = livro.id;
    inputNome.value = livro.titulo || livro.nome;
    inputPreco.value = livro.preco;
    inputEstoque.value = livro.estoque;
    inputCategoria.value = livro.categoria ?? '';
    btnCancelar.hidden = false;
  } catch (error) {
    console.error('Erro ao carregar livro para edição:', error);
  }
}

// 4. EXCLUIR LIVRO
async function excluirProduto(id) {
  if (!confirm('Deseja excluir este livro do acervo?')) return;

  try {
    await fetch(`${API}/${id}`, { method: 'DELETE' });
    alert(' Livro removido do acervo!');
    listarProdutos();
  } catch (error) {
    console.error('Erro ao excluir livro:', error);
  }
}

// 5. RESETAR FORMULÁRIO
function resetarFormulario() {
  form.reset();
  inputId.value = '';
  inputEstoque.value = '0';
  inputCategoria.value = '';
  btnCancelar.hidden = true;
}

// OUVINTES DE EVENTOS
form.addEventListener('submit', salvarProduto);
btnCancelar.addEventListener('click', resetarFormulario);

tbody.addEventListener('click', (evento) => {
  const id = evento.target.dataset.id;
  if (!id) return;

  if (evento.target.classList.contains('btn-editar')) {
    editarProduto(id);
  } else if (evento.target.classList.contains('btn-excluir')) {
    excluirProduto(id);
  }
});

listarProdutos();
