/**
 * Configuration constants pour le portfolio
 */

export const APP_CONFIG = {
  APP_NAME: 'Mon Portfolio',
  APP_VERSION: '1.0.0',
  AUTHOR: 'Faliarisoa Zafindrasoja',
  DESCRIPTION: 'Portfolio professionnel en administration système, réseaux et développement web',
};

export const SOCIAL_LINKS = {
  GITHUB: 'https://github.com/faliarisoa',
  LINKEDIN: 'https://linkedin.com/in/faliarisoa',
  EMAIL: 'faliarisoa12@gmail.com',
  PHONE: '+261 38 80 57 649',
};

export const TOAST_DURATION = 4200; // ms

export const ANIMATION_DURATION = {
  FAST: 300,
  NORMAL: 500,
  SLOW: 700,
};

export const VALIDATION_RULES = {
  MIN_MESSAGE_LENGTH: 10,
  EMAIL_REGEX: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
};

export const API_ENDPOINTS = {
  // À configurer selon votre backend
  SEND_EMAIL: '/api/send-email',
  SUBSCRIBE: '/api/subscribe',
};
