import * as SQLite from 'expo-sqlite';

const db = SQLite.openDatabaseSync('mydatabase.db');

export function initDB() {
  try {
    db.execSync(`
      CREATE TABLE IF NOT EXISTS contacts (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        phone TEXT,
        email TEXT
      );
    `);
  } catch (error) {
    console.error('Error al inicializar la base de datos:', error);
  }
}

export function getAllContacts(callback) {
  try {
    const result = db.getAllSync('SELECT * FROM contacts ORDER BY id DESC;');
    callback(result);
  } catch (error) {
    console.error('Error al obtener los contactos:', error);
    callback([]);
  }
}

export function addContact(name, phone, email, callback) {
  try {
    db.runSync('INSERT INTO contacts (name, phone, email) VALUES (?, ?, ?);', [name, phone, email]);
    callback && callback();
  } catch (error) {
    console.error('Error al agregar contacto:', error);
  }
}

export function updateContact(id, name, phone, email, callback) {
  try {
    db.runSync('UPDATE contacts SET name=?, phone=?, email=? WHERE id=?;', [name, phone, email, id]);
    callback && callback();
  } catch (error) {
    console.error('Error al actualizar contacto:', error);
  }
}

export function deleteContact(id, callback) {
  try {
    db.runSync('DELETE FROM contacts WHERE id=?;', [id]);
    callback && callback();
  } catch (error) {
    console.error('Error al eliminar contacto:', error);
  }
}
