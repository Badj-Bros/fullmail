// src/hooks/useUser.ts
export function useUser() {
  if (typeof window === 'undefined') return null;
  return localStorage.getItem('userId');
}
