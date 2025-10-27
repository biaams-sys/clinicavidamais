const express = require('express');
const medicosController = require('../controllers/medicos.controllers');
const validate = require('../middlewares/auth');
const { validaAdmin, validaAdmin_Atend} = require('../middlewares/validaUser');

const medicosRoutes = express.Router();


medicosRoutes.post('/medicos', validate, validaAdmin, medicosController.cadastrarMedico);
medicosRoutes.get('/medicos', validate, validaAdmin_Atend, medicosController.listarMedicos);
medicosRoutes.get('/medicos/:id', validate, validaAdmin_Atend, medicosController.buscarMedicoPorId);
medicosRoutes.put('/medicos/:id', validate, validaAdmin, medicosController.atualizarMedico);

module.exports = medicosRoutes;
