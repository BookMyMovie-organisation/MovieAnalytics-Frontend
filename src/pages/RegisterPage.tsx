
import { useState } from 'react';
import type { SubmitEvent } from 'react';
import { Link, useNavigate } from 'react-router';
import { apiRequest } from '../services/api';

export default function RegisterPage() {
  const navigate = useNavigate();

  const [nom, setNom] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmation, setConfirmation] = useState('');
  const [erreur, setErreur] = useState('');
  const [chargement, setChargement] = useState(false);

  async function sinscrire(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();

    if (password !== confirmation) {
      setErreur('Les mots de passe ne sont pas identiques.');
      return;
    }

    setErreur('');
    setChargement(true);

    try {
      await apiRequest('/users', {
        method: 'POST',
        body: JSON.stringify({
          displayName: nom.trim(),
          email: email.trim(),
          password: password,
        }),
      });

      navigate('/login');
    } catch {
      setErreur(
        'Inscription impossible. Vérifie tes informations et le serveur.'
      );
    } finally {
      setChargement(false);
    }
  }

  return (
    <main className="simple-page">
      <div className="simple-card">
        <h1>Créer un compte</h1>
        <p>Inscrivez-vous pour accéder à MovieAnalytics.</p>

        <form className="simple-form" onSubmit={sinscrire}>
          <label>Nom</label>
          <input
            value={nom}
            onChange={(e) => setNom(e.target.value)}
            minLength={2}
            required
          />

          <label>Adresse courriel</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <label>Mot de passe</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            minLength={8}
            required
          />

          <label>Confirmer le mot de passe</label>
          <input
            type="password"
            value={confirmation}
            onChange={(e) => setConfirmation(e.target.value)}
            minLength={8}
            required
          />

          {erreur && (
            <p className="simple-error" role="alert">
              {erreur}
            </p>
          )}

          <button
            type="submit"
            className="simple-button"
            disabled={chargement}
          >
            {chargement ? 'Inscription...' : "S'inscrire"}
          </button>
        </form>

        <p>
          Déjà un compte ? <Link to="/login">Se connecter</Link>
        </p>
      </div>
    </main>
  );
}
