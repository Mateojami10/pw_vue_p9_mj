<template>
    <div class="guardar-vehiculo">
        <h1>Guardar Vehículo</h1>
        <div class="form-container">
            <div class="form-group">
                <label for="marca">Marca:</label>
                <input 
                    type="text" 
                    id="marca" 
                    v-model="vehiculo.marca"
                    placeholder="Ingrese la marca"
                >
            </div>
            
            <div class="form-group">
                <label for="modelo">Modelo:</label>
                <input 
                    type="text" 
                    id="modelo" 
                    v-model="vehiculo.modelo"
                    placeholder="Ingrese el modelo"
                >
            </div>
            
            <div class="form-group">
                <label for="chasis">Chasis:</label>
                <input 
                    type="text" 
                    id="chasis" 
                    v-model="vehiculo.chasis"
                    placeholder="Ingrese el chasis"
                >
            </div>
            
            <div class="form-group">
                <label for="fechaMatricula">Fecha de Matrícula:</label>
                <input 
                    type="date" 
                    id="fechaMatricula" 
                    v-model="vehiculo.fechaMatricula"
                >
            </div>
            
            <div class="form-group">
                <label for="fechaFabricacion">Fecha de Fabricación:</label>
                <input 
                    type="date" 
                    id="fechaFabricacion" 
                    v-model="vehiculo.fechaFabricacion"
                >
            </div>
            
            <div class="button-group">
                <button @click="guardarVehiculo" class="btn-guardar">Guardar Vehículo</button>
                <button @click="limpiarFormulario" class="btn-limpiar">Limpiar</button>
            </div>

            <div v-if="mensaje" :class="['mensaje', tipoMensaje]">
                {{ mensaje }}
            </div>
        </div>
    </div>
</template>

<script>
import { crearFachada } from '@/clients/VehiculoClient';

export default {
    name: 'GuardarVehiculoComponent',
    data() {
        return {
            vehiculo: {
                marca: '',
                modelo: '',
                chasis: '',
                fechaMatricula: '',
                fechaFabricacion: ''
            },
            mensaje: '',
            tipoMensaje: ''
        }
    },
    methods: {
        async guardarVehiculo() {
            try {
                // Validar que todos los campos estén llenos
                if (!this.vehiculo.marca || !this.vehiculo.modelo || !this.vehiculo.chasis || 
                    !this.vehiculo.fechaMatricula || !this.vehiculo.fechaFabricacion) {
                    this.mostrarMensaje('Por favor complete todos los campos', 'error');
                    return;
                }

                const resultado = await crearFachada(this.vehiculo);
                this.mostrarMensaje('Vehículo guardado exitosamente', 'exito');
                this.limpiarFormulario();
                console.log('Vehículo guardado:', resultado);
            } catch (error) {
                console.error('Error al guardar vehículo:', error);
                this.mostrarMensaje('Error al guardar el vehículo', 'error');
            }
        },
        limpiarFormulario() {
            this.vehiculo = {
                marca: '',
                modelo: '',
                chasis: '',
                fechaMatricula: '',
                fechaFabricacion: ''
            };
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
.guardar-vehiculo {
    max-width: 600px;
    margin: 0 auto;
    padding: 20px;
}

h1 {
    text-align: center;
    color: #42b983;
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
    border-color: #42b983;
}

.button-group {
    display: flex;
    gap: 10px;
    margin-top: 25px;
}

button {
    flex: 1;
    padding: 12px 20px;
    border: none;
    border-radius: 5px;
    font-size: 16px;
    font-weight: bold;
    cursor: pointer;
    transition: all 0.3s;
}

.btn-guardar {
    background-color: #42b983;
    color: white;
}

.btn-guardar:hover {
    background-color: #359268;
}

.btn-limpiar {
    background-color: #6c757d;
    color: white;
}

.btn-limpiar:hover {
    background-color: #5a6268;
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
</style>