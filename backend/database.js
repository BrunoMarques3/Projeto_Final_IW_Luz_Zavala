//Abre o SQLite e cria as tabelas
const path = require('node:path');
const Database = require('better-sqlite3');

const databasePath = path.join(__dirname, 'database.sqlite');
const db = new Database(databasePath);

db.pragma('foreign_keys = ON');

db.exec(`CREATE TABLE IF NOT EXISTS categorias (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    nome TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS terapias (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    nome TEXT NOT NULL,
    categoria_id INTEGER NOT NULL,
    FOREIGN KEY (categoria_id) REFERENCES categorias(id)
  );
`);

module.exports = db;