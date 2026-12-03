const ventasRepo = require('../repositories/ventas.repository');
const { asyncHandler } = require('../middlewares/error.middleware');

const crearVenta = asyncHandler(async (req, res) => {
  const { total, metodo_pago, productos } = req.body;

  if (!Array.isArray(productos) || productos.length === 0) {
    return res.status(400).json({ error: 'El carrito está vacío' });
  }
  if (total === undefined || Number(total) <= 0) {
    return res.status(400).json({ error: 'El total de la venta debe ser mayor a 0' });
  }

  for (const item of productos) {
    const idProd = Number(item.id_producto || item.id);
    const cantidad = Number(item.cantidad);
    if (!Number.isInteger(idProd) || idProd <= 0 || !Number.isInteger(cantidad) || cantidad <= 0) {
      return res.status(400).json({ error: 'Cada producto debe tener un ID y una cantidad entera mayor a 0' });
    }
  }

  const resultado = await ventasRepo.registrarVentaConDetalle({
    total: Number(total),
    metodo_pago,
    productos,
  });

  res.status(201).json({
    mensaje: 'Venta registrada con éxito',
    id_venta: resultado.id_venta,
  });
});

module.exports = { crearVenta };