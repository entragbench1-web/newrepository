const COOKIE_MAX_AGE = 60 * 60 * 24 * 365;
const AUTH_COOKIE_KEYS = [
  'bimba_usename',
  'bimba_mobilenumber',
  'bimba_key',
  'prizeUUID',
  'profileroomid',
  'user-profile-details',
  'user-lid',
  'xf_avatar_url',
];

function resolveCookieDomain() {
  const hostname = window.location.hostname.toLowerCase();
  if (hostname === 'xfloor.ai' || hostname.endsWith('.xfloor.ai')) {
    return '.xfloor.ai';
  }
  return null;
}

function buildCookieAttributes(maxAge) {
  const attributes = [`path=/`, `max-age=${maxAge}`, `samesite=lax`];
  const domain = resolveCookieDomain();
  if (domain) {
    attributes.push(`domain=${domain}`);
  }
  if (window.location.protocol === 'https:') {
    attributes.push('secure');
  }
  return attributes.join('; ');
}

function setCookie(name, value) {
  document.cookie = `${encodeURIComponent(name)}=${encodeURIComponent(value)}; ${buildCookieAttributes(COOKIE_MAX_AGE)}`;
}

function getCookie(name) {
  const pairs = document.cookie.split('; ');
  // Try encoded name first, then plain name (cookies set by xfloor.ai may not encode the name)
  const targets = [...new Set([encodeURIComponent(name), name])];
  for (const target of targets) {
    const rawValue = pairs.find(item => item.startsWith(`${target}=`))?.slice(target.length + 1);
    if (rawValue != null) {
      try { return decodeURIComponent(rawValue); } catch { return rawValue; }
    }
  }
  return null;
}

function deleteCookie(name) {
  document.cookie = `${encodeURIComponent(name)}=; ${buildCookieAttributes(0)}`;
  document.cookie = `${encodeURIComponent(name)}=; path=/; max-age=0; samesite=lax`;
}

function clearLegacyStorage() {
  AUTH_COOKIE_KEYS.forEach((key) => sessionStorage.removeItem(key));
  AUTH_COOKIE_KEYS.forEach((key) => localStorage.removeItem(key));
}

export function readAuthToken() {
  return getCookie('bimba_key') ?? null;
}

function isValidValue(v) {
  return v && v !== 'undefined' && v !== 'null';
}

export function readAuthSession() {
  // Try all known userId cookie keys in order
  const userId =
    [getCookie('bimba_mobilenumber'), getCookie('user-lid'), getCookie('prizeUUID')]
      .find(isValidValue) ?? null;

  if (!userId) {
    clearLegacyStorage();
    return null;
  }

  const name = getCookie('bimba_usename') ?? '';

  // user-profile-details may be stored as "user-profile-details" or from onto as "user-profi..."
  const profileRaw = getCookie('user-profile-details');
  let profile = null;
  if (profileRaw) {
    try { profile = JSON.parse(profileRaw); } catch { profile = null; }
  }

  // Also try parsing followed_ cookie for floor_id fallback
  const followedRaw = getCookie('followed_floors') ?? getCookie('followed_floor');
  let followedFloorId = null;
  if (followedRaw) {
    try {
      const parsed = JSON.parse(followedRaw);
      followedFloorId = parsed.floor_id ?? null;
    } catch { /* ignore */ }
  }

  const profileFloorId =
    getCookie('bimba_key') ??
    getCookie('profileroomid') ??
    profile?.floor_id ??
    followedFloorId ??
    '';

  const avatarUrl =
    getCookie('xf_avatar_url') ??
    profile?.avatar?.url ??
    profile?.avatar?.media_web_url ??
    null;

  clearLegacyStorage();

  return {
    userId,
    name: name || profile?.owner_name || profile?.title || userId,
    profileFloorId,
    floorId: profileFloorId,
    avatarUrl,
    profile,
  };
}

export function persistAuthSession(session) {
  clearLegacyStorage();

  setCookie('bimba_usename', session.name);
  setCookie('bimba_mobilenumber', session.userId);
  setCookie('prizeUUID', session.userId);

  if (session.profileFloorId) {
    setCookie('bimba_key', session.profileFloorId);
    setCookie('profileroomid', session.profileFloorId);
  } else {
    deleteCookie('bimba_key');
    deleteCookie('profileroomid');
  }

  if (session.profile) {
    setCookie('user-profile-details', JSON.stringify(session.profile));
  } else {
    deleteCookie('user-profile-details');
  }

  if (session.avatarUrl) {
    setCookie('xf_avatar_url', session.avatarUrl);
  } else {
    deleteCookie('xf_avatar_url');
  }
}

export function clearAuthSession() {
  clearLegacyStorage();
  AUTH_COOKIE_KEYS.forEach(deleteCookie);
}
