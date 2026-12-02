
const express = require('express');
const router = express.Router();
const pool = require('../config/db');

// GET /api/mascotas/:id_usuario
// Obtener las mascotas de un cliente
router.get('/:id_usuario', async (req, res) => {
  const { id_usuario } = req.params;

  try {
    const [rows] = await pool.query(
      'SELECT * FROM Mascotas WHERE id_usuario = ? ORDER BY id ASC',
      [id_usuario]
    );

    res.json(rows);
  } catch (error) {
    console.error('Error al obtener mascotas:', error);
    res.status(500).json({ error: 'Error al obtener mascotas' });
  }
});

// POST /api/mascotas
// Registrar una nueva mascota
router.post('/', async (req, res) => {
  const {
    id_usuario,
    nombre,
    especie,
    raza,
    edad,
    peso,
    alergias,
    proxima_vacuna
  } = req.body;

  try {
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
        proxima_vacuna || 'Al día'
      ]
    );

    res.status(201).json({
      id: result.insertId,
      mensaje: 'Mascota registrada'
    });
  } catch (error) {
    console.error('Error al guardar mascota:', error);
    res.status(500).json({
      error: 'Error al guardar la mascota'
    });
  }
});

// PUT /api/mascotas/:id
// Actualizar los datos de una mascota
router.put('/:id', async (req, res) => {
  const { id } = req.params;

  const {
    id_usuario,
    nombre,
    especie,
    raza,
    edad,
    peso,
    alergias
  } = req.body;

  try {
    const [mascotas] = await pool.query(
      'SELECT id FROM Mascotas WHERE id = ? AND id_usuario = ?',
      [id, id_usuario]
    );

    if (mascotas.length === 0) {
      return res.status(404).json({
        error: 'No se encontró la mascota'
      });
    }

    await pool.query(
      `UPDATE Mascotas
       SET nombre = ?, especie = ?, raza = ?, edad = ?, peso = ?, alergias = ?
       WHERE id = ? AND id_usuario = ?`,
      [
        nombre,
        especie,
        raza,
        edad,
        peso,
        alergias,
        id,
        id_usuario
      ]
    );

    res.status(200).json({
      mensaje: 'Mascota actualizada correctamente'
    });

  } catch (error) {
    console.error('Error al actualizar mascota:', error);

    res.status(500).json({
      error: 'Error al actualizar la mascota'
    });
  }
});

// DELETE /api/mascotas/:id
// Eliminar una mascota
router.delete('/:id', async (req, res) => {
  const { id } = req.params;

  try {
    const [result] = await pool.query(
      'DELETE FROM Mascotas WHERE id = ?',
      [id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({
        error: 'No se encontró la mascota'
      });
    }

    res.status(200).json({
      mensaje: 'Mascota eliminada correctamente'
    });

  } catch (error) {
    console.error('Error al eliminar mascota:', error);

    res.status(500).json({
      error: 'No se pudo eliminar la mascota'
    });
  }
});

module.exports = router;
