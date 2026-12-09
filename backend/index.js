const express = require('express');
require('./database');
const app = express();
//Porta que é iniciada no localhost
const PORT = 3000;

//Teste texto para apresentar no site com o caminho definido: /api/health(nome pode ser qualquer um)
app.get('/api/health', (req, res) => {
    res.json({
        status: 'ok',
        message: 'API Luz de la Rosa está ativa'
    });
});

//mensagem apresentada na consola ao fazer npm start
app.listen(PORT, () => {
    console.log(`Servidor iniciado em http://localhost:${PORT}`);
});