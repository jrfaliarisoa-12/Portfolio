<script setup>
import { ref, onMounted, provide } from 'vue';
import Navbar from './components/Navbar.vue';
import Footer from './components/Footer.vue';
import Loader from './components/Loader.vue';
import BackToTop from './components/BackToTop.vue';
import ToastNotification from './components/ToastNotification.vue';

// État global de l'application
const theme = ref('light');
const loading = ref(true);
const toastMessage = ref('');
const toastType = ref('success');
const showToast = ref(false);

const updateTheme = () => {
  document.documentElement.dataset.theme = theme.value;
  document.documentElement.classList.toggle('dark-theme', theme.value === 'dark');
};

const toggleTheme = () => {
  theme.value = theme.value === 'light' ? 'dark' : 'light';
  localStorage.setItem('portfolio-theme', theme.value);
  updateTheme();
};

const showToastMessage = (message, type = 'success') => {
  toastMessage.value = message;
  toastType.value = type;
  showToast.value = true;
  window.setTimeout(() => {
    showToast.value = false;
  }, 4200);
};

provide('showToast', showToastMessage);

onMounted(() => {
  // Charger le thème sauvegardé ou détecter la préférence système
  const storedTheme = localStorage.getItem('portfolio-theme');
  theme.value = storedTheme || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  updateTheme();
  
  // Simuler le chargement initial
  setTimeout(() => {
    loading.value = false;
  }, 700);
});
</script>

<template>
  <Loader :visible="loading" />

  <div v-show="!loading" class="app-shell">
    <Navbar :theme="theme" @toggle-theme="toggleTheme" />
    <main class="app-content">
      <router-view />
    </main>
    <Footer />
    <BackToTop />
    <ToastNotification :message="toastMessage" :type="toastType" :show="showToast" />
  </div>
</template>