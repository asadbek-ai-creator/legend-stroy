// Единый источник домена. Значение задаётся в .env (VITE_SITE_URL).
export const SITE_URL = (import.meta.env.VITE_SITE_URL || 'https://legendstroy.uz').replace(/\/$/, '')
