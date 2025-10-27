require("dotenv").config();
const express = require('express');
const cors = require('cors');
const app = express();
const port = 3000;

const consultasroutes = require("./src/routes/consultas.routes");
const loginroutes = require("./src/routes/login.routes");
const medicosroutes = require("./src/routes/medicos.routes");
const pacientesroutes = require("./src/routes/pacientes.routes");

app.use(express.json());
app.use(cors());

app.use(consultasroutes);
app.use(loginroutes);
app.use(medicosroutes);
app.use(pacientesroutes);

app.listen(port, () => {
    console.log('Servidor online na ' + port);
})