const pool = require('../config/db');

const findAll = async () => {
  const [rows] = await pool.query('SELECT * FROM Citas ORDER BY fecha ASC, hora ASC');
  return rows;
};

const findById = async (id) => {
  const [rows] = await pool.query('SELECT * FROM Citas WHERE id = ?', [id]);
  return rows[0] || null;
};

// Verifica si ya existe una cita activa en la misma fecha y hora (ignorando espacios y mayúsculas)
const findConflictoHorario = async (fecha, hora, excludeId = null) => {
  const horaNormalizada = String(hora).replace(/\s+/g, '').toUpperCase();
  let sql = `
    SELECT id FROM Citas 
    WHERE DATE(fecha) = DATE(?) 
      AND REPLACE(UPPER(hora), ' ', '') = ? 
      AND estado != 'cancelada'
  `;
  const params = [fecha, horaNormalizada];

  if (excludeId) {
    sql += ' AND id != ?';
    params.push(excludeId);
  }

  const [rows] = await pool.query(sql, params);
  return rows.length > 0;
};

const create = async (datos) => {
  const {
    mascota,
    responsable,
    telefono_principal,
    telefono_secundario,
    fecha,
    hora,
    servicio,
    empleado_asignado,
    dejo_ine,
    servicio_pagado,
    estado,
  } = datos;

  const [result] = await pool.query(
    `INSERT INTO Citas 
    (mascota, responsable, telefono_principal, telefono_secundario, fecha, hora, servicio, empleado_asignado, dejo_ine, servicio_pagado, estado) 
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      mascota,
      responsable,
      telefono_principal,
      telefono_secundario || null,
      fecha,
      hora,
      servicio,
      empleado_asignado,
      dejo_ine ? 1 : 0,
      servicio_pagado ? 1 : 0,
      estado || 'confirmada',
    ]
  );

  return result.insertId;
};

const update = async (id, datos) => {
  const {
    mascota,
    responsable,
    telefono_principal,
    telefono_secundario,
    fecha,
    hora,
    servicio,
    empleado_asignado,
    dejo_ine,
    servicio_pagado,
    estado,
  } = datos;

  const [result] = await pool.query(
    `UPDATE Citas SET 
    mascota = ?, responsable = ?, telefono_principal = ?, telefono_secundario = ?, 
    fecha = ?, hora = ?, servicio = ?, empleado_asignado = ?, 
    dejo_ine = ?, servicio_pagado = ?, estado = ? 
    WHERE id = ?`,
    [
      mascota,
      responsable,
      telefono_principal,
      telefono_secundario || null,
      fecha,
      hora,
      servicio,
      empleado_asignado,
      dejo_ine ? 1 : 0,
      servicio_pagado ? 1 : 0,
      estado,
      id,
    ]
  );

  return result.affectedRows > 0;
};

const cancelarById = async (id) => {
  const [result] = await pool.query("UPDATE Citas SET estado = 'cancelada' WHERE id = ?", [id]);
  return result.affectedRows > 0;
};

module.exports = { findAll, findById, findConflictoHorario, create, update, cancelarById };