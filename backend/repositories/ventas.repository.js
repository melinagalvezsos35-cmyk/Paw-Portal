const pool = require('../config/db');

const registrarVentaConDetalle = async ({ total, metodo_pago, productos }) => {
  const connection = await pool.getConnection();
  try {
    await connection.beginTransaction();

    // 1. Verificar existencia y stock disponible de cada producto antes de descontar
    for (const item of productos) {
      const idProd = Number(item.id_producto || item.id);
      const cantidad = Number(item.cantidad);

      const [rows] = await connection.query(
        'SELECT id, nombre, stock, precio_venta FROM Productos WHERE id = ? FOR UPDATE',
        [idProd]
      );

      if (rows.length === 0) {
        const err = new Error(`El producto con ID ${idProd} no existe`);
        err.statusCode = 404;
        throw err;
      }

      if (rows[0].stock < cantidad) {
        const err = new Error(
          `Stock insuficiente para "${rows[0].nombre}". Disponible: ${rows[0].stock}, solicitado: ${cantidad}`
        );
        err.statusCode = 409;
        throw err;
      }
    }

    // 2. Insertar cabecera de venta
    const [ventaResult] = await connection.query(
      'INSERT INTO Ventas (total, metodo_pago) VALUES (?, ?)',
      [total, metodo_pago || 'efectivo']
    );
    const idVenta = ventaResult.insertId;

    // 3. Insertar detalle y descontar stock
    for (const item of productos) {
      const idProd = Number(item.id_producto || item.id);
      const cantidad = Number(item.cantidad);
      const precioUnitario = Number(item.precio_unitario);
      const subtotal = item.subtotal !== undefined ? Number(item.subtotal) : cantidad * precioUnitario;

      await connection.query(
        'INSERT INTO Detalle_Ventas (id_venta, id_producto, cantidad, precio_unitario, subtotal) VALUES (?, ?, ?, ?, ?)',
        [idVenta, idProd, cantidad, precioUnitario, subtotal]
      );

      await connection.query(
        'UPDATE Productos SET stock = stock - ? WHERE id = ?',
        [cantidad, idProd]
      );
    }

    await connection.commit();
    return { id_venta: idVenta };
  } catch (error) {
    await connection.rollback();
    throw error;
  } finally {
    connection.release();
  }
};

module.exports = { registrarVentaConDetalle };