const usuarioRepo = require('../repositories/usuario.repository');
const { asyncHandler } = require('../middlewares/error.middleware');

const registrarUsuario = asyncHandler(async (req, res) => {
  const { nombre, email, password_hash, rol } = req.body;

  if (!nombre || !email || !password_hash) {
    return res.status(400).json({ error: 'Nombre, correo y contraseña son obligatorio' });
  }

  const duplicado = await usuarioRepo.findByEmail(email.trim());
  if (duplicado) {
    return res.status(409).json({ error: 'El correo electrónico ya está registrado' });
  }

  const nuevoUsuario = await usuarioRepo.create({
    nombre: nombre.trim(),
    email: email.trim(),
    password_hash,
    rol,
  });

  res.status(201).json(nuevoUsuario);
});

const loginUsuario = asyncHandler(async (req, res) => {
  const { email, password_hash } = req.body;

  if (!email || !password_hash) {
    return res.status(400).json({ error: 'Ingresa correo y contraseña' });
  }

  const usuario = await usuarioRepo.findByCredentials(email.trim(), password_hash);
  if (!usuario) {
    return res.status(401).json({ error: 'Credenciales inválidas' });
  }

  res.json({ mensaje: 'Login exitoso', usuario });
});

module.exports = { registrarUsuario, loginUsuario };