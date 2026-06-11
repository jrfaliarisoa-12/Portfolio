<script setup>
import { profile } from '../data/profile';
import { skills } from '../data/skills';
</script>

<template>
  <section id="skills" class="skills-section py-5">
    <div class="container">
      <div class="row align-items-center gy-5">
        <div class="col-lg-6" data-aos="fade-right">
          <span class="badge bg-soft-primary text-primary fs-6 mb-3 d-inline-flex align-items-center">
            <i class="bi bi-lightning-charge-fill me-2"></i>
            Expertise & polyvalence
          </span>
          <h2 class="display-6 fw-bold mb-3">Compétences techniques</h2>
          <p class="text-muted mb-4">Je conçois, déploie et maintiens des solutions fiables en administration système, réseau, développement web et automatisation.</p>

          <div class="row g-3">
            <div class="col-6">
              <div class="info-card p-3 rounded-4 border border-1">
                <h3 class="mb-1">90+</h3>
                <p class="mb-0 text-muted small">Projets & automations</p>
              </div>
            </div>
            <div class="col-6">
              <div class="info-card p-3 rounded-4 border border-1">
                <h3 class="mb-1">8</h3>
                <p class="mb-0 text-muted small">Technologies principales</p>
              </div>
            </div>
            <div class="col-6">
              <div class="info-card p-3 rounded-4 border border-1">
                <h3 class="mb-1">24/7</h3>
                <p class="mb-0 text-muted small">Support et surveillance</p>
              </div>
            </div>
            <div class="col-6">
              <div class="info-card p-3 rounded-4 border border-1">
                <h3 class="mb-1">100%</h3>
                <p class="mb-0 text-muted small">Optimisation continue</p>
              </div>
            </div>
          </div>
        </div>

        <div class="col-lg-6 text-center" data-aos="fade-left">
          <div class="hero-image-wrapper">
            <img 
              :src="profile.photo" 
              :alt="profile.nom" 
              class="hero-image" />
          </div>
        </div>
      </div>
    </div>

    <div class="container mt-5">
      <div class="text-center mb-5" data-aos="fade-up">
        <h2 class="fw-bold"><i class="bi bi-code-slash me-2"></i>Mes compétences</h2>
        <p class="text-muted">Technologies et outils que j'utilise quotidiennement pour livrer des solutions professionnelles.</p>
      </div>

      <div class="row gy-4">
        <div v-for="skill in skills" :key="skill.category" class="col-lg-4 col-md-6">
          <div class="skill-card p-4 h-100 shadow-sm rounded-4" data-aos="zoom-in">
            <div class="d-flex align-items-center justify-content-between mb-3">
              <div>
                <h5 class="mb-1">{{ skill.category }}</h5>
                <small class="text-muted">{{ skill.subtitle }}</small>
              </div>
              <i :class="`bi ${skill.icon} fs-3 text-primary`"></i>
            </div>
            <div class="mb-3">
              <span v-for="tech in skill.technologies" :key="tech" class="badge bg-secondary-subtle text-body me-2 mb-2">{{ tech }}</span>
            </div>
            <div class="progress rounded-pill bg-light" style="height: 14px;">
              <div class="progress-bar bg-primary rounded-pill" role="progressbar" :style="{ width: skill.level + '%' }" :aria-valuenow="skill.level" aria-valuemin="0" aria-valuemax="100">
                {{ skill.level }}%
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.skills-section {
  background: #f8fafc;
}

.info-card {
  background: rgba(59, 130, 246, 0.08);
}

.skill-card {
  background: #ffffff;
  transition: transform 0.35s ease, box-shadow 0.35s ease;
}

.skill-card:hover {
  transform: translateY(-6px);
  box-shadow: 0 18px 40px rgba(15, 23, 42, 0.08);
}

.badge {
  padding: 0.65rem 0.9rem;
  font-size: 0.85rem;
}
</style>