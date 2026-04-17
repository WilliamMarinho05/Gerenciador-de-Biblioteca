const express = require('express');
const app = express();

app.use(express.json());

const rotasLivros = require('./src/routes/livros');
const rotasUsuarios = require('./src/routes/usuarios');
const rotasEmprestimos = require('./src/routes/emprestimos');

app.use('/livros', rotasLivros);
app.use('/usuarios', rotasUsuarios);
app.use('/emprestimos', rotasEmprestimos);

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
    console.log("Banco de dados SQLite pronto para uso.");
});