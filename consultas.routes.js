const express = require('express');
const consultasController = require("../controllers/consultas.controllers");
const validate = require("../middlewares/auth");
const { validaAdmin, validaAdmin_Atend, validaMed } = require("../middlewares/validaUser");

const consultasRoutes = express.Router();

consultasRoutes.post('/consultas', validate, validaAdmin_Atend, consultasController.agendarConsulta);
consultasRoutes.put('/consultas/:id', validate, validaAdmin, consultasController.atualizarConsulta);
consultasRoutes.get('/consultas', validate, validaAdmin_Atend, consultasController.listarConsultas);
consultasRoutes.get('/consultas/minhas', validate, validaMed, consultasController.minhasConsultas);
consultasRoutes.get('/consultas/:id', validate, validaAdmin_Atend, consultasController.buscarConsulta);
consultasRoutes.patch('/consultas/:id/status', validate, validaMed, consultasController.atualizarStatus);

module.exports = consultasRoutes;
