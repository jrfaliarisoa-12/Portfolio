<script setup>
import { inject, reactive, ref } from 'vue';
const showToast = inject('showToast', () => {});

const form = reactive({
  nom: '',
  email: '',
  sujet: '',
  message: ''
});
const sending = ref(false);

const validateEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

const envoyerMessage = () => {
  if (!form.nom || !form.email || !form.sujet || !form.message) {
    return showToast('Veuillez compléter tous les champs.', 'info');
  }

  if (!validateEmail(form.email)) {
    return showToast('Veuillez entrer une adresse email valide.', 'error');
  }

  if (form.message.length < 10) {
    return showToast('Le message doit contenir au moins 10 caractères.', 'info');
  }

  sending.value = true;
  setTimeout(() => {
    sending.value = false;
    showToast('Merci ! Votre message a bien été envoyé.', 'success');
    form.nom = '';
    form.email = '';
    form.sujet = '';
    form.message = '';
  }, 1300);
};
</script>

<template>
  <section id="contact" class="contact-section py-5">
    <div class="container">
      <div class="text-center mb-5" data-aos="fade-up">
        <h2 class="fw-bold">Contact</h2>
        <p class="text-muted">Une question, un projet ou une collaboration ? Écrivons ensemble.</p>
      </div>

      <div class="row g-4">
        <div class="col-lg-5" data-aos="fade-right">
          <div class="contact-info p-4 rounded-4 shadow-sm h-100">
            <h3 class="mb-4">Restons en contact</h3>
            <p class="text-muted mb-4">Disponible pour des missions en administration système, réseaux, cybersécurité et développement web.</p>
            <div class="contact-item mb-3">
              <i class="bi bi-envelope-fill"></i>
              <span>faliarisoa12@gmail.com</span>
            </div>
            <div class="contact-item mb-3">
              <i class="bi bi-telephone-fill"></i>
              <span>+261 38 80 57 649</span>
            </div>
            <div class="contact-item mb-3">
              <i class="bi bi-geo-alt-fill"></i>
              <span>Andina, Ambositra, Madagascar</span>
            </div>
            <div class="d-flex gap-3 mt-4">
              <a class="social-icon" href="https://github.com/" target="_blank" rel="noreferrer"><i class="bi bi-github"></i></a>
              <a class="social-icon" href="https://linkedin.com/" target="_blank" rel="noreferrer"><i class="bi bi-linkedin"></i></a>
              <a class="social-icon" href="mailto:faliarisoa12@gmail.com"><i class="bi bi-envelope-fill"></i></a>
            </div>
          </div>
        </div>
        <div class="col-lg-7" data-aos="fade-left">
          <form @submit.prevent="envoyerMessage" class="contact-form p-4 rounded-4 shadow-sm bg-white">
            <div class="row g-3 mb-3">
              <div class="col-md-6">
                <input v-model="form.nom" type="text" class="form-control" placeholder="Votre nom" required />
              </div>
              <div class="col-md-6">
                <input v-model="form.email" type="email" class="form-control" placeholder="Votre email" required />
              </div>
            </div>
            <div class="mb-3">
              <input v-model="form.sujet" type="text" class="form-control" placeholder="Sujet" required />
            </div>
            <div class="mb-3">
              <textarea v-model="form.message" rows="6" class="form-control" placeholder="Votre message" required></textarea>
            </div>
            <button class="btn btn-primary w-100" type="submit" :disabled="sending">
              <span v-if="sending"><i class="bi bi-arrow-repeat me-2 spinning"></i>Envoi en cours...</span>
              <span v-else>Envoyer le message</span>
            </button>
          </form>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.contact-section {
  background: linear-gradient(135deg, #f8fafc, #eef2ff);
  padding: 80px 0;
}

.contact-section h2 {
  font-size: 2.5rem;
  letter-spacing: 1px;
  color: #0f172a;
}

.contact-section p.text-muted {
  font-size: 1.05rem;
}

.contact-info {
  background: #ffffff;
  padding: 30px;
  border-radius: 22px;
  box-shadow: 0 16px 40px rgba(15, 23, 42, 0.08);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  height: 100%;
}

.contact-info:hover {
  transform: translateY(-5px);
  box-shadow: 0 24px 50px rgba(15, 23, 42, 0.12);
}

.contact-info h3 {
  font-weight: 700;
  color: #0f172a;
}

.contact-info p {
  color: #475569;
}

.contact-item {
  display: flex;
  align-items: center;
  gap: 12px;
  color: #334155;
  font-weight: 500;
}

.contact-item i {
  color: #2563eb;
  font-size: 1.2rem;
}

.social-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 44px;
  border-radius: 14px;
  background: #f8fafc;
  color: #0f172a;
  transition: transform 0.3s ease, background 0.3s ease;
}

.social-icon:hover {
  transform: translateY(-3px);
  background: #2563eb;
  color: #ffffff;
}

.contact-form {
  border-radius: 22px;
  background: #ffffff;
  box-shadow: 0 16px 40px rgba(15, 23, 42, 0.08);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.contact-form:hover {
  transform: translateY(-3px);
  box-shadow: 0 24px 50px rgba(15, 23, 42, 0.12);
}

.form-control {
  border-radius: 14px;
  border: 1px solid #e2e8f0;
  padding: 14px 16px;
  transition: border-color 0.3s ease, box-shadow 0.3s ease;
}

.form-control:focus {
  border-color: #2563eb;
  box-shadow: 0 0 0 0.2rem rgba(37, 99, 235, 0.15);
}

.btn-primary {
  background: linear-gradient(135deg, #2563eb, #1d4ed8);
  border: none;
  padding: 14px;
  font-weight: 600;
  border-radius: 14px;
}

.btn-primary:hover {
  transform: translateY(-2px);
  box-shadow: 0 14px 25px rgba(37, 99, 235, 0.2);
}

.spinning {
  animation: spin 1s linear infinite;
}

@keyframes spin {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}
</style>