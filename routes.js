const express = require('express');
const route = express.Router();
const homeConstroller = require('./src/controllers/homeController');
const contatoController = require('./src/controllers/contatoController');


// Rotas da home
route.get('/', homeConstroller.paginaInicial);
route.post('/', homeConstroller.trataPost);

// Rotas de contato
route.get('/contato', contatoController.paginaInicial);



module.exports = route;