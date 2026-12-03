const productosRepo = require('../repositories/productos.repository');
const { asyncHandler } = require('../middlewares/error.middleware');

const obtenerProductos = asyncHandler(async (req, res) => {
  const productos = await productosRepo.findAll();
  res.json(productos);
});

const crearProducto = asyncHandler(async (req, res) => {
  const { nombre, categoria, precio_venta, stock } = req.body;

  if (!nombre || !nombre.trim() || !categoria || !categoria.trim()) {
    return res.status(400).json({ error: 'El nombre y la categoría son obligatorios' });
  }
  if (precio_venta === undefined || Number(precio_venta) <= 0) {
    return res.status(400).json({ error: 'El precio de venta debe ser mayor a 0' });
  }
  if (stock === undefined || Number(stock) < 0 || !Number.isInteger(Number(stock))) {
    return res.status(400).json({ error: 'El stock debe ser un número entero mayor o igual a 0' });
  }

  const nuevo = await productosRepo.create({
    nombre: nombre.trim(),
    categoria: categoria.trim(),
    precio_venta: Number(precio_venta),
    stock: Number(stock),
  });

  res.status(201).json(nuevo);
});

const actualizarStock = asyncHandler(async (req, res) => {
  const id = Number(req.params.id);
  const { stock } = req.body;

  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({ error: 'ID de producto inválido' });
  }
  if (stock === undefined || Number(stock) < 0 || !Number.isInteger(Number(stock))) {
    return res.status(400).json({ error: 'El stock debe ser un número entero mayor o igual a 0' });
  }

  const existe = await productosRepo.findById(id);
  if (!existe) {
    return res.status(404).json({ error: `No existe un producto con ID ${id}` });
  }

  await productosRepo.updateStock(id, Number(stock));
  res.json({ mensaje: 'Stock actualizado correctamente', id, stock: Number(stock) });
});

module.exports = { obtenerProductos, crearProducto, actualizarStock };