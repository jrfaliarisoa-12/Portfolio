<template>
  <button
    v-if="visible"
    class="back-to-top btn btn-primary btn-lg shadow-lg"
    type="button"
    @click="scrollTop"
    aria-label="Retour en haut"
  >
    <i class="bi bi-arrow-up-short"></i>
  </button>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue';
const visible = ref(false);

const updateVisibility = () => {
  visible.value = window.scrollY > 400;
};

const scrollTop = () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
};

onMounted(() => {
  updateVisibility();
  window.addEventListener('scroll', updateVisibility);
});

onUnmounted(() => {
  window.removeEventListener('scroll', updateVisibility);
});
</script>
