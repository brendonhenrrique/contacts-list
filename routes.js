const express = require('express');
const route = express.Router();
const homeConstroller = require('./src/controllers/homeController');
const contatoController = require('./src/controllers/contatoController');

route.get('/', homeConstroller.paginaInicial);
route.post('/', homeConstroller.trataPost);

route.get('/contato', contatoController.paginaInicial);

module.exports = route;