const express = require("express");
const router = express.Router();
const Med = require("../controllers/medicamentos.controller");

router.post("/medicamentos", Med.cadastrar);
router.get("/medicamentos", Med.listar);
router.put("/medicamentos/:id", Med.atualizar);
router.delete("/medicamentos/:id", Med.apagar);

module.exports = router;
