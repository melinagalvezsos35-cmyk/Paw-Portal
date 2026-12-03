const citasRepo = require('../repositories/citas.repository');
const { asyncHandler } = require('../middlewares/error.middleware');

const obtenerCitas = asyncHandler(async (req, res) => {
  const citas = await citasRepo.findAll();
  res.json(citas);
});

const crearCita = asyncHandler(async (req, res) => {
  const { mascota, responsable, telefono_principal, fecha, hora, servicio } = req.body;

  if (!mascota || !responsable || !telefono_principal || !fecha || !hora || !servicio) {
    return res.status(400).json({
      error: 'Mascota, responsable, teléfono principal, fecha, hora y servicio son obligatorios',
    });
  }

  // Regla de negocio: Validar horario ocupado (C5 - Paso 5 de la rúbrica)
  const ocupado = await citasRepo.findConflictoHorario(fecha, hora);
  if (ocupado) {
    return res.status(409).json({
      error: `El horario ${hora} del día ${fecha} ya se encuentra ocupado`,
    });
  }

  const id = await citasRepo.create(req.body);
  res.status(201).json({ id, mensaje: 'Cita creada correctamente' });
});

const actualizarCita = asyncHandler(async (req, res) => {
  const id = Number(req.params.id);
  const { mascota, responsable, telefono_principal, fecha, hora, servicio, estado } = req.body;

  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({ error: 'ID de cita inválido' });
  }
  if (!mascota || !responsable || !telefono_principal || !fecha || !hora || !servicio) {
    return res.status(400).json({ error: 'Faltan campos obligatorios para actualizar la cita' });
  }

  const existente = await citasRepo.findById(id);
  if (!existente) {
    return res.status(404).json({ error: 'No se encontró la cita' });
  }

  if (estado !== 'cancelada') {
    const ocupado = await citasRepo.findConflictoHorario(fecha, hora, id);
    if (ocupado) {
      return res.status(409).json({
        error: `El horario ${hora} del día ${fecha} ya está asignado a otra cita`,
      });
    }
  }

  await citasRepo.update(id, req.body);
  res.json({ mensaje: 'Cita actualizada correctamente' });
});

const cancelarCita = asyncHandler(async (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({ error: 'ID de cita inválido' });
  }

  const existente = await citasRepo.findById(id);
  if (!existente) {
    return res.status(404).json({ error: 'No se encontró la cita' });
  }

  await citasRepo.cancelarById(id);
  res.json({ mensaje: 'Cita cancelada correctamente' });
});

module.exports = { obtenerCitas, crearCita, actualizarCita, cancelarCita };