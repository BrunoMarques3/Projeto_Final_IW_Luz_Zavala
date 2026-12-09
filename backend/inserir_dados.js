const db = require('./database');

const inserirDados = db.transaction(() => {
    const resultado = db
        .prepare('SELECT COUNT(*) AS total FROM categorias')
        .get();

    if (resultado.total > 0) {
        console.log('Já existem categorias; não foram adicionados dados.');
        return;
    }

    const inserirCategoria = db.prepare(
        'INSERT INTO categorias (nome) VALUES (?)'
    );
    const inserirTerapia = db.prepare(
        'INSERT INTO terapias (nome, categoria_id) VALUES (?, ?)'
    );

    const relaxamentoId =
        inserirCategoria.run('Relaxamento').lastInsertRowid;
    const bemEstarId =
        inserirCategoria.run('Bem-estar').lastInsertRowid;

    inserirTerapia.run('Massagem relaxante', relaxamentoId);
    inserirTerapia.run('Aromaterapia', bemEstarId);

    console.log('Inseridas 2 categorias e 2 terapias de teste.');
});

inserirDados();
db.close();