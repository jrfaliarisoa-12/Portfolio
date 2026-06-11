<script setup>
import { profile } from '../data/profile';

const scripts = [
  'Bash',
  'Ansible',
  'Zabbix',
  'Nginx',
  'SNMP'
];

const experiences = [
  {
    entreprise: 'Stage Au Sien du CIDST Tsimbazaza',
    periode: 'Janvier 2026 - Mars 2026',
    poste: 'Administrateur Système et Réseaux',
    missions: [
      'Gestion de la sécurité informatique',
      'Administration des infrastructures réseau',
      'Surveillance des systèmes et serveurs',
      'Déploiement de politiques de sécurité',
      'Automatisation de tâches Linux avec Bash',
      'Optimisation des performances système'
    ]
  }
];
</script>

<template>
  <section id="experience" class="experience-section py-5">

    <div class="container">
      <div class="row align-items-center mb-5">
        <div class="col-lg-7" data-aos="fade-right">
          <!-- <span class="badge bg-soft-primary text-primary fs-6 mb-3 d-inline-flex align-items-center">
            <i class="bi bi-person-badge-fill me-2"></i>
            Profil technique
          </span> -->
          <h2 class="fw-bold mb-3">Expérience Système & Réseau Informatique</h2>
          <p class="text-muted mb-4">Administration de serveurs, automatisation et sécurité réseau avec des scripts professionnels.</p>

          <div class="row g-3 mb-4">
            <div class="col-6">
              <div class="info-card p-3 rounded-4 border border-1">
                <h3 class="mb-1">Stage CIDST</h3>
                <p class="mb-0 text-muted small">Administration et sécurité</p>
              </div>
            </div>
            <div class="col-6">
              <div class="info-card p-3 rounded-4 border border-1">
                <h3 class="mb-1">Scripts Bash</h3>
                <p class="mb-0 text-muted small">Automatisation et maintenance</p>
              </div>
            </div>
          </div>

          <div>
            <h6 class="mb-3">Scripts, outils et technologies</h6>
            <div class="d-flex flex-wrap gap-2">
              <span v-for="script in scripts" :key="script" class="badge bg-secondary-subtle text-body">{{ script }}</span>
            </div>
          </div>
        </div>

        <div class="col-lg-5 text-center" data-aos="fade-left">
          <div class="hero-image-wrapper">
            <img 
              :src="profile.photo" 
              :alt="profile.nom" 
              class="hero-image" />
          </div>
        </div>
      </div>

      <div
        class="text-center mb-5"
        data-aos="fade-up"
      >
        <h2 class="fw-bold">
          <i class="bi bi-briefcase-fill me-2"></i>
          Expériences Professionnelles
        </h2>

        <p class="text-muted">
          Mon parcours professionnel et les missions réalisées.
        </p>
      </div>

      <div class="timeline">

        <div
          v-for="exp in experiences"
          :key="exp.entreprise"
          class="timeline-item"
          data-aos="fade-right"
        >

          <div class="timeline-dot"></div>

          <div class="experience-card">

            <div class="d-flex justify-content-between flex-wrap">

              <h4 class="fw-bold">
                {{ exp.poste }}
              </h4>

              <span class="badge bg-primary">
                {{ exp.periode }}
              </span>

            </div>

            <h5 class="text-primary mt-2">
              <i class="bi bi-building me-2"></i>
              {{ exp.entreprise }}
            </h5>

            <hr>

            <h6>
              Missions réalisées :
            </h6>

            <ul class="list-unstyled">

              <li
                v-for="mission in exp.missions"
                :key="mission"
                class="mb-2"
              >
                <i class="bi bi-check-circle-fill text-success me-2"></i>
                {{ mission }}
              </li>

            </ul>

          </div>

        </div>

      </div>

    </div>

  </section>
</template>

<style scoped>

.experience-section {
  background: #f8fafc;
}

.info-card {
  background: rgba(59, 130, 246, 0.08);
}

.timeline {
  position: relative;
  max-width: 900px;
  margin: auto;
}

.timeline::before {
  content: "";

  position: absolute;

  left: 20px;

  top: 0;

  width: 4px;

  height: 100%;

  background: #0d6efd;
}

.timeline-item {
  position: relative;

  padding-left: 60px;

  margin-bottom: 40px;
}

.timeline-dot {
  position: absolute;

  left: 10px;

  top: 20px;

  width: 24px;

  height: 24px;

  background: #0d6efd;

  border-radius: 50%;

  border: 4px solid white;

  box-shadow: 0 0 10px rgba(13,110,253,0.5);
}

.experience-card {
  background: white;

  padding: 25px;

  border-radius: 20px;

  box-shadow: 0 8px 20px rgba(0,0,0,0.08);

  transition: all .4s ease;
}

.experience-card:hover {
  transform: translateY(-8px);

  box-shadow: 0 15px 35px rgba(0,0,0,0.15);
}

.badge {
  font-size: 0.85rem;
  padding: 10px;
}

@media (max-width: 768px) {

  .timeline::before {
    left: 15px;
  }

  .timeline-item {
    padding-left: 45px;
  }

}

</style>