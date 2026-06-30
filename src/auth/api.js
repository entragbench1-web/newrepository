import { API_TOKEN, APP_ORIGIN_URL } from '../config/api';
import { readAuthToken } from './storage';

function buildHeaders(extra) {
  const headers = new Headers(extra);
  const token = API_TOKEN || readAuthToken();
  if (token) {
    headers.set('Authorization', `Bearer ${token}`);
  }
  return headers;
}

async function readJson(response) {
  const text = await response.text();
  try {
    return text ? JSON.parse(text) : {};
  } catch {
    throw new Error(text || 'Unable to process auth response.');
  }
}

function getLoggedInUserId(result) {
  const profile = result.profile;
  return String(profile?.user_id ?? profile?.lid ?? result.user_id ?? result.lid ?? '').trim();
}

export async function sendValidationCode(identifier, useEmail, mode) {
  const formData = new FormData();
  formData.append('mode', mode);
  formData.append(useEmail ? 'email_id' : 'mobile_number', identifier);

  const response = await fetch(`${APP_ORIGIN_URL}/auth-service/send/validation/code`, {
    method: 'POST',
    headers: buildHeaders(),
    body: formData,
  });

  const payload = await readJson(response);
  if (!response.ok) {
    throw new Error(String(payload.error?.message ?? payload.message ?? 'Failed to send OTP.'));
  }
  return payload;
}

export async function signInWithPassword(identifier, password, useEmail) {
  const formData = new FormData();
  formData.append('login_type', '1');
  formData.append('pass_code', password);
  formData.append(useEmail ? 'email_id' : 'mobile_number', identifier);

  const response = await fetch(
    `${APP_ORIGIN_URL}/auth-service/${useEmail ? 'sign/in/with/email' : 'sign/in/with/mobile/number'}`,
    {
      method: 'POST',
      headers: buildHeaders(),
      body: formData,
    },
  );

  const payload = await readJson(response);
  if (!response.ok) {
    throw new Error(String(payload.message ?? 'Invalid credentials.'));
  }
  return payload;
}

export async function signInWithOtp(identifier, otp, useEmail) {
  const formData = new FormData();
  formData.append('login_type', '2');
  formData.append('pass_code', otp);
  formData.append(useEmail ? 'email_id' : 'mobile_number', identifier);

  const response = await fetch(
    `${APP_ORIGIN_URL}/auth-service/${useEmail ? 'sign/in/with/email' : 'sign/in/with/mobile/number'}`,
    {
      method: 'POST',
      headers: buildHeaders(),
      body: formData,
    },
  );

  const payload = await readJson(response);
  if (!response.ok) {
    throw new Error(String(payload.message ?? 'Invalid OTP.'));
  }
  return payload;
}

export async function signUpWithPassword(params) {
  const formData = new FormData();
  formData.append('name', params.name);
  formData.append('password', params.password);
  formData.append(params.useEmail ? 'email_id' : 'mobile_number', params.identifier);

  const response = await fetch(`${APP_ORIGIN_URL}/auth-service/sign/up`, {
    method: 'POST',
    headers: buildHeaders(),
    body: formData,
  });

  const payload = await readJson(response);
  if (!response.ok) {
    throw new Error(String(payload.error?.message ?? payload.message ?? 'Signup failed.'));
  }
  return payload;
}

export async function validateSignupActivationCode(userId, otp) {
  const formData = new FormData();
  formData.append('user_id', userId);
  formData.append('activation_code', otp);
  formData.append('mode', '4');

  const response = await fetch(`${APP_ORIGIN_URL}/auth-service/validate/activation/code`, {
    method: 'POST',
    headers: buildHeaders(),
    body: formData,
  });

  const payload = await readJson(response);
  if (!response.ok) {
    throw new Error(String(payload.message ?? 'Invalid activation code.'));
  }
  return payload;
}

export async function resetPasswordWithOtp(params) {
  const formData = new FormData();
  formData.append(params.useEmail ? 'email_id' : 'mobile_number', params.identifier);
  formData.append('activation_code', params.otp);
  formData.append('new_password', params.newPassword);

  const response = await fetch(`${APP_ORIGIN_URL}/auth-service/password/reset`, {
    method: 'POST',
    headers: buildHeaders(),
    body: formData,
  });

  const payload = await readJson(response);
  if (!response.ok) {
    throw new Error(String(payload.message ?? 'Password reset failed.'));
  }
  return payload;
}

export function createAuthSessionFromAuthResult(result, fallbackName = '') {
  const profile = result.profile ?? result;
  const userId = String(
    profile?.user_id ?? profile?.lid ?? result.user_id ?? result.lid ?? ''
  ).trim();

  if (!userId) {
    throw new Error('Missing user id in auth response.');
  }

  const floorId = String(profile?.floor_id ?? '');

  return {
    userId,
    name: String(profile?.name ?? profile?.owner_name ?? profile?.title ?? fallbackName ?? userId),
    profileFloorId: floorId,
    floorId,
    avatarUrl: profile?.avatar?.url ?? profile?.avatar?.media_web_url ?? null,
    profile: { ...profile, lid: userId },
  };
}
