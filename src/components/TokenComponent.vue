<template>
    <div class="token-component">
        <h1>Generar Token de Autenticación</h1>
        <div class="form-container">
            <div class="form-group">
                <label for="usuario">Usuario:</label>
                <input 
                    type="text" 
                    id="usuario" 
                    v-model="usuario"
                    placeholder="Ingrese su usuario"
                >
            </div>
            
            <div class="form-group">
                <label for="contraseña">Contraseña:</label>
                <input 
                    type="password" 
                    id="contraseña" 
                    v-model="contraseña"
                    placeholder="Ingrese su contraseña"
                >
            </div>
            
            <div class="button-group">
                <button @click="login" class="btn-generar">Generar Token</button>
            </div>

            <div v-if="mensaje" :class="['mensaje', tipoMensaje]">
                {{ mensaje }}
            </div>

            <div v-if="tokenGenerado" class="token-display">
                <h3>Token Generado:</h3>
                <p class="token-text">{{ tokenGenerado.accessToken }}</p>
                <p class="token-info">Expira en: {{ tokenGenerado.expiracion }} segundos</p>
            </div>
        </div>
    </div>
</template>

<script>
import { obtenerTokenFacade } from '@/clients/ConcesionarioClient';

export default {
    name: 'TokenComponent',
    data() {
        return {
            usuario: '',
            contraseña: '',
            tokenGenerado: null,
            mensaje: '',
            tipoMensaje: ''
        }
    },
    methods: {
        async login() {
            try {
                if (!this.usuario || !this.contraseña) {
                    this.mostrarMensaje('Por favor complete todos los campos', 'error');
                    return;
                }

                const token = await obtenerTokenFacade(this.usuario, this.contraseña);
                
                if (token) {
                    this.tokenGenerado = token;
                    this.mostrarMensaje('Token generado exitosamente', 'exito');
                    console.log('Token:', token);
                } else {
                    this.mostrarMensaje('Error al generar el token. Verifique sus credenciales', 'error');
                }
            } catch (error) {
                console.error('Error:', error);
                this.mostrarMensaje('Error al conectar con el servidor', 'error');
            }
        },
        mostrarMensaje(texto, tipo) {
            this.mensaje = texto;
            this.tipoMensaje = tipo;
            setTimeout(() => {
                this.mensaje = '';
                this.tipoMensaje = '';
            }, 3000);
        }
    }
}
</script>

<style scoped>
.token-component {
    max-width: 600px;
    margin: 0 auto;
    padding: 20px;
}

h1 {
    text-align: center;
    color: #f5576c;
    margin-bottom: 30px;
}

.form-container {
    background: white;
    padding: 30px;
    border-radius: 10px;
    box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
}

.form-group {
    margin-bottom: 20px;
}

.form-group label {
    display: block;
    margin-bottom: 5px;
    font-weight: bold;
    color: #2c3e50;
}

.form-group input {
    width: 100%;
    padding: 10px;
    border: 1px solid #ddd;
    border-radius: 5px;
    font-size: 14px;
    box-sizing: border-box;
}

.form-group input:focus {
    outline: none;
    border-color: #f5576c;
}

.button-group {
    margin-top: 25px;
}

button {
    width: 100%;
    padding: 12px 20px;
    border: none;
    border-radius: 5px;
    font-size: 16px;
    font-weight: bold;
    cursor: pointer;
    transition: all 0.3s;
}

.btn-generar {
    background-color: #f5576c;
    color: white;
}

.btn-generar:hover {
    background-color: #e04655;
}

.mensaje {
    margin-top: 20px;
    padding: 10px;
    border-radius: 5px;
    text-align: center;
    font-weight: bold;
}

.mensaje.exito {
    background-color: #d4edda;
    color: #155724;
    border: 1px solid #c3e6cb;
}

.mensaje.error {
    background-color: #f8d7da;
    color: #721c24;
    border: 1px solid #f5c6cb;
}

.token-display {
    margin-top: 20px;
    padding: 15px;
    background-color: #f8f9fa;
    border-radius: 5px;
    border: 1px solid #dee2e6;
}

.token-display h3 {
    margin-top: 0;
    color: #2c3e50;
}

.token-text {
    background-color: #2c3e50;
    color: #42b983;
    padding: 10px;
    border-radius: 5px;
    word-break: break-all;
    font-family: monospace;
    font-size: 12px;
}

.token-info {
    margin-top: 10px;
    color: #6c757d;
    font-size: 14px;
}
</style>