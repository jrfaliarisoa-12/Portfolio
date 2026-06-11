<script setup>
/**
 * Navbar Component
 * Barre de navigation responsive avec support du menu mobile et thème
 */
import { computed } from 'vue';
const props = defineProps({
  theme: { type: String, default: 'light' }
});
const emit = defineEmits(['toggle-theme']);
const themeIcon = computed(() => (props.theme === 'dark' ? 'bi-sun-fill' : 'bi-moon-stars-fill'));
const themeLabel = computed(() => (props.theme === 'dark' ? 'Mode clair' : 'Mode sombre'));
</script>

<template>
  <nav class="navbar navbar-expand-lg navbar-light bg-transparent sticky-top">
    <div class="container-fluid px-3">
      <router-link class="navbar-brand d-flex align-items-center gap-2" to="/">
        <img src="/images/FL.png" alt="Logo" width="50" height="50" class="rounded-circle" />
        <span class="fw-bold">PortFolio</span>
      </router-link>

      <button
        class="navbar-toggler"
        type="button"
        data-bs-toggle="collapse"
        data-bs-target="#navbarMenu"
        aria-controls="navbarMenu"
        aria-expanded="false"
        aria-label="Toggle navigation"
      >
        <span class="navbar-toggler-icon"></span>
      </button>

      <div class="collapse navbar-collapse" id="navbarMenu">
        <ul class="navbar-nav ms-auto align-items-lg-center">
          <li class="nav-item">
            <router-link class="nav-link fw-semibold" to="/about">
              <i class="bi bi-person-circle me-1"></i>
              A propos
            </router-link>
          </li>

          <li class="nav-item">
            <router-link class="nav-link fw-semibold" to="/skills">
              <i class="bi bi-tools me-1"></i>
              Compétences
            </router-link>
          </li>

          <li class="nav-item">
            <router-link class="nav-link fw-semibold" to="/experience">
              <i class="bi bi-briefcase-fill me-1"></i>
              Expériences
            </router-link>
          </li>

          <li class="nav-item">
            <router-link class="nav-link fw-semibold" to="/education">
              <i class="bi bi-mortarboard-fill me-1"></i>
              Formations
            </router-link>
          </li>

          <li class="nav-item">
            <router-link class="nav-link fw-semibold" to="/projects">
              <i class="bi bi-folder-fill me-1"></i>
              Projets
            </router-link>
          </li>

          <li class="nav-item">
            <router-link class="nav-link fw-semibold" to="/certifications">
              <i class="bi bi-patch-check-fill me-1"></i>
              Certifications
            </router-link>
          </li>

          <li class="nav-item">
            <router-link class="nav-link fw-semibold" to="/contact">
              <i class="bi bi-envelope-fill me-1"></i>
              Contact
            </router-link>
          </li>
        </ul>
      </div>
    </div>
  </nav>
</template>

<style scoped>
.navbar {
  padding: 0.5rem 0;
}

.navbar-brand {
  font-size: 1.1rem;
  font-weight: 600;
}

.nav-link {
  padding: 0.5rem 0.75rem !important;
  transition: all 0.3s ease;
}

.nav-link:hover {
  color: var(--bs-primary) !important;
}

.nav-link.router-link-active {
  color: var(--bs-primary) !important;
  font-weight: 700;
}

/* Mobile responsive adjustments */
@media (max-width: 991.98px) {
  .navbar-brand {
    font-size: 1rem;
  }

  .navbar-brand img {
    width: 40px !important;
    height: 40px !important;
  }

  .navbar-collapse {
    margin-top: 1rem;
    background: rgba(255, 255, 255, 0.95);
    border-radius: 0.5rem;
    padding: 1rem;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  }

  .navbar-nav {
    flex-direction: column;
    gap: 0.5rem !important;
  }

  .nav-link {
    padding: 0.75rem 0.5rem !important;
  }
}

@media (max-width: 576px) {
  .navbar-brand span {
    display: none;
  }

  .navbar-brand {
    gap: 0 !important;
  }
}
</style>