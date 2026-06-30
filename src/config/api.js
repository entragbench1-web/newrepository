function stripTrailingSlash(value) {
  return value.replace(/\/+$/, '');
}

function normalizeOptionalUrl(value) {
  const text = String(value ?? '').trim();
  if (!text || text === 'undefined' || text === 'null') return '';
  return stripTrailingSlash(text);
}

function ensureApiSuffix(value) {
  const normalized = stripTrailingSlash(value);
  return normalized.endsWith('/api') ? normalized : `${normalized}/api`;
}

function deriveAppOriginFromApi(value) {
  return stripTrailingSlash(value).replace(/\/api$/, '');
}

const rawBaseApiUrl = String(
  import.meta.env.VITE_BASE_API_URL ??
    import.meta.env.VITE_API_BASE_URL ??
    'https://appfloor.in/api',
).trim();

export const BASE_API_URL = ensureApiSuffix(rawBaseApiUrl);
export const APP_ORIGIN_URL = deriveAppOriginFromApi(BASE_API_URL);
export const API_TOKEN = import.meta.env.VITE_API_TOKEN ?? import.meta.env.VITE_BEARER_TOKEN ?? '';
