const express = require('express');

const app = express();
const PORT = 3000;

app.get('/api/health', (req, res) => {
    res.json({
        status: 'ok',
        message: 'API Luz de la Rosa está ativa'
    });
});

app.listen(PORT, () => {
    console.log(`Servidor iniciado em http://localhost:${PORT}`);
});