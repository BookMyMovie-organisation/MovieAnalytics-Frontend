import { useState } from 'react';
import type { SubmitEvent } from 'react';
import { Link, useNavigate } from 'react-router';
import { apiRequest, TOKEN_KEY } from '../services/api';

export default function LoginPage() {
    const navigate = useNavigate();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [erreur, setErreur] = useState('');
    const [chargement, setChargement] = useState(false);

    async function seConnecter(event: SubmitEvent<HTMLFormElement>) {
        event.preventDefault();
        setErreur('');
        setChargement(true);

        try {
            const resultat = await apiRequest<{ accessToken: string }>('/auth/tokens', {
                method: 'POST',
                body: JSON.stringify({ email, password }),
            });

            if (!resultat.accessToken) throw new Error('Jeton manquant');
            sessionStorage.setItem(TOKEN_KEY, resultat.accessToken);
            navigate('/');
        } catch {
            setErreur('Connexion impossible. Vérifie tes informations et le serveur.');
        } finally {
            setChargement(false);
        }
    }

    return (
        <main className="simple-page">
            <div className="simple-card">
                <h1>Connexion</h1>
                <p>Connectez-vous à votre compte MovieAnalytics.</p>

                <form className="simple-form" onSubmit={seConnecter}>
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
                        required
                    />

                    {erreur && <p className="simple-error">{erreur}</p>}

                    <button className="simple-button" disabled={chargement}>
                        {chargement ? 'Connexion...' : 'Se connecter'}
                    </button>
                </form>

                <p>Pas encore de compte ? <Link to="/register">S'inscrire</Link></p>
            </div>
        </main>
    );
}
