const express = require("express"); //Importa um módulo
const cors = require("cors");

clientesRoutes = require("./src/routes/clientes.routes");

const app = express();

app.use(express.json()); //Habilita comunicação via JSON
app.use(cors()); //Habilita requisição local

//Importar as Rotas configuradas
app.use(clientesRoutes);

app.listen(3000, () => {
    console.log("Servidor online na porta 3000");
});
