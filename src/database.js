const Database = require('better-sqlite3');
const db = new Database('database.db');

db.pragma('foreign_keys = ON');

db.exec(`
    CREATE TABLE IF NOT EXISTS livros (
        id_livro integer primary key autoincrement,
        nome text not null,
        autores text not null,
        data_publicacao text not null,
        qtd_paginas integer not null,
        num_edicao integer not null,
        categoria text not null check( categoria in ('ACADEMICO', 'INFANTIL', 'LITERATURA', 'AUTOBIOGRAFIA') ),
        status text not null check( status in ('DISPONIVEL', 'INDISPONIVEL'))
    )
`)


db.exec(`
        CREATE TABLE IF NOT EXISTS usuarios (
            id_usuario INTEGER PRIMARY KEY AUTOINCREMENT,
            nome text not null,
            cpf text not null unique,
            telefone text not null,
            email text not null unique
        )
    `)


db.exec(`
        CREATE TABLE IF NOT EXISTS emprestimos (
            id_emprestimo INTEGER primary key autoincrement,
            id_livro INTEGER not null,
            id_usuario INTEGER not null,
            data_emprestimo TEXT not null,
            data_vencimento TEXT not null,
            status TEXT not null check( status in ('ativo', 'atrasado', 'concluido') ),

            foreign KEY (id_livro) references livros(id_livro),
            Foreign key (id_usuario) references usuarios(id_usuario)
        )
    `);


console.log("Conexão com o Banco, OK!");
module.exports= db; 
