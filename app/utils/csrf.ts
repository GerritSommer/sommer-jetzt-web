const CSRF_COOKIE_NAME = 'CSRF-TOKEN';
let responseToken: string | null = null;

export function captureCsrfToken(response: Response): void {
  const token = response.headers.get('X-CSRF-Token');
  if (token) responseToken = token;
}

export function clearCsrfToken(): void {
  responseToken = null;
}

function getCookie(name: string): string | null {
  if (typeof document === 'undefined') {
    return null;
  }

  const cookies = document.cookie ? document.cookie.split(';') : [];
  for (const cookie of cookies) {
    const trimmed = cookie.trim();
    if (trimmed.startsWith(`${name}=`)) {
      return decodeURIComponent(trimmed.substring(name.length + 1));
    }
  }

  return null;
}

export function getCsrfToken(): string | null {
  return getCookie(CSRF_COOKIE_NAME) || responseToken;
}

export function csrfHeaders(): Record<string, string> {
  const token = getCsrfToken();
  return token ? { 'X-CSRF-Token': token } : {};
}
