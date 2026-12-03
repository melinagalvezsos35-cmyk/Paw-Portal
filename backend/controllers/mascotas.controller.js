const mascotasRepo = require('../repositories/mascotas.repository');
const { asyncHandler } = require('../middlewares/error.middleware');

const obtenerMascotasPorUsuario = asyncHandler(async (req, res) => {
  const idUsuario = Number(req.params.id_usuario);
  if (!Number.isInteger(idUsuario) || idUsuario <= 0) {
    return res.status(400).json({ error: 'ID de usuario inválido' });
  }

  const rows = await mascotasRepo.findByUsuario(idUsuario);
  res.json(rows);
});

const crearMascota = asyncHandler(async (req, res) => {
  const { id_usuario, nombre } = req.body;
  if (!id_usuario || !nombre || !nombre.trim()) {
    return res.status(400).json({ error: 'El usuario y el nombre de la mascota son obligatorios' });
  }

  const id = await mascotasRepo.create(req.body);
  res.status(201).json({ id, mensaje: 'Mascota registrada' });
});

const actualizarMascota = asyncHandler(async (req, res) => {
  const id = Number(req.params.id);
  const { id_usuario, nombre } = req.body;

  if (!Number.isInteger(id) || id <= 0 || !id_usuario || !nombre) {
    return res.status(400).json({ error: 'Datos inválidos para actualizar la mascota' });
  }

  const existe = await mascotasRepo.findByIdAndUsuario(id, id_usuario);
  if (!existe) {
    return res.status(404).json({ error: 'No se encontró la mascota' });
  }

  await mascotasRepo.update(id, id_usuario, req.body);
  res.status(200).json({ mensaje: 'Mascota actualizada correctamente' });
});

const eliminarMascota = asyncHandler(async (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({ error: 'ID de mascota inválido' });
  }

  const eliminado = await mascotasRepo.removeById(id);
  if (!eliminado) {
    return res.status(404).json({ error: 'No se encontró la mascota' });
  }

  res.status(200).json({ mensaje: 'Mascota eliminada correctamente' });
});

module.exports = {
  obtenerMascotasPorUsuario,
  crearMascota,
  actualizarMascota,
  eliminarMascota,
};