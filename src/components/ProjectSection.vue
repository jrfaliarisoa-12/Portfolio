<script setup>
import { ref, computed } from 'vue';
import { projects } from '../data/projects';

const selectedCategory = ref('Tous');
const categories = computed(() => ['Tous', ...new Set(projects.map((project) => project.categorie))]);
const filteredProjects = computed(() => {
  return selectedCategory.value === 'Tous'
    ? projects
    : projects.filter((project) => project.categorie === selectedCategory.value);
});
</script>

<template>

  <section id="projects" class="projects-section py-5">

    <div class="container">

      <!-- Titre -->

      <div
        class="text-center mb-5"
        data-aos="fade-up"
      >

        <h2 class="fw-bold">
          <i class="bi bi-folder-fill me-2"></i>
          Mes Projets
        </h2>

        <p class="text-muted">
          Quelques réalisations académiques et professionnelles.
        </p>

      </div>

      <div class="project-filters d-flex flex-wrap justify-content-center gap-2 mb-4" data-aos="fade-up">
        <button
          v-for="category in categories"
          :key="category"
          type="button"
          class="btn btn-outline-primary btn-sm"
          :class="{ active: selectedCategory === category }"
          @click="selectedCategory = category"
        >
          {{ category }}
        </button>
      </div>

      <div class="row gy-4">
        <div v-for="project in filteredProjects" :key="project.id" class="col-xl-4 col-lg-6" data-aos="zoom-in">
          <div class="project-card h-100 shadow-sm rounded-4 overflow-hidden">
            <div class="project-image position-relative overflow-hidden">
              <img :src="project.image" :alt="project.titre" class="w-100 h-100" />
              <div class="project-badge">{{ project.categorie }}</div>
            </div>
            <div class="project-body p-4">
              <h4 class="mb-2">{{ project.titre }}</h4>
              <p class="text-muted mb-3">{{ project.description }}</p>
              <div class="mb-3 project-features">
                <span v-for="feature in project.features" :key="feature" class="badge bg-secondary-subtle text-body me-2 mb-2">{{ feature }}</span>
              </div>
              <div class="mb-3">
                <span v-for="tech in project.technologies" :key="tech" class="badge bg-primary text-white me-2 mb-2">{{ tech }}</span>
              </div>
              <div class="d-flex gap-2 flex-wrap">
                <a :href="project.github" target="_blank" class="btn btn-outline-dark btn-sm flex-fill">
                  <i class="bi bi-github me-2"></i> GitHub
                </a>
                <a :href="project.demo" target="_blank" class="btn btn-primary btn-sm flex-fill">
                  <i class="bi bi-box-arrow-up-right me-2"></i> Démo
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

    </div>

  </section>

</template>

<style scoped>


.project-filters button.active {
  background: #2563eb;
  color: #ffffff;
  border-color: #2563eb;
}

.project-card {
  background: #ffffff;
  border: 1px solid rgba(15, 23, 42, 0.08);
  transition: transform 0.35s ease, box-shadow 0.35s ease;
}

.project-card:hover {
  transform: translateY(-8px);
  box-shadow: 0 20px 45px rgba(15, 23, 42, 0.12);
}

.project-image {
  min-height: 220px;
}

.project-image img {
  object-fit: cover;
  height: 100%;
  transition: transform 0.4s ease;
}

.project-card:hover .project-image img {
  transform: scale(1.05);
}

.project-badge {
  position: absolute;
  top: 16px;
  left: 16px;
  background: rgba(15, 23, 42, 0.85);
  color: #ffffff;
  border-radius: 999px;
  padding: 0.5rem 0.9rem;
  font-size: 0.8rem;
}

.project-body {
  padding: 1.5rem;
}

.project-features .badge {
  background: #eef2ff;
  color: #1d4ed8;
}
</style>