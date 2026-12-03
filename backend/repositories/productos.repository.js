const pool = require('../config/db');

const findAll = async () => {
  const [rows] = await pool.query('SELECT * FROM Productos ORDER BY nombre ASC');
  return rows;
};

const findById = async (id) => {
  const [rows] = await pool.query('SELECT * FROM Productos WHERE id = ?', [id]);
  return rows[0] || null;
};

const create = async ({ nombre, categoria, precio_venta, stock }) => {
  const [result] = await pool.query(
    'INSERT INTO Productos (nombre, categoria, precio_venta, stock) VALUES (?, ?, ?, ?)',
    [nombre, categoria, precio_venta, stock]
  );
  return { id: result.insertId, nombre, categoria, precio_venta, stock };
};

const updateStock = async (id, stock) => {
  const [result] = await pool.query('UPDATE Productos SET stock = ? WHERE id = ?', [stock, id]);
  return result.affectedRows > 0;
};

module.exports = { findAll, findById, create, updateStock };