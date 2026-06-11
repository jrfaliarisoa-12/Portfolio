<script setup>
import { certifications } from '../data/certifications';
</script>

<template>
  <section id="certifications" class="bg-light">
    <div class="container">
      <div class="row align-items-center mb-5 g-4" data-aos="fade-up">
        <div class="col-lg-7">
          <span class="badge bg-soft-primary text-primary fs-6 mb-3 d-inline-flex align-items-center">
            <i class="bi bi-award-fill me-2"></i>
            Certifications & reconnaissances
          </span>
          <h2 class="fw-bold mb-3">Certifications clés</h2>
          <p class="text-muted mx-auto" style="max-width: 680px;">
            Certifications qui renforcent mes compétences en administration Linux, sécurité des réseaux et surveillance des infrastructures.
          </p>
        </div>

        <div class="col-lg-5">
          <div class="summary-card p-4 rounded-4 shadow-sm bg-white">
            <div class="d-flex align-items-center justify-content-between mb-3">
              <div>
                <p class="text-muted small mb-1">Total de certificats</p>
                <h3 class="mb-0">{{ certifications.length }}</h3>
              </div>
              <i class="bi bi-award-fill fs-1 text-primary"></i>
            </div>
            <p class="text-secondary mb-3">Des reconnaissances obtenues sur des thèmes clés : Linux, cybersécurité et administration réseau.</p>
            <div class="d-flex flex-wrap gap-2">
              <span class="badge bg-secondary-subtle text-body">Linux</span>
              <span class="badge bg-secondary-subtle text-body">Réseaux</span>
              <span class="badge bg-secondary-subtle text-body">Sécurité</span>
            </div>
          </div>
        </div>
      </div>

      <div class="row g-4 justify-content-center">
        <div
          v-for="certification in certifications"
          :key="certification.title"
          class="col-md-6 col-lg-4"
          data-aos="fade-up"
        >
          <div class="card h-100 shadow-sm certification-card">
            <div class="card-body d-flex flex-column">
              <div class="d-flex align-items-center justify-content-between mb-3">
                <div class="badge bg-primary-subtle text-primary certification-icon">
                  <i :class="['bi', certification.icon, 'fs-4']"></i>
                </div>
                <span class="badge bg-success text-white">{{ certification.year }}</span>
              </div>

              <h5 class="card-title fw-bold">{{ certification.title }}</h5>
              <p class="text-muted mb-3 small">{{ certification.issuer }}</p>

              <div class="certification-tags mb-3">
                <span
                  v-for="tag in certification.tags"
                  :key="tag"
                  class="badge bg-secondary-subtle text-body"
                >
                  {{ tag }}
                </span>
              </div>

              <p class="card-text text-secondary mb-4">{{ certification.description }}</p>

              <div class="mt-auto" v-if="certification.url">
                <a
                  :href="certification.url"
                  target="_blank"
                  rel="noopener"
                  class="btn btn-outline-primary btn-sm"
                >
                  Voir la certification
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
.certification-card {
  border: none;
  border-radius: 24px;
  transition: transform 0.35s ease, box-shadow 0.35s ease;
}

.certification-card:hover {
  transform: translateY(-8px);
  box-shadow: 0 24px 50px rgba(15, 23, 42, 0.12);
}

.certification-icon {
  width: 54px;
  height: 54px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border-radius: 18px;
}

.summary-card {
  min-height: 180px;
}

.certification-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.bg-primary-subtle {
  background: rgba(13, 110, 253, 0.08);
}

.card-body {
  min-height: 280px;
}

.btn-sm {
  min-width: 170px;
}

</style>