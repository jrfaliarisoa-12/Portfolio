<template>
  <div
    v-if="show"
    class="toast-notification shadow-lg"
    :class="type"
    role="alert"
    aria-live="assertive"
    aria-atomic="true"
  >
    <div class="toast-body">
      <strong>{{ title }}</strong>
      <p class="mb-0">{{ message }}</p>
    </div>
  </div>
</template>

<script setup>
import { defineProps, computed } from 'vue';
const props = defineProps({
  message: String,
  type: { type: String, default: 'success' },
  show: { type: Boolean, default: false }
});

const title = computed(() => {
  return props.type === 'success' ? 'Succès' : 'Information';
});
</script>
