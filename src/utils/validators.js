/**
 * Fonctions de validation utilitaires
 */

import { VALIDATION_RULES } from '../config/constants';

/**
 * Valide une adresse email
 * @param {string} email - L'email à valider
 * @returns {boolean}
 */
export const validateEmail = (email) => {
  return VALIDATION_RULES.EMAIL_REGEX.test(email);
};

/**
 * Valide la longueur minimale d'un texte
 * @param {string} text - Le texte à valider
 * @param {number} minLength - La longueur minimale
 * @returns {boolean}
 */
export const validateMinLength = (text, minLength = VALIDATION_RULES.MIN_MESSAGE_LENGTH) => {
  return text && text.trim().length >= minLength;
};

/**
 * Valide les champs obligatoires d'un formulaire
 * @param {object} fields - Objet contenant les champs à valider
 * @returns {boolean}
 */
export const validateRequiredFields = (fields) => {
  return Object.values(fields).every(field => field && field.toString().trim() !== '');
};

/**
 * Nettoie et formate un texte
 * @param {string} text - Le texte à nettoyer
 * @returns {string}
 */
export const sanitizeText = (text) => {
  return text.trim().replace(/\s+/g, ' ');
};

export default {
  validateEmail,
  validateMinLength,
  validateRequiredFields,
  sanitizeText,
};
