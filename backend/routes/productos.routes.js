const express = require('express');
const router = express.Router();
const productosController = require('../controllers/productos.controller');

router.get('/', productosController.obtenerProductos);
router.post('/', productosController.crearProducto);
router.put('/:id/stock', productosController.actualizarStock);

module.exports = router;