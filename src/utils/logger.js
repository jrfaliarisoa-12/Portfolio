/**
 * Logger centralisé pour le portfolio
 * Logs visibles en développement, cachés en production
 */

const isDev = process.env.NODE_ENV === 'development';

const logger = {
  /**
   * Log d'information
   */
  info: (message, data = null) => {
    if (isDev) {
      console.info(`ℹ️ ${message}`, data || '');
    }
  },

  /**
   * Log de succès
   */
  success: (message, data = null) => {
    if (isDev) {
      console.log(`✅ ${message}`, data || '');
    }
  },

  /**
   * Log d'avertissement
   */
  warn: (message, data = null) => {
    console.warn(`⚠️ ${message}`, data || '');
  },

  /**
   * Log d'erreur
   */
  error: (message, error = null) => {
    console.error(`❌ ${message}`, error || '');
  },

  /**
   * Log de débogage
   */
  debug: (message, data = null) => {
    if (isDev) {
      console.debug(`🐛 ${message}`, data || '');
    }
  },

  /**
   * Mesure le temps d'exécution
   */
  time: (label) => {
    if (isDev) {
      console.time(`⏱️ ${label}`);
    }
  },

  timeEnd: (label) => {
    if (isDev) {
      console.timeEnd(`⏱️ ${label}`);
    }
  },
};

export default logger;
