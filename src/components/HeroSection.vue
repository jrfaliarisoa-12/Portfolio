<script setup>
import { profile } from '../data/profile';
</script>

<template>
  <section class="hero-section">
    <div class="container">
      <div class="row align-items-center">
        <div class="col-lg-6" data-aos="fade-right">
          <h4 class="hero-title mb-3">
            Bonjour, je suis <span>{{ profile.nom }}</span>
          </h4>
          <p class="hero-subtitle mb-4">{{ profile.titre }}</p>
          <p class="hero-description mb-4">
            {{ profile.sousTitre }}
          </p>
          <div class="d-flex flex-wrap gap-3 align-items-center mb-5">
            <a :href="profile.cv" class="btn btn-primary btn-lg" download>
              <i class="bi bi-download me-2"></i> Télécharger CV
            </a>
            <router-link to="/projects" class="btn btn-outline-primary btn-lg">
              <i class="bi bi-folder-fill me-2"></i> Voir les projets
            </router-link>
            <router-link to="/contact" class="btn btn-secondary btn-lg">
              <i class="bi bi-envelope-fill me-2"></i> Me contacter
            </router-link>
          </div>
          <!-- <div class="row g-3">
            <div class="col-4">
              <div class="hero-card shadow-sm">
                <p class="small text-muted mb-1">Projets livrés</p>
                <h3 class="mb-0">12+</h3>
              </div>
            </div>
            <div class="col-4">
              <div class="hero-card shadow-sm">
                <p class="small text-muted mb-1">Outils maîtrisés</p>
                <h3 class="mb-0">18+</h3>
              </div>
            </div>
            <div class="col-4">
              <div class="hero-card shadow-sm">
                <p class="small text-muted mb-1">Années d’expérience</p>
                <h3 class="mb-0">3</h3>
              </div>
            </div>
          </div> -->
        </div>
        <div class="col-lg-6 text-center" data-aos="fade-left">
          <div class="hero-image-wrapper">
            <img 
              :src="profile.photo" 
              alt="Photo de profil de Faliarisoa Zafindrasoja" 
              class="hero-image"
              loading="lazy"
              fetchpriority="high" />
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
