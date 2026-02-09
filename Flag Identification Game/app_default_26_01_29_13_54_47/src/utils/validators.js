// Simple email regex: basic validation
export function isEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export function minLength(str, n) {
  return typeof str === 'string' && str.trim().length >= n;
}
