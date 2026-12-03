const express = require('express');
const router = express.Router();
const mascotasController = require('../controllers/mascotas.controller');

router.get('/:id_usuario', mascotasController.obtenerMascotasPorUsuario);
router.post('/', mascotasController.crearMascota);
router.put('/:id', mascotasController.actualizarMascota);
router.delete('/:id', mascotasController.eliminarMascota);

module.exports = router;