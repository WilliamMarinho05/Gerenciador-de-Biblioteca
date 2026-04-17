const express = require('express');
const router = express.Router();

const db = require('../database');

router.get('/:cpf', (req, res) =>{
    try{
        const {cpf} = req.params;
        const comand = db.prepare('select * from usuarios where cpf = ?')
        const users = comand.get(cpf)

        res.status(200).json(users)

    } catch (erro){
        res.status(500).json({erro: 'Erro ao buscar por cpf'})
    }
})




router.post('/', (req, res) => {
    try{
        const {nome, cpf, telefone, email} = req.body;
        const comand = db.prepare('insert into usuarios (nome, cpf, telefone, email) values (?, ?, ?, ?)');
        const user = comand.run(nome, cpf, telefone, email);

        if(user.changes === 0){
            return res.status(400).json({erro: 'Não foi possível adicionar'});
        }

        res.status(201).json({mensagem: 'user foi adicionado'});

    } catch (erro) {
        res.status(500).json({erro: 'Erro ao tentar adicionar'});
    }

})


router.delete('/:id', (req, res) => {
    try{
        const {id} = req.params;

        const comand = db.prepare('delete from usuarios where id_usuario = ?');
        const users = comand.run(id);

        if(users.changes === 0){
            return res.status(404).json({erro: 'Esse user não foi encontrado'});
        }

        res.status(200).json({mensagem: 'user foi excluído'});

    } catch (erro) {
        res.status(500).json({erro: 'Erro ao tentar excluir'});
    }
})

module.exports = router;