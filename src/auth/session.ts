const TOKEN_KEY = 'sd_token';
const USER_KEY = 'sd_user';

export interface User {
  id: string;
  email: string;
  role: 'admin' | 'agent' | 'customer';
  permissions?: string[];
}

export function saveSession(user: User, token: string): void {
  localStorage.setItem(TOKEN_KEY, token);
  localStorage.setItem(USER_KEY, JSON.stringify(user));
  console.log('Session saved', { user, token });
}

export function getToken(): string | null {
  return localStorage.getItem(TOKEN_KEY);
}

export function getCurrentUser(): Partial<User> {
  return JSON.parse(localStorage.getItem(USER_KEY) || '{}');
}

export function isAdmin(): boolean {
  return getCurrentUser().role == 'admin';
}

export function logout(): void {
  localStorage.clear();
  window.location.href = '/login';
}
