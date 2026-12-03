require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { errorHandler } = require('./middlewares/error.middleware');

const usuariosRoutes = require('./routes/usuario.routes');
const citasRoutes = require('./routes/citas.routes');
const productosRoutes = require('./routes/productos.routes');
const ventasRoutes = require('./routes/ventas.routes');
const mascotasRoutes = require('./routes/mascotas.routes');

const app = express();

// Middlewares
app.use(cors({ origin: process.env.CORS_ORIGIN || '*' }));
app.use(express.json());

// Rutas de la API
app.use('/api', usuariosRoutes);
app.use('/api/citas', citasRoutes);
app.use('/api/productos', productosRoutes);
app.use('/api/ventas', ventasRoutes);
app.use('/api/mascotas', mascotasRoutes);

// Ruta 404 para endpoints no existentes
app.use((req, res) => {
  res.status(404).json({ ok: false, error: 'Endpoint no encontrado' });
});

// Middleware centralizado de errores (debe ir al final)
app.use(errorHandler);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Servidor backend de Paw-Portal corriendo en http://localhost:${PORT}`);
});