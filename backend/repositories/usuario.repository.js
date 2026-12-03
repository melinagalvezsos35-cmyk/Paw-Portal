const pool = require('../config/db');

const findByEmail = async (email) => {
  const [rows] = await pool.query('SELECT id, nombre, email, rol FROM Usuarios WHERE email = ?', [email]);
  return rows[0] || null;
};

const findByCredentials = async (email, password_hash) => {
  const [rows] = await pool.query(
    'SELECT id, nombre, email, rol FROM Usuarios WHERE email = ? AND password_hash = ?',
    [email, password_hash]
  );
  return rows[0] || null;
};

const create = async ({ nombre, email, password_hash, rol }) => {
  const rolFinal = rol || 'veterinario';
  const [result] = await pool.query(
    'INSERT INTO Usuarios (nombre, email, password_hash, rol) VALUES (?, ?, ?, ?)',
    [nombre, email, password_hash, rolFinal]
  );
  return { id: result.insertId, nombre, email, rol: rolFinal };
};

module.exports = { findByEmail, findByCredentials, create };