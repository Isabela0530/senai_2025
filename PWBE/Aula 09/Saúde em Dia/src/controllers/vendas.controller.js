const db = require("../data/connection");

const registrar = (req, res) => {
    const { cliente_id, medicamento_id, quantidade, data } = req.body;

    db.query(
        "INSERT INTO vendas (cliente_id, medicamento_id, quantidade, data) VALUES (?, ?, ?, ?)",
        [cliente_id, medicamento_id, quantidade, data],
        (err) => {
            if (err) return res.status(500).send(err);
            res.status(201).send("Venda registrada!");
        }
    );
};

const listar = (req, res) => {
    db.query(
        "SELECT v.id, c.nome AS cliente, m.nome AS medicamento, v.quantidade, v.data FROM vendas v JOIN clientes c ON c.id = v.cliente_id JOIN medicamentos m ON m.id = v.medicamento_id",
        (err, results) => {
            if (err) return res.status(500).send(err);
            res.status(200).send(results);
        }
    );
};


const atualizar = (req, res) => {
    const { id } = req.params;
    const { cliente_id, medicamento_id, quantidade, data } = req.body;

    db.query(
        "UPDATE vendas SET cliente_id=?, medicamento_id=?, quantidade=?, data=? WHERE id=?",
        [cliente_id, medicamento_id, quantidade, data, id],
        (err) => {
            if (err) return res.status(500).send(err);
            res.status(200).send("Venda atualizada!");
        }
    );
};


const apagar = (req, res) => {
    const { id } = req.params;

    db.query("DELETE FROM vendas WHERE id=?", [id], (err) => {
        if (err) return res.status(500).send(err);
        res.status(204).end();
    });
};

module.exports = {
    registrar,
    listar,
    atualizar,
    apagar
};
