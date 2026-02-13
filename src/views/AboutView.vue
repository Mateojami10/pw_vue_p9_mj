<template>
  <div class="about">
    <div class="content-container">
      <h1>Acerca de la Aplicación</h1>
      <div class="info-section">
        <h2>Sistema de Gestión de Vehículos</h2>
        <p>
          Esta aplicación permite gestionar el registro de vehículos en un concesionario.
        </p>
        
        <div class="features">
          <h3>Características:</h3>
          <ul>
            <li>✓ Autenticación mediante tokens JWT</li>
            <li>✓ Registro de vehículos con información completa</li>
            <li>✓ Interfaz intuitiva y moderna</li>
            <li>✓ Validación de formularios</li>
            <li>✓ Gestión segura de credenciales</li>
          </ul>
        </div>

        <div class="tech-stack">
          <h3>Tecnologías Utilizadas:</h3>
          <ul>
            <li>Vue.js 3</li>
            <li>Vue Router</li>
            <li>Axios</li>
            <li>REST API</li>
          </ul>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'AboutView'
}
</script>

<style scoped>
.about {
  min-height: 100vh;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  padding: 40px 20px;
}

.content-container {
  max-width: 800px;
  margin: 0 auto;
  background: white;
  border-radius: 10px;
  padding: 40px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
}

h1 {
  color: #667eea;
  text-align: center;
  margin-bottom: 30px;
  font-size: 2.5em;
}

h2 {
  color: #2c3e50;
  margin-top: 20px;
  font-size: 1.8em;
}

h3 {
  color: #42b983;
  margin-top: 25px;
  margin-bottom: 15px;
}

.info-section {
  text-align: left;
}

.info-section p {
  font-size: 1.1em;
  line-height: 1.6;
  color: #555;
  margin-bottom: 20px;
}

.features, .tech-stack {
  margin-top: 30px;
  padding: 20px;
  background-color: #f8f9fa;
  border-radius: 8px;
  border-left: 4px solid #42b983;
}

ul {
  list-style: none;
  padding-left: 0;
}

ul li {
  padding: 8px 0;
  font-size: 1.05em;
  color: #2c3e50;
}

.features ul li {
  color: #155724;
}

.tech-stack ul li {
  color: #004085;
  padding-left: 20px;
  position: relative;
}

.tech-stack ul li::before {
  content: "▸";
  position: absolute;
  left: 0;
  color: #667eea;
}
</style>
