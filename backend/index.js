const express = require("express");
const cors = require("cors");
require("dotenv").config();

const conectarDB = require("./config/db");
const socioRoutes = require("./routes/socioRoutes");

const app = express();

// Conectar a MongoDB
conectarDB();

// Middlewares (CORS y lectura de JSON)
app.use(cors());
app.use(express.json());

// Ruta principal de prueba
app.get("/", (req, res) => {
  res.send("API del Gimnasio funcionando correctamente");
});

// Rutas del CRUD de socios
app.use("/api/socios", socioRoutes);

// Arrancar el servidor
const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});