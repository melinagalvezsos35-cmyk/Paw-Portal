const express = require('express');
const router = express.Router();
const pool = require('../config/db');

// GET /api/mascotas/:id_usuario (Solo las mascotas de ese cliente)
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

// POST /api/mascotas (Registrar nueva mascota para el cliente)
router.post('/', async (req, res) => {
  const { id_usuario, nombre, especie, raza, edad, peso, alergias, proxima_vacuna } = req.body;
  try {
    const [result] = await pool.query(
      `INSERT INTO Mascotas (id_usuario, nombre, especie, raza, edad, peso, alergias, proxima_vacuna)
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
    res.status(201).json({ id: result.insertId, mensaje: 'Mascota registrada' });
  } catch (error) {
    console.error('Error al guardar mascota:', error);
    res.status(500).json({ error: 'Error al guardar la mascota' });
  }
});

module.exports = router;