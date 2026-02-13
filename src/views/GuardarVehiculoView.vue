<template>
  <div class="guardar-vehiculo-view">
    <GuardarVehiculoComponent />
  </div>
</template>

<script>
import GuardarVehiculoComponent from '@/components/GuardarVehiculoComponent.vue';

export default {
  name: 'GuardarVehiculoView',
  components: {
    GuardarVehiculoComponent
  }
}
</script>

<style scoped>
.guardar-vehiculo-view {
  padding: 20px;
  min-height: 100vh;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}
</style>