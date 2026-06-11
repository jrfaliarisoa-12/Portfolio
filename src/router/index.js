import { createRouter, createWebHistory } from 'vue-router';

import Home from '../views/Home.vue';
import About from '../views/About.vue';
import Skills from '../views/Skills.vue';
import Experience from '../views/Experience.vue';
import Education from '../views/Education.vue';
import Projects from '../views/Projects.vue';
import Certifications from '../views/Certifications.vue';
import Contact from '../views/Contact.vue';

const router = createRouter({
  history: createWebHistory(),

  routes: [
    { path: "/", component: Home },
    { path: "/about", component: About },
    { path: "/skills", component: Skills },
    { path: "/experience", component: Experience },
    { path: "/education", component: Education },
    { path: '/projects', component: Projects },
    { path: '/certifications', component: Certifications },
    { path: '/contact', component: Contact },
  ],
});

export default router;