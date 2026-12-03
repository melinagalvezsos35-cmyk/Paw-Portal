const pool = require('../config/db');

const findByUsuario = async (idUsuario) => {
  const [rows] = await pool.query('SELECT * FROM Mascotas WHERE id_usuario = ? ORDER BY id ASC', [idUsuario]);
  return rows;
};

const findByIdAndUsuario = async (id, idUsuario) => {
  const [rows] = await pool.query('SELECT id FROM Mascotas WHERE id = ? AND id_usuario = ?', [id, idUsuario]);
  return rows[0] || null;
};

const create = async ({ id_usuario, nombre, especie, raza, edad, peso, alergias, proxima_vacuna }) => {
  const [result] = await pool.query(
    `INSERT INTO Mascotas
    (id_usuario, nombre, especie, raza, edad, peso, alergias, proxima_vacuna)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      id_usuario,
      nombre,
      especie || 'Canino',
      raza || 'Mestizo',
      edad || '1 año',
      peso || '10.0 kg',
      alergias || 'Ninguna conocida',
      proxima_vacuna || 'Al día',
    ]
  );
  return result.insertId;
};

const update = async (id, idUsuario, { nombre, especie, raza, edad, peso, alergias }) => {
  const [result] = await pool.query(
    `UPDATE Mascotas
     SET nombre = ?, especie = ?, raza = ?, edad = ?, peso = ?, alergias = ?
     WHERE id = ? AND id_usuario = ?`,
    [nombre, especie, raza, edad, peso, alergias, id, idUsuario]
  );
  return result.affectedRows > 0;
};

const removeById = async (id) => {
  const [result] = await pool.query('DELETE FROM Mascotas WHERE id = ?', [id]);
  return result.affectedRows > 0;
};

module.exports = { findByUsuario, findByIdAndUsuario, create, update, removeById };