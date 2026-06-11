<template>
  <div v-if="visible" class="loader-overlay">
    <div class="loader-box">
      <div class="spinner-border text-white" role="status">
        <span class="visually-hidden">Chargement...</span>
      </div>
      <p class="mt-3">Préparation du portfolio...</p>
    </div>
  </div>
</template>

<script setup>
import { defineProps } from 'vue';
const props = defineProps({
  visible: { type: Boolean, default: true }
});
</script>
