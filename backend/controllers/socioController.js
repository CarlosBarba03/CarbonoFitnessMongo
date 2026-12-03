const Socio = require("../models/Socio");

// 1. Obtener todos los socios (READ)
const obtenerSocios = async (req, res) => {
  try {
    const socios = await Socio.find().sort({ createdAt: -1 });
    res.status(200).json(socios);
  } catch (error) {
    res.status(500).json({ mensaje: "Error al obtener los socios", error: error.message });
  }
};

// 2. Obtener un solo socio por ID (READ por parámetro)
const obtenerSocioPorId = async (req, res) => {
  try {
    const socio = await Socio.findById(req.params.id);
    if (!socio) {
      return res.status(404).json({ mensaje: "Socio no encontrado" });
    }
    res.status(200).json(socio);
  } catch (error) {
    res.status(400).json({ mensaje: "ID inválido o error al buscar", error: error.message });
  }
};

// 3. Crear un nuevo socio (CREATE)
const crearSocio = async (req, res) => {
  try {
    const nuevoSocio = new Socio(req.body);
    const socioGuardado = await nuevoSocio.save();
    res.status(201).json(socioGuardado);
  } catch (error) {
    res.status(400).json({ mensaje: "Error al registrar el socio", error: error.message });
  }
};

// 4. Actualizar un socio por ID (UPDATE)
const actualizarSocio = async (req, res) => {
  try {
    const socioActualizado = await Socio.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!socioActualizado) {
      return res.status(404).json({ mensaje: "Socio no encontrado" });
    }
    res.status(200).json(socioActualizado);
  } catch (error) {
    res.status(400).json({ mensaje: "Error al actualizar el socio", error: error.message });
  }
};

// 5. Eliminar un socio por ID (DELETE)
const eliminarSocio = async (req, res) => {
  try {
    const socioEliminado = await Socio.findByIdAndDelete(req.params.id);
    if (!socioEliminado) {
      return res.status(404).json({ mensaje: "Socio no encontrado" });
    }
    res.status(200).json({ mensaje: "Socio eliminado correctamente", socio: socioEliminado });
  } catch (error) {
    res.status(400).json({ mensaje: "Error al eliminar el socio", error: error.message });
  }
};

module.exports = {
  obtenerSocios,
  obtenerSocioPorId,
  crearSocio,
  actualizarSocio,
  eliminarSocio,
};