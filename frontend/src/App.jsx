import { useEffect, useState } from "react";
import {
  obtenerSocios,
  crearSocio,
  actualizarSocio,
  eliminarSocio,
} from "./services/socioService";
import "./App.css";

const LOGO_URL =
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRVL69TA1xIzXFNFmvZSX9LhpVKysg3MvqXZfjuEwQxDuuoehVY7YzESO0&s=10";

const PRECIOS_MEMBRESIA = {
  Mensual: 550,
  Trimestral: 1500,
  Anual: 4500,
  Visita: 80,
};

const ESTADO_INICIAL = {
  nombre: "",
  telefono: "",
  correo: "",
  membresia: "Mensual",
  precio: 550,
  estado: "Activo",
};

function App() {
  const [socios, setSocios] = useState([]);
  const [formulario, setFormulario] = useState(ESTADO_INICIAL);
  const [idEditando, setIdEditando] = useState(null);
  const [busqueda, setBusqueda] = useState("");
  const [filtroEstado, setFiltroEstado] = useState("Todos");
  const [mensaje, setMensaje] = useState("");
  const [errorLogo, setErrorLogo] = useState(false);

  const cargarSocios = async () => {
    try {
      const respuesta = await obtenerSocios();
      setSocios(respuesta.data);
    } catch {
      mostrarMensaje(
        "Error al conectar con el servidor. Verifica que el backend esté activo."
      );
    }
  };

  useEffect(() => {
    document.title = "Carbono Fitness Clinic | Control de Socios";
    cargarSocios();
  }, []);

  const mostrarMensaje = (texto) => {
    setMensaje(texto);
    setTimeout(() => setMensaje(""), 4000);
  };

  const manejarCambio = (e) => {
    const { name, value } = e.target;
    if (name === "membresia") {
      setFormulario({
        ...formulario,
        membresia: value,
        precio: PRECIOS_MEMBRESIA[value] || 0,
      });
    } else {
      setFormulario({
        ...formulario,
        [name]: name === "precio" ? Number(value) : value,
      });
    }
  };

  const manejarEnvio = async (e) => {
    e.preventDefault();
    try {
      if (idEditando) {
        await actualizarSocio(idEditando, formulario);
        mostrarMensaje("Datos del socio actualizados correctamente.");
        setIdEditando(null);
      } else {
        await crearSocio(formulario);
        mostrarMensaje("Nuevo socio registrado en Carbono Clinic Fitness.");
      }
      setFormulario(ESTADO_INICIAL);
      cargarSocios();
    } catch {
      mostrarMensaje("Ocurrió un error al guardar el registro.");
    }
  };

  const iniciarEdicion = (socio) => {
    setIdEditando(socio._id);
    setFormulario({
      nombre: socio.nombre,
      telefono: socio.telefono,
      correo: socio.correo,
      membresia: socio.membresia,
      precio: socio.precio,
      estado: socio.estado,
    });
  };

  const cancelarEdicion = () => {
    setIdEditando(null);
    setFormulario(ESTADO_INICIAL);
  };

  const manejarEliminar = async (id, nombre) => {
    if (!window.confirm(`¿Eliminar a ${nombre} del sistema?`)) return;
    try {
      await eliminarSocio(id);
      mostrarMensaje("Socio eliminado del directorio.");
      cargarSocios();
    } catch {
      mostrarMensaje("Error al eliminar el socio.");
    }
  };

  const sociosFiltrados = socios.filter((s) => {
    const coincideTexto =
      s.nombre.toLowerCase().includes(busqueda.toLowerCase()) ||
      s.correo.toLowerCase().includes(busqueda.toLowerCase()) ||
      s.membresia.toLowerCase().includes(busqueda.toLowerCase());

    const coincideEstado =
      filtroEstado === "Todos" || s.estado === filtroEstado;

    return coincideTexto && coincideEstado;
  });

  const totalSocios = socios.length;
  const sociosActivos = socios.filter((s) => s.estado === "Activo").length;
  const ingresosActivos = socios
    .filter((s) => s.estado === "Activo")
    .reduce((acum, s) => acum + Number(s.precio || 0), 0);

  return (
    <div className="contenedor">
      {/* ENCABEZADO CARBONO CLINIC FITNESS */}
      <header className="encabezado">
        <div className="marca-contenedor">
          <div className="logo-imagen-wrapper">
            {!errorLogo ? (
              <img
                src={LOGO_URL}
                alt="Logo Carbono Clinic Fitness"
                className="logo-imagen"
                referrerPolicy="no-referrer"
                onError={() => setErrorLogo(true)}
              />
            ) : (
              <span
                style={{
                  fontFamily: "Orbitron, sans-serif",
                  fontWeight: 900,
                  fontSize: "0.75rem",
                  color: "#ffffff",
                  letterSpacing: "1px",
                }}
              >
                CFC
              </span>
            )}
          </div>

          <div className="marca-texto">
            <div className="marca-nombre-linea notranslate" translate="no">
              <span className="logo-principal">CARBONO</span>
              <span className="logo-sub">FITNESS CLINIC</span>
            </div>
            <div className="titulo-sistema">
              <p>
                <span className="chevrons">{">>>>"}</span>
                Control de Socios, Membresías y Accesos
              </p>
            </div>
          </div>
        </div>

        <div className="info-horario">
          <div className="pill-24h">
            <span className="punto-vivo"></span>
            HORARIO 24 HORAS
          </div>
          <span className="sub-horario">
            AV. JOSÉ MARÍA CHÁVEZ 901 A • AGUASCALIENTES
          </span>
        </div>
      </header>

      {/* MÉTRICAS RÁPIDAS */}
      <section className="resumen">
        <div className="tarjeta-stat">
          <div>
            <span>Socios Registrados</span>
            <strong>{totalSocios}</strong>
          </div>
          <span className="stat-tag">TOTAL</span>
        </div>

        <div className="tarjeta-stat blanca">
          <div>
            <span>Membresías Activas</span>
            <strong>{sociosActivos}</strong>
          </div>
          <span className="stat-tag">VIGENTES</span>
        </div>

        <div className="tarjeta-stat">
          <div>
            <span>Ingresos Activos</span>
            <strong>${ingresosActivos.toLocaleString("es-MX")}</strong>
          </div>
          <span className="stat-tag">MXN</span>
        </div>
      </section>

      {mensaje && <div className="mensaje-alerta">{mensaje}</div>}

      {/* PANEL DIVIDIDO: FORMULARIO A LA IZQUIERDA Y DIRECTORIO A LA DERECHA */}
      <main className="layout-principal">
        <section className="panel panel-formulario">
          <div className="panel-titulo">
            <span className="barra-acento"></span>
            <h2>{idEditando ? "Editar Socio" : "Alta de Socio"}</h2>
          </div>

          <form onSubmit={manejarEnvio} className="formulario-columna">
            <div className="campo">
              <label>Nombre completo</label>
              <input
                type="text"
                name="nombre"
                placeholder="Ej. Carlos Barba"
                value={formulario.nombre}
                onChange={manejarCambio}
                required
              />
            </div>

            <div className="campo">
              <label>Teléfono</label>
              <input
                type="text"
                name="telefono"
                placeholder="Ej. 4491234567"
                value={formulario.telefono}
                onChange={manejarCambio}
                required
              />
            </div>

            <div className="campo">
              <label>Correo electrónico</label>
              <input
                type="email"
                name="correo"
                placeholder="socio@correo.com"
                value={formulario.correo}
                onChange={manejarCambio}
                required
              />
            </div>

            <div className="formulario-doble">
              <div className="campo">
                <label>Membresía</label>
                <select
                  name="membresia"
                  value={formulario.membresia}
                  onChange={manejarCambio}
                >
                  <option value="Mensual">Mensual ($550)</option>
                  <option value="Trimestral">Trimestral ($1,500)</option>
                  <option value="Anual">Anual ($4,500)</option>
                  <option value="Visita">Visita ($80)</option>
                </select>
              </div>

              <div className="campo">
                <label>Monto ($ MXN)</label>
                <input
                  type="number"
                  name="precio"
                  value={formulario.precio}
                  onChange={manejarCambio}
                  min="0"
                  required
                />
              </div>
            </div>

            <div className="campo">
              <label>Estado de acceso</label>
              <select
                name="estado"
                value={formulario.estado}
                onChange={manejarCambio}
              >
                <option value="Activo">Activo</option>
                <option value="Vencido">Vencido</option>
              </select>
            </div>

            <div className="botones-form">
              <button type="submit" className="btn btn-primario">
                {idEditando ? "Guardar Cambios" : "Registrar Socio"}
              </button>
              {idEditando && (
                <button
                  type="button"
                  className="btn btn-secundario"
                  onClick={cancelarEdicion}
                >
                  Cancelar
                </button>
              )}
            </div>
          </form>
        </section>

        <section className="panel">
          <div className="barra-tabla">
            <div
              className="panel-titulo"
              style={{ border: "none", margin: 0, padding: 0 }}
            >
              <span className="barra-acento"></span>
              <h2>Directorio de Socios ({sociosFiltrados.length})</h2>
            </div>

            <div className="controles-filtro">
              <div className="filtros-estado">
                {["Todos", "Activo", "Vencido"].map((estado) => (
                  <button
                    key={estado}
                    type="button"
                    className={`btn-filtro ${
                      filtroEstado === estado ? "activo" : ""
                    }`}
                    onClick={() => setFiltroEstado(estado)}
                  >
                    {estado}
                  </button>
                ))}
              </div>

              <input
                type="text"
                className="buscador"
                placeholder="Buscar socio o plan..."
                value={busqueda}
                onChange={(e) => setBusqueda(e.target.value)}
              />
            </div>
          </div>

          <div className="tabla-contenedor">
            <table>
              <thead>
                <tr>
                  <th>Socio</th>
                  <th>Teléfono</th>
                  <th>Plan</th>
                  <th>Monto</th>
                  <th>Estado</th>
                  <th>Acciones</th>
                </tr>
              </thead>
              <tbody>
                {sociosFiltrados.length === 0 ? (
                  <tr>
                    <td
                      colSpan="6"
                      style={{
                        textAlign: "center",
                        color: "#a1a1aa",
                        padding: "28px",
                      }}
                    >
                      No hay socios registrados con ese filtro.
                    </td>
                  </tr>
                ) : (
                  sociosFiltrados.map((socio) => (
                    <tr key={socio._id}>
                      <td>
                        <span className="socio-nombre">{socio.nombre}</span>
                        <span className="socio-correo">{socio.correo}</span>
                      </td>
                      <td>{socio.telefono}</td>
                      <td>
                        <span className="plan-tag">{socio.membresia}</span>
                      </td>
                      <td className="monto-texto">
                        ${Number(socio.precio).toLocaleString("es-MX")}
                      </td>
                      <td>
                        <span
                          className={`badge ${
                            socio.estado === "Activo"
                              ? "badge-activo"
                              : "badge-vencido"
                          }`}
                        >
                          {socio.estado}
                        </span>
                      </td>
                      <td>
                        <div className="acciones-celda">
                          <button
                            className="btn btn-editar"
                            onClick={() => iniciarEdicion(socio)}
                          >
                            Editar
                          </button>
                          <button
                            className="btn btn-eliminar"
                            onClick={() =>
                              manejarEliminar(socio._id, socio.nombre)
                            }
                          >
                            Eliminar
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </section>
      </main>

      {/* UBICACIÓN DEL GIMNASIO */}
      <section className="panel panel-mapa">
        <div className="mapa-encabezado">
          <div>
            <div
              className="panel-titulo"
              style={{ border: "none", margin: 0, padding: 0 }}
            >
              <span className="barra-acento"></span>
              <h2>Ubicación de la Sucursal</h2>
            </div>
            <p className="direccion-detalle">
              <strong>Av. José María Chávez 901 A</strong>, Col. Las Américas,
              C.P. 20230, Aguascalientes, Ags. • Tel: 449 497 8079
            </p>
          </div>

          <span className="badge-ubicacion">AGUASCALIENTES, AGS.</span>
        </div>

        <div className="mapa-marco">
          <iframe
            title="Ubicación Carbono Clinic Fitness"
            src="https://maps.google.com/maps?q=Av.%20Jos%C3%A9%20Mar%C3%ADa%20Ch%C3%A1vez%20901%20A%2C%20Las%20Am%C3%A9ricas%2C%2020230%20Aguascalientes%2C%20Ags.&t=&z=16&ie=UTF8&iwloc=&output=embed"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>
      </section>
    </div>
  );
}

export default App;