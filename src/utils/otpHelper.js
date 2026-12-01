const STORAGE_KEY = "editiv_verified_email_tokens";

function readTokenMap() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : {};
    return parsed && typeof parsed === "object" && !Array.isArray(parsed) ? parsed : {};
  } catch (e) {
    console.error("Failed to read verified email tokens from localStorage", e);
    return {};
  }
}

function writeTokenMap(map) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(map));
  } catch (e) {
    console.error("Failed to save verified email token to localStorage", e);
  }
}

function isTokenExpired(token) {
  try {
    const parts = token.split(".");
    if (parts.length !== 3) return true;
    const base64 = parts[1].replace(/-/g, "+").replace(/_/g, "/");
    const padded = base64.padEnd(base64.length + ((4 - (base64.length % 4)) % 4), "=");
    const payload = JSON.parse(atob(padded));
    if (!payload.exp) return false;
    return Date.now() >= payload.exp * 1000;
  } catch {
    return true;
  }
}

export const getVerificationToken = (email) => {
  if (!email || typeof email !== "string") return null;
  const cleanEmail = email.trim().toLowerCase();
  const map = readTokenMap();
  const token = map[cleanEmail];
  if (!token || typeof token !== "string") return null;

  if (isTokenExpired(token)) {
    delete map[cleanEmail];
    writeTokenMap(map);
    return null;
  }

  return token;
};

export const isEmailVerified = (email) => {
  return Boolean(getVerificationToken(email));
};

export const saveVerifiedEmail = (email, token) => {
  if (!email || typeof email !== "string" || !token || typeof token !== "string") return;
  const cleanEmail = email.trim().toLowerCase();
  const map = readTokenMap();
  map[cleanEmail] = token;
  writeTokenMap(map);
};

export const clearVerifiedEmail = (email) => {
  if (!email || typeof email !== "string") return;
  const cleanEmail = email.trim().toLowerCase();
  const map = readTokenMap();
  if (cleanEmail in map) {
    delete map[cleanEmail];
    writeTokenMap(map);
  }
};
