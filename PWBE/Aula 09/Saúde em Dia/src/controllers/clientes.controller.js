const db = require("../data/connection");

const cadastrar = (req, res) => {
    const { nome, cpf, telefone, endereco } = req.body;

    db.query(
        "INSERT INTO clientes (nome, cpf, telefone, endereco) VALUES (?, ?, ?, ?)",
        [nome, cpf, telefone, endereco],
        (err) => {
            if (err) return res.status(500).send(err);
            res.status(201).send("Cliente cadastrado!");
        }
    );
};

const listar = (req, res) => {
    db.query("SELECT * FROM clientes", (err, results) => {
        if (err) return res.status(500).send(err);
        res.status(200).send(results);
    });
};

const atualizar = (req, res) => {
    const { id } = req.params;
    const { nome, cpf, telefone, endereco } = req.body;

    db.query(
        "UPDATE clientes SET nome=?, cpf=?, telefone=?, endereco=? WHERE id=?",
        [nome, cpf, telefone, endereco, id],
        (err) => {
            if (err) return res.status(500).send(err);
            res.status(200).send("Cliente atualizado!");
        }
    );
};

const apagar = (req, res) => {
    const { id } = req.params;

    db.query("DELETE FROM clientes WHERE id=?", [id], (err) => {
        if (err) return res.status(500).send(err);
        res.status(204).end();
    });
};

module.exports = {
    cadastrar,
    listar,
    atualizar,
    apagar
};
