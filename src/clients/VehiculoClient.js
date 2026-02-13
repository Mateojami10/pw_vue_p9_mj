import axios from 'axios';
import { obtenerTokenFacade } from "./ConcesionarioClient";

const URL_ENTIDAD = "http://localhost:8081/api/v1.0/vehiculos";

const consultarTodos = async () => {
    const token = await obtenerTokenFacade();
    const headers = {
        'Authorization': `Bearer ${token.accessToken}`
    };
    const data = axios.get(URL_ENTIDAD, { headers }).then(r=>r.data);
    return data;
}

const consultarPorId = async (id) => {
    const token = await obtenerTokenFacade();
    const headers = {
        'Authorization': `Bearer ${token.accessToken}`
    };
    const data = axios.get(`${URL_ENTIDAD}/${id}`, { headers }).then(r=>r.data);
    return data;
}

const crear = async (entidad) => {
    const token = await obtenerTokenFacade();
    const headers = {
        'Authorization': `Bearer ${token.accessToken}`
    };
    const data = axios.post(URL_ENTIDAD, entidad, { headers }).then(r=>r.data);
    return data;
}

const actualizar = async (id, entidad) => {
    const token = await obtenerTokenFacade();
    const headers = {
        'Authorization': `Bearer ${token.accessToken}`
    };
    const data = axios.put(`${URL_ENTIDAD}/${id}`, entidad, { headers }).then(r=>r.data);
    return data;
}

const actualizarParcial = async (id, entidad) => {
    const token = await obtenerTokenFacade();
    const headers = {
        'Authorization': `Bearer ${token.accessToken}`
    };
    const data = axios.patch(`${URL_ENTIDAD}/${id}`, entidad, { headers }).then(r=>r.data);
    return data;
}

const eliminar = async (id) => {
    const token = await obtenerTokenFacade();
    const headers = {
        'Authorization': `Bearer ${token.accessToken}`
    };
    const data = axios.delete(`${URL_ENTIDAD}/${id}`, { headers }).then(r=>r.data);
    return data;
}   

export const consultarTodosFachada = async () => await consultarTodos();
export const consultarPorIdFachada = async (id) => await consultarPorId(id);
export const crearFachada = async (entidad) => await crear(entidad);
export const actualizarFachada = async (id, entidad) => await actualizar(id, entidad);
export const actualizarParcialFachada = async (id, entidad) => await actualizarParcial(id, entidad);
export const eliminarFachada = async (id) => await eliminar(id);

