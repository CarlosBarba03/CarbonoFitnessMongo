import axios from "axios";

const API_URL = "http://localhost:4000/api/socios";

export const obtenerSocios = () => axios.get(API_URL);
export const crearSocio = (datos) => axios.post(API_URL, datos);
export const actualizarSocio = (id, datos) => axios.put(`${API_URL}/${id}`, datos);
export const eliminarSocio = (id) => axios.delete(`${API_URL}/${id}`);