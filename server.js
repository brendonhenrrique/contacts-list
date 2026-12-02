require('dotenv').config();

const express = require('express');
const app = express();
const mongoose = require('mongoose');

mongoose.connect(process.env.MONGODB_URI)
    .then(() => {        
        app.emit('pronto');
    })
    .catch(e => console.log(e));

const session = require('express-session');
const { MongoStore } = require('connect-mongo');
const flash = require('connect-flash');

const routes = require('./routes');
const path = require('path');
const helmet = require('helmet');
const csrf = require('csurf');
const { middlewareGlobal, checkCsrfError, csrfMiddleware } = require('./src/middlewares/middleware')

app.use(helmet());
// 1. Faz o Express entender dados enviados por formulários HTML (<form>)
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static(path.resolve(__dirname, 'public')));

// Configuração das opções da sessão
const sessionOptions = session({
    secret: 'texto-secreto-aleatorio-da-sua-aplicacao', // Assina o cookie para evitar adulteração
    store: MongoStore.create({ mongoUrl: process.env.MONGODB_URI }), // Salva no MongoDB Atlas
    resave: false,
    saveUninitialized: false,
    cookie: {
        maxAge: 1000 * 60 * 60 * 24 * 7, // Tempo de vida do cookie: 7 dias em milissegundos
        httpOnly: true // Impede que scripts JS no navegador acessem o cookie (segurança contra XSS)
    }
});

// Ativa os middlewares ANTES de app.use(routes)
app.use(sessionOptions);
app.use(flash());

app.set('views', path.resolve(__dirname, 'src', 'views'));
app.set('view engine', 'ejs');

app.use(csrf());
// Nossos próprios middlewares
app.use(middlewareGlobal);
app.use(checkCsrfError);
app.use(csrfMiddleware);
app.use(routes);

app.on('pronto', () => {
    app.listen(3000, () => {
        console.log('Acessar http://localhost:3000');
        console.log('Servidor executando na porta 3000');
    });
});
