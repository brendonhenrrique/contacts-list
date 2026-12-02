const { type } = require('os');
const path = require('path'); // CommonJS - padrão do node

module.exports = {
    mode: 'production', // modo
    entry: './frontend/main.js', // arquivo de entrada
    output: {
        path: path.resolve(__dirname, 'public', 'assets', 'js'), // pendindo para o node resolver e achar o arquivo js, passando o nome das pastas para ele
        filename: 'bundle.js' // o arquivo final
    },
    module: {
        rules: [{
            exclude: /node_modules/,
            type: 'javascript/auto',
            test: /\.js$/,
            use: {
                loader: 'babel-loader',
                options: {
                    sourceType: 'module',
                    presets: ['@babel/preset-env']
                }
            }
        }, {
            test: /\.css$/,
            use: ['style-loader', 'css-loader']
        }]
    },
    devtool: 'source-map' // faz um mapeamento para ver no navegador
};