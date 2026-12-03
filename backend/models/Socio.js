const mongoose = require("mongoose");

const socioSchema = new mongoose.Schema(
  {
    nombre: {
      type: String,
      required: true,
      trim: true,
    },
    telefono: {
      type: String,
      required: true,
      trim: true,
    },
    correo: {
      type: String,
      required: true,
      trim: true,
    },
    membresia: {
      type: String,
      enum: ["Mensual", "Trimestral", "Anual", "Visita"],
      default: "Mensual",
    },
    precio: {
      type: Number,
      required: true,
    },
    estado: {
      type: String,
      enum: ["Activo", "Vencido"],
      default: "Activo",
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Socio", socioSchema);