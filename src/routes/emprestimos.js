const express = require('express');
const router = express.Router();
const db = require('../database');

router.get('/', (req, res) => {
    try {
        const comand = db.prepare('SELECT * FROM emprestimos ORDER BY data_emprestimo DESC');
        const emprest = comand.all();
        res.status(200).json(emprest);
    } catch (erro) {
        res.status(500).json({ erro: 'Erro ao buscar todos os emprestimos' });
    }
});

router.get('/usuario/:id_usuario', (req, res) => {
    try {
        const { id_usuario } = req.params;
        const comand = db.prepare('SELECT * FROM emprestimos WHERE id_usuario = ?');
        const emprest = comand.all(); // .all() porque um usuário pode ter vários empréstimos

        res.status(200).json(emprest);
    } catch (erro) {
        res.status(500).json({ erro: 'Erro ao buscar por id de usuário' });
    }
});

router.get('/filtro/:status', (req, res) => {
    try {
        const { status } = req.params;
        const comand = db.prepare('SELECT * FROM emprestimos WHERE status = ?');
        const emprest = comand.all();

        res.status(200).json(emprest);
    } catch (erro) {
        res.status(500).json({ erro: 'Erro ao buscar por status' });
    }
});

router.post('/', (req, res) => {
    try {
        const { id_livro, id_usuario, data_emprestimo, data_vencimento, status } = req.body;
        const comand = db.prepare('INSERT INTO emprestimos (id_livro, id_usuario, data_emprestimo, data_vencimento, status) VALUES (?, ?, ?, ?, ?)');
        const resultado = comand.run(id_livro, id_usuario, data_emprestimo, data_vencimento, status);

        res.status(201).json({ mensagem: 'Emprestimo adicionado', id: resultado.lastInsertRowid });
    } catch (erro) {
        res.status(500).json({ erro: 'Erro ao tentar adicionar. Verifique se IDs de livro e usuário existem.' });
    }
});

router.put('/:id', (req, res) => {
    try {
        const { id } = req.params;
        const { id_livro, id_usuario, data_emprestimo, data_vencimento, status } = req.body;  

        const comand = db.prepare('UPDATE emprestimos SET id_livro = ?, id_usuario = ?, data_emprestimo = ?, data_vencimento = ?, status = ? WHERE id_emprestimo = ?');
        const resultado = comand.run(id_livro, id_usuario, data_emprestimo, data_vencimento, status, id);
        
        if (resultado.changes === 0) {
            return res.status(404).json({ erro: 'Esse emprestimo não existe' });
        }

        res.status(200).json({ mensagem: 'Emprestimo atualizado com sucesso' });
    } catch (erro) {
        res.status(500).json({ erro: 'Erro ao tentar atualizar o emprestimo' });
    }
});

module.exports = router;