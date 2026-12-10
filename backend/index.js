const express = require('express');
const db = require('./database'); // antigo : require('./database');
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
//Acesso a consulta de terapias com a sua respetiva categoria
app.get('/api/terapias', (req, res) => {
    const terapias = db.prepare(`
    SELECT
      terapias.id,
      terapias.nome,
      categorias.nome AS categoria
    FROM terapias
    JOIN categorias
      ON terapias.categoria_id = categorias.id
    ORDER BY terapias.id
  `).all();

    res.json(terapias);
});


//mensagem apresentada na consola ao fazer npm start
app.listen(PORT, () => {
    console.log(`Servidor iniciado em http://localhost:${PORT}`);
});