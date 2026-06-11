<script setup>
import HeroSection from "../components/HeroSection.vue";
</script>

<template>
  <HeroSection />

  <section class="home-highlights py-5">
    <div class="container">
      <div class="text-center mb-5" data-aos="fade-up">
        <h2 class="fw-bold section-title">Compétences & services</h2>
        <p class="text-muted mx-auto" style="max-width: 720px;">
          J'accompagne des projets systèmes et réseaux avec des solutions Linux, sécurité,
          automatisation et support opérationnel.
        </p>
      </div>

      <div class="row g-4">
        <div class="col-md-6 col-lg-3" data-aos="fade-up" data-aos-delay="100">
          <div class="feature-card p-4 text-center h-100">
            <i class="bi bi-terminal-fill display-6 text-primary"></i>
            <h5 class="mt-3 mb-2">Administration Linux</h5>
            <p class="text-muted">Installation, configuration et supervision des serveurs.</p>
          </div>
        </div>
        <div class="col-md-6 col-lg-3" data-aos="fade-up" data-aos-delay="150">
          <div class="feature-card p-4 text-center h-100">
            <i class="bi bi-shield-lock-fill display-6 text-success"></i>
            <h5 class="mt-3 mb-2">Cybersécurité</h5>
            <p class="text-muted">Protection des infrastructures et audit des configurations.</p>
          </div>
        </div>
        <div class="col-md-6 col-lg-3" data-aos="fade-up" data-aos-delay="200">
          <div class="feature-card p-4 text-center h-100">
            <i class="bi bi-gear-fill display-6 text-info"></i>
            <h5 class="mt-3 mb-2">Automatisation</h5>
            <p class="text-muted">Scripting et déploiement pour gagner en fiabilité et réactivité.</p>
          </div>
        </div>
        <div class="col-md-6 col-lg-3" data-aos="fade-up" data-aos-delay="250">
          <div class="feature-card p-4 text-center h-100">
            <i class="bi bi-people-fill display-6 text-warning"></i>
            <h5 class="mt-3 mb-2">Support Proactif</h5>
            <p class="text-muted">Accompagnement opérationnel et résolution des incidents.</p>
          </div>
        </div>
      </div>
    </div>
  </section>

  <section class="home-cta bg-light py-5">
    <div class="container">
      <div class="row align-items-center">
        <div class="col-lg-7" data-aos="fade-right">
          <h2 class="fw-bold mb-3">Prêt à donner vie à votre infrastructure ?</h2>
          <p class="text-muted mb-4">
            Je transforme vos besoins systèmes et réseaux en solutions concrètes, fiables et évolutives.
          </p>
          <div class="d-flex flex-wrap gap-3">
            <a href="/contact" class="btn btn-primary btn-lg">Contactez-moi</a>
            <a href="/projects" class="btn btn-outline-primary btn-lg">Voir mes projets</a>
          </div>
        </div>
        <div class="col-lg-5" data-aos="fade-left">
          <div class="cta-card p-4 rounded-4 shadow-sm">
            <div class="cta-stat mb-4">
              <h3 class="mb-1">12+</h3>
              <p class="mb-0 text-muted">Projets réalisés</p>
            </div>
            <div class="cta-stat mb-4">
              <h3 class="mb-1">18+</h3>
              <p class="mb-0 text-muted">Outils maîtrisés</p>
            </div>
            <div class="cta-stat mb-0">
              <h3 class="mb-1">3 ans</h3>
              <p class="mb-0 text-muted">d’expérience</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>