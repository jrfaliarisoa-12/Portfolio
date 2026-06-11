<script setup>
import { profile } from '../data/profile';

const scripts = [
  'Linux',
  'Réseaux',
  'Virtualisation',
  'Cybersécurité',
  'Administration'
];

const formations = [
  {
    annee: '2025 - 2026',
    diplome: '3ème Année en Systèmes et Réseaux Informatiques (L3)',
    etablissement: "Université d'Amoron'i Mania",
    description:
      'Approfondissement des systèmes Linux, administration réseau, cybersécurité, virtualisation et développement web.',
    points: ['Configuration de serveurs Linux', 'Sécurisation des réseaux', 'Gestion de projets informatiques']
  },
  {
    annee: '2024 - 2025',
    diplome: '2ème Année en Systèmes et Réseaux Informatiques (L2)',
    etablissement: "Université d'Amoron'i Mania",
    description:
      'Étude des bases de données, réseaux informatiques, programmation et administration système.',
    points: ['Administration réseau', 'Scripting Bash', 'Gestion de bases de données']
  },
  {
    annee: '2023 - 2024',
    diplome: '1ère Année en Systèmes et Réseaux Informatiques (L1)',
    etablissement: "Université d'Amoron'i Mania",
    description:
      "Fondamentaux de l'informatique, algorithmes, programmation et architecture des systèmes.",
    points: ['Algorithmes', 'Programmation', 'Architecture des systèmes']
  },
  {
    annee: '2021 - 2022',
    diplome: 'Baccalauréat Série D',
    etablissement: 'Lycée Andina',
    description:
      'Formation scientifique avec spécialisation en mathématiques, physique et sciences naturelles.',
    points: ['Mathématiques avancées', 'Physique appliquée', 'Analyse scientifique']
  }
];
</script>

<template>
  <section id="education" class="education-section">
    <div class="container">
      <div class="row align-items-center mb-5">
        <div class="col-lg-7" data-aos="fade-right">
          <span class="badge bg-soft-success text-success fs-6 mb-3 d-inline-flex align-items-center">
            <i class="bi bi-mortarboard-fill me-2"></i>
            Formation & profil
          </span>
          <h2 class="fw-bold mb-3">Formation en Systèmes et Réseaux</h2>
          <p class="text-muted mb-4">Un parcours académique clair, axé sur l’administration système, le réseau et la cybersécurité.</p>

          <div class="row g-3 mb-4">
            <div class="col-md-4">
              <div class="info-card p-3 rounded-4 border border-1">
                <h3 class="mb-1">Infrastructure</h3>
                <p class="mb-0 text-muted small">Linux, serveurs, réseaux</p>
              </div>
            </div>
            <div class="col-md-4">
              <div class="info-card p-3 rounded-4 border border-1">
                <h3 class="mb-1">Sécurité</h3>
                <p class="mb-0 text-muted small">Pare-feu, VPN, protection</p>
              </div>
            </div>
            <div class="col-md-4">
              <div class="info-card p-3 rounded-4 border border-1">
                <h3 class="mb-1">Automatisation</h3>
                <p class="mb-0 text-muted small">Scripts, déploiement, monitoring</p>
              </div>
            </div>
          </div>

          <div>
            <h6 class="mb-3">Compétences clés</h6>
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

      <div class="text-center mb-5" data-aos="fade-up">
        <h2 class="fw-bold"><i class="bi bi-journal-bookmark-fill me-2"></i>Mon parcours académique</h2>
        <p class="text-muted">Chaque formation a apporté des compétences techniques et des réalisations concrètes.</p>
      </div>

      <div class="timeline">
        <div v-for="formation in formations" :key="formation.annee" class="timeline-item" data-aos="fade-left">
          <div class="timeline-dot"></div>
          <div class="education-card">
            <div class="d-flex justify-content-between flex-wrap">
              <h4 class="fw-bold">{{ formation.diplome }}</h4>
              <span class="badge bg-success">{{ formation.annee }}</span>
            </div>
            <h5 class="text-primary mt-3"><i class="bi bi-building me-2"></i>{{ formation.etablissement }}</h5>
            <hr />
            <p>{{ formation.description }}</p>
            <ul class="list-unstyled mb-0">
              <li v-for="point in formation.points" :key="point" class="mb-2">
                <i class="bi bi-check-circle-fill text-success me-2"></i>{{ point }}
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>


.info-card {
  background: rgba(16, 185, 129, 0.08);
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
  background: #198754;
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
  background: #198754;
  border-radius: 50%;
  border: 4px solid white;
  box-shadow: 0 0 10px rgba(25, 135, 84, 0.4);
}

.education-card {
  background: white;
  padding: 25px;
  border-radius: 20px;
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.08);
  transition: all 0.4s ease;
}

.education-card:hover {
  transform: translateY(-8px);
  box-shadow: 0 15px 35px rgba(0, 0, 0, 0.15);
}

.badge {
  padding: 10px;
  font-size: 0.85rem;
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
