const express = require('express');
const loginController = require('../controllers/login.controllers');
const validate = require('../middlewares/auth');
const { validaAdmin, validaAdmin_Atend } = require("../middlewares/validaUser");

const loginRoutes = express.Router();


loginRoutes.post('/login', loginController.Login);
loginRoutes.post('/register', loginController.cadastrarUsuario);
loginRoutes.get('/validate', validate);
loginRoutes.get('/listar', validate, validaAdmin, loginController.listarUsuarios);

module.exports = loginRoutes;
