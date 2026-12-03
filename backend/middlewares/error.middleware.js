// Envuelve controladores asíncronos para capturar errores sin repetir try/catch
const asyncHandler = (fn) => (req, res, next) => {
  Promise.resolve(fn(req, res, next)).catch(next);
};

// Middleware centralizado de errores
const errorHandler = (err, req, res, next) => {
  console.error(`[Error ${req.method} ${req.originalUrl}]:`, err.message);

  const statusCode = err.statusCode || 500;
  res.status(statusCode).json({
    ok: false,
    error: err.message || 'Error interno del servidor',
  });
};

module.exports = { asyncHandler, errorHandler };