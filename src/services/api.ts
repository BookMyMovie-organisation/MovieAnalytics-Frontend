const API_URL = 'http://localhost:3000/api/v1';

export const TOKEN_KEY = 'movie_token';

export async function apiRequest<T>(
  path: string,
  options: RequestInit = {}
): Promise<T> {

  const token = sessionStorage.getItem(TOKEN_KEY);

  const headers = new Headers(options.headers);

  headers.set('Content-Type', 'application/json');

  if (token) {
    headers.set('Authorization', 'Bearer ' + token);
  }

  options.headers = headers;

  const response = await fetch(API_URL + path, options);

  if (!response.ok) {
    throw new Error('Erreur lors de la requête');
  }

  return response.json();
}
