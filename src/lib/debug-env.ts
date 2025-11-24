import { logger } from './logger';

/**
 * Helper para debug de variables de entorno
 * Solo funciona en desarrollo
 */
export function debugEnvironment() {
  if (typeof window !== 'undefined') {
    logger.debug('Environment Variables', {
      NEXT_PUBLIC_SITE_URL: process.env.NEXT_PUBLIC_SITE_URL,
      NEXT_PUBLIC_SUPABASE_URL: process.env.NEXT_PUBLIC_SUPABASE_URL,
      currentURL: window.location.origin,
      environment: process.env.NODE_ENV
    });
  }
}