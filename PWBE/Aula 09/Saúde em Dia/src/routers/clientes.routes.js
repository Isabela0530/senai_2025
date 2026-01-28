const express = require("express");
const router = express.Router();
const Cliente = require("../controllers/clientes.controller");

router.post("/clientes", Cliente.cadastrar);
router.get("/clientes", Cliente.listar);
router.put("/clientes/:id", Cliente.atualizar);
router.delete("/clientes/:id", Cliente.apagar);

module.exports = router;
