const db = require("../data/connection");

const cadastrar = (req, res) => {
    const { nome, fabricante, preco } = req.body;

    db.query(
        "INSERT INTO medicamentos (nome, fabricante, preco) VALUES (?, ?, ?)",
        [nome, fabricante, preco],
        (err) => {
            if (err) return res.status(500).send(err);
            res.status(201).send("Medicamento cadastrado!");
        }
    );
};

const listar = (req, res) => {
    db.query("SELECT * FROM medicamentos", (err, results) => {
        if (err) return res.status(500).send(err);
        res.status(200).send(results);
    });
};

const atualizar = (req, res) => {
    const { id } = req.params;
    const { nome, fabricante, preco } = req.body;

    db.query(
        "UPDATE medicamentos SET nome=?, fabricante=?, preco=? WHERE id=?",
        [nome, fabricante, preco, id],
        (err) => {
            if (err) return res.status(500).send(err);
            res.status(200).send("Medicamento atualizado!");
        }
    );
};

const apagar = (req, res) => {
    const { id } = req.params;

    db.query("DELETE FROM medicamentos WHERE id=?", [id], (err) => {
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
