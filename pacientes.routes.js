const express = require('express');
const pacientesController = require("../controllers/pacientes.controllers");
const validate = require("../middlewares/auth");
const { validaAdmin, validaAdmin_Atend } = require("../middlewares/validaUser");

const pacientesRoutes = express.Router();

pacientesRoutes.post('/pacientes', validate, validaAdmin_Atend, pacientesController.cadastrarPaciente);
pacientesRoutes.put('/pacientes/:id', validate, validaAdmin_Atend, pacientesController.atualizarPaciente);
pacientesRoutes.get('/pacientes', validate, validaAdmin_Atend, pacientesController.listarPacientes);
pacientesRoutes.get('/pacientes/:id', validate, validaAdmin_Atend, pacientesController.buscarPacientePorId);
pacientesRoutes.delete('/pacientes/:id', validate, validaAdmin, pacientesController.deletarPaciente);

module.exports = pacientesRoutes;

