const express = require("express");
const cors = require("cors");

const ClientesRoutes = require("./src/routers/clientes.routes");
const MedicamentosRoutes = require("./src/routers/medicamentos.routes");
const VendasRoutes = require("./src/routers/vendas.routes");

const app = express();

app.use(cors());
app.use(express.json());

app.use(ClientesRoutes);
app.use(MedicamentosRoutes);
app.use(VendasRoutes);



app.listen(3000, () => console.log("Servidor rodando na porta 3000!"));
