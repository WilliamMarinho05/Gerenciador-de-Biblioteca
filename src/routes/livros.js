const express = require('express');
const router = express.Router();
const db = require('../database');

router.get('/', (req, res) => {
    try {
        const livros = db.prepare('SELECT * FROM livros').all();
        res.status(200).json(livros);
    } catch (erro) {
        res.status(500).json({ erro: 'Erro ao buscar todos os livros' });
    }
});

router.get('/busca/:nome', (req, res) => {
    try {
        const { nome } = req.params;
        // Usamos LIKE com % para buscar partes do texto
        const comand = db.prepare('SELECT * FROM livros WHERE nome LIKE ?');
        const livros = comand.all(`%${nome}%`); 
        res.status(200).json(livros);
    } catch (erro) {
        res.status(500).json({ erro: 'Erro ao buscar por nome' });
    }
});

router.get('/estoque/quantidade', (req, res) => {
    try {
        const query = `
            SELECT nome, num_edicao, COUNT(*) as quantidade 
            FROM livros 
            GROUP BY nome, num_edicao
        `;
        const estoque = db.prepare(query).all();
        res.status(200).json(estoque);
    } catch (erro) {
        res.status(500).json({ erro: 'Erro ao calcular estoque' });
    }
});

router.put('/:id', (req, res) => {
    try {
        const { id } = req.params;
        const { nome, autores, data_publicacao, qtd_paginas, num_edicao, categoria, status } = req.body;
        const resultado = db.prepare('UPDATE livros SET nome = ?, autores = ?, data_publicacao = ?, qtd_paginas = ?, num_edicao = ?, categoria = ?, status = ? WHERE id_livro = ?')
                            .run(nome, autores, data_publicacao, qtd_paginas, num_edicao, categoria, status, id);
        
        if (resultado.changes === 0) return res.status(404).json({ erro: 'Livro não encontrado' });
        res.status(200).json({ mensagem: 'Livro atualizado' });
    } catch (erro) {
        res.status(500).json({ erro: 'Erro ao atualizar' });
    }
});

router.delete('/:id', (req, res) => {
    try {
        const { id } = req.params;
        const resultado = db.prepare('DELETE FROM livros WHERE id_livro = ?').run(id);
        if (resultado.changes === 0) return res.status(404).json({ erro: 'Livro não encontrado' });
        res.status(200).json({ mensagem: 'Livro excluído' });
    } catch (erro) {
        res.status(500).json({ erro: 'Erro ao excluir' });
    }
});

router.post('/', (req, res) => {
    try {
        const { nome, autores, data_publicacao, qtd_paginas, num_edicao, categoria, status } = req.body;
        const resultado = db.prepare('INSERT INTO livros (nome, autores, data_publicacao, qtd_paginas, num_edicao, categoria, status) VALUES (?, ?, ?, ?, ?, ?, ?)')
                            .run(nome, autores, data_publicacao, qtd_paginas, num_edicao, categoria, status);
        res.status(201).json({ mensagem: 'Livro adicionado', id: resultado.lastInsertRowid });
    } catch (erro) {
        res.status(500).json({ erro: 'Erro ao adicionar' });
    }
});

module.exports = router;