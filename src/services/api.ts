
let API_URL = import.meta.env.VITE_API_URL;

if (!API_URL) {
  API_URL = 'http://localhost:3000/api/v1';
}

// Nom utilisé pour enregistrer le token
export const TOKEN_KEY = 'movie_token';

// Enregistrer le token après la connexion
export function enregistrerToken(token: string) {
  sessionStorage.setItem(TOKEN_KEY, token);
}

// Récupérer le token
export function obtenirToken() {
  return sessionStorage.getItem(TOKEN_KEY);
}

// Supprimer le token lors de la déconnexion
export function supprimerToken() {
  sessionStorage.removeItem(TOKEN_KEY);
}

// Envoyer une requête au backend
export async function apiRequest<T>(
  path: string,
  options: RequestInit = {}
): Promise<T> {

  const headers = new Headers(options.headers);

  if (options.body) {
    headers.set('Content-Type', 'application/json');
  }

  const token = obtenirToken();

  if (token) {
    headers.set('Authorization', 'Bearer ' + token);
  }

  options.headers = headers;

  const response = await fetch(API_URL + path, options);

  if (!response.ok) {
    throw new Error('Erreur HTTP : ' + response.status);
  }

  const contenu = await response.text();

  if (contenu === '') {
    return {} as T;
  }

  return JSON.parse(contenu) as T;
}
