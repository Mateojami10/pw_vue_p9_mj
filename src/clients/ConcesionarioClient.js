import axios from 'axios';

let tokenGuardado = null;
let expiracion = null;
let credencialesGuardadas = null;

const obtenerToken = async (user, password) => {
    const URL = `/auth/token/?user=${user}&password=${password}`;
    const respuesta = await axios.get(URL).then(response => {
        if (response.data) {
            return response.data;
        }
        else null;
    });
    return respuesta;
};

export async function obtenerTokenFacade(user=null, password=null) {
    const ahora = Date.now()/1000;

    if(user && password) {
        credencialesGuardadas = {user, password};
        localStorage.setItem('credenciales', JSON.stringify(credencialesGuardadas));
    }

    if(!user && !password) {
        if(credencialesGuardadas){
            user = credencialesGuardadas.user;
            password = credencialesGuardadas.password;
        }   
        else {
            const credenciales = localStorage.getItem('credenciales');
            if(credenciales) {
                const credencialesParseadas = JSON.parse(credenciales);
                user = credencialesParseadas.user;
                password = credencialesParseadas.password;
            }
        }
    }
    
    if(tokenGuardado && expiracion && ahora < expiracion) {
        return tokenGuardado;
    }
    else {
        const respuesta = await obtenerToken(user, password);
        if(respuesta) {
            tokenGuardado = respuesta.token;
            expiracion = ahora + respuesta.expiracion;
            return tokenGuardado;
        }
        else return null;
    }   

    
}