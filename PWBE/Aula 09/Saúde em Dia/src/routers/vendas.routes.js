const express = require("express");
const router = express.Router();
const Venda = require("../controllers/vendas.controller");

router.post("/vendas", Venda.registrar);
router.get("/vendas", Venda.listar);
router.put("/vendas/:id", Venda.atualizar);
router.delete("/vendas/:id", Venda.apagar);

module.exports = router;
