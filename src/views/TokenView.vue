<template>
  <div class="token-view">
    <TokenComponent />
  </div>
</template>

<script>
import TokenComponent from '@/components/TokenComponent.vue';

export default {
  name: 'TokenView',
  components: {
    TokenComponent
  }
}
</script>

<style scoped>
.token-view {
  padding: 20px;
  min-height: 100vh;
  background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
}
</style>