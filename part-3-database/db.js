const fs = require('fs');
const path = require('path');

const DB_PATH = path.join(__dirname, 'data', 'db.json');

function readDB() {
  const raw = fs.readFileSync(DB_PATH, 'utf-8');
  return JSON.parse(raw);
}

function writeDB(data) {
  fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2), 'utf-8');
}

function getCollection(name) {
  const db = readDB();
  return db[name] || [];
}

function setCollection(name, items) {
  const db = readDB();
  db[name] = items;
  writeDB(db);
  return items;
}

function generateId(prefix = 'id') {
  return `${prefix}_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
}

module.exports = {
  DB_PATH,
  readDB,
  writeDB,
  getCollection,
  setCollection,
  generateId,
};
