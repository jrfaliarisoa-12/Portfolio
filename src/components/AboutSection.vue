<template>
  <section id="about" class="about-section">

    <div class="container">

      <!-- Titre -->

      <div
        class="text-center"
        data-aos="fade-up"
      >
        <h2 class="fw-bold section-title">
          Biographie professionnelle
        </h2>

        <p class="text-muted">
          Découvrez mon parcours académique, mes compétences et mes ambitions professionnelles.
        </p>
      </div>

      <div class="row align-items-center mt-4">

        <!-- Présentation -->

        <div
          class="col-lg-6 mb-4"
          data-aos="fade-right"
        >

          <div class="about-card">

            <h3 class="mb-4">
              <i class="bi bi-person-circle me-2"></i>
              Qui suis-je ?
            </h3>

            <p>
              Je suis <strong>Faliarisoa Zafindrasoja Charlot Robert</strong>,
              étudiant en troisième année de Licence Professionnelle
              Systèmes et Réseaux Informatiques de l'Universite d'Amorin'i Mania(UNIVAM).
            </p>

            <p>
              Passionné par l'administration système,
              la cybersécurité, le développement web
              et l'automatisation des infrastructures Linux.
            </p>

            <p>
              Mon objectif est de devenir un expert en
              sécurité informatique, administration des systèmes
              et protection des infrastructures numériques.
            </p>

            <div class="mt-4">

              <span class="badge bg-primary me-2 mb-2">
                Linux
              </span>

              <span class="badge bg-success me-2 mb-2">
                Cybersécurité
              </span>

              <span class="badge bg-info me-2 mb-2">
                Réseaux
              </span>

              <span class="badge bg-warning text-dark me-2 mb-2">
                Python
              </span>

              <span class="badge bg-dark me-2 mb-2">
                Dev Web
              </span>

            </div>

          </div>

        </div>

        <!-- Informations personnelles -->

        <div
          class="col-lg-6 mb-4"
          data-aos="fade-left"
        >

          <div class="card shadow border-0 info-card">

            <div class="card-body p-4">

              <h4 class="mb-4">
                <i class="bi bi-info-circle-fill me-2"></i>
                Informations personnelles
              </h4>

              <div class="info-item">
                <i class="bi bi-person-fill"></i>
                <span>
                  <strong>Nom :</strong>
                  Faliarisoa Zafindrasoja Charlot Robert
                </span>
              </div>

              <div class="info-item">
                <i class="bi bi-envelope-fill"></i>
                <span>
                  <strong>Email :</strong>
                  faliarisoa12@gmail.com
                </span>
              </div>

              <div class="info-item">
                <i class="bi bi-telephone-fill"></i>
                <span>
                  <strong>Téléphone :</strong>
                  +261 38 80 576 49
                </span>
              </div>

              <div class="info-item">
                <i class="bi bi-geo-alt-fill"></i>
                <span>
                  <strong>Adresse :</strong>
                  Andina, Ambositra, Madagascar
                </span>
              </div>

              <div class="info-item">
                <i class="bi bi-mortarboard-fill"></i>
                <span>
                  <strong>Niveau :</strong>
                  Licence Professionnelle SRI (L3)
                </span>
              </div>

            </div>

          </div>

        </div>

      </div>

      <div class="row g-4 mt-5">
        <div class="col-lg-6" data-aos="fade-up">
          <div class="about-card p-4">
            <h3 class="mb-4">
              <i class="bi bi-flag-fill me-2"></i>
              Mes objectifs
            </h3>
            <ul class="about-list text-muted">
              <li>Développer des infrastructures Linux stables et sécurisées.</li>
              <li>Automatiser les opérations pour gagner en efficacité.</li>
              <li>Renforcer la protection des réseaux et des systèmes.</li>
              <li>Réaliser des solutions utiles pour les utilisateurs finaux.</li>
            </ul>
          </div>
        </div>

        <div class="col-lg-6" data-aos="fade-up">
          <div class="about-card p-4">
            <h3 class="mb-4">
              <i class="bi bi-heart-fill me-2"></i>
              Valeurs professionnelles
            </h3>
            <div class="d-flex flex-wrap gap-2 mb-3">
              <span class="badge bg-secondary">Rigueur</span>
              <span class="badge bg-secondary">Curiosité</span>
              <span class="badge bg-secondary">Esprit d’équipe</span>
              <span class="badge bg-secondary">Sens du service</span>
              <span class="badge bg-secondary">Adaptabilité</span>
            </div>
            <p class="text-muted mb-0">
              Je construis des solutions fiables en m’appuyant sur l’écoute, l’entraide et une approche pragmatique.
            </p>
          </div>
        </div>
      </div>

    </div>

  </section>
</template>

<style scoped>

.about-section {
  background: #f8fafc;
}

/* Titre */

.section-title {
  color: #0f172a;
  font-size: 2.5rem;
}

/* Carte présentation */

.about-card {
  background: white;
  padding: 10px;
  border-radius: 20px;

  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.08);

  transition: all 0.4s ease;
}

.about-card:hover {
  transform: translateY(-8px);

  box-shadow: 0 15px 35px rgba(0, 0, 0, 0.15);
}

/* Carte informations */

.info-card {
  border-radius: 20px;

  transition: all 0.4s ease;
}

.info-card:hover {
  transform: translateY(-8px);

  box-shadow: 0 15px 35px rgba(0, 0, 0, 0.15);
}

/* Informations */

.info-item {
  display: flex;
  align-items: center;

  margin-bottom: 18px;
}

.info-item i {
  color: #0d6efd;

  font-size: 1.2rem;

  width: 35px;
}

/* Badges */

.badge {
  font-size: 0.9rem;

  padding: 10px 15px;

  transition: all 0.3s ease;
}

.badge:hover {
  transform: scale(1.1);
}

/* Responsive */

@media (max-width: 768px) {

  .section-title {
    font-size: 2rem;
  }

  .about-card,
  .info-card {
    margin-bottom: 20px;
  }

}

</style>