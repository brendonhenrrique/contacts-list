const express = require('express');
const route = express.Router();

const homeConstroller = require('./src/controllers/homeController');
const loginController = require('./src/controllers/loginController');

// Rotas da home
route.get('/', homeConstroller.index);

// Rotas de login
route.get('/login/index', loginController.index)

module.exports = route;