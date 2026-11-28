
import { useEffect, useState } from 'react';
import type { FormEvent } from 'react';
import { Link } from 'react-router';
import { apiRequest } from '../services/api';

type Film = {
  tmdbId: number;
  title: string;
  posterPath?: string | null;
  voteAverage?: number | null;
  releaseDate?: string | null;
};

type Reponse = {
  data: Film[];
  meta: {
    totalPages: number;
    updatedAt?: string;
  };
};

export default function CataloguePage() {
  const [recherche, setRecherche] = useState('');
  const [motCle, setMotCle] = useState('');
  const [genre, setGenre] = useState('');
  const [langue, setLangue] = useState('');

  const [page, setPage] = useState(1);
  const [films, setFilms] = useState<Film[]>([]);
  const [totalPages, setTotalPages] = useState(1);

  const [chargement, setChargement] = useState(true);
  const [erreur, setErreur] = useState('');
  const [relance, setRelance] = useState(0);

  // Charger les films depuis le backend
  useEffect(() => {
    let actif = true;

    const params = new URLSearchParams();
    params.set('page', String(page));
    params.set('limit', '12');

    if (motCle) {
      params.set('q', motCle);
    }

    if (genre) {
      params.set('genre', genre);
    }

    if (langue) {
      params.set('language', langue);
    }

    apiRequest<Reponse>('/movies?' + params.toString())
      .then((resultat) => {
        if (actif) {
          setFilms(resultat.data);
          setTotalPages(resultat.meta.totalPages);
          setErreur('');
          setChargement(false);
        }
      })
      .catch(() => {
        if (actif) {
          setErreur('Impossible de charger les films.');
          setChargement(false);
        }
      });

    return () => {
      actif = false;
    };
  }, [motCle, genre, langue, page, relance]);

  // Rechercher un film
  function chercher(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setChargement(true);
    setPage(1);
    setMotCle(recherche.trim());
    setRelance(relance + 1);
  }

  // Changer de page
  function changerPage(nouvellePage: number) {
    setChargement(true);
    setPage(nouvellePage);
  }

  // Afficher l'année du film
  function afficherAnnee(date: string | null | undefined) {
    if (date) {
      return date.slice(0, 4);
    }

    return 'Année inconnue';
  }

  return (
    <main className="simple-page catalogue-page">
      <h1>Catalogue de films</h1>

      <p>
        Recherchez un film ou découvrez notre catalogue.
      </p>

      {/* Recherche et filtres */}
      <form className="simple-filters" onSubmit={chercher}>
        <input
          type="text"
          placeholder="Titre du film"
          aria-label="Rechercher un film"
          value={recherche}
          onChange={(e) => setRecherche(e.target.value)}
        />

        <select
          aria-label="Genre"
          value={genre}
          onChange={(e) => {
            setChargement(true);
            setPage(1);
            setGenre(e.target.value);
          }}
        >
          <option value="">Tous les genres</option>
          <option value="Action">Action</option>
          <option value="Comédie">Comédie</option>
          <option value="Drame">Drame</option>
          <option value="Horreur">Horreur</option>
        </select>

        <select
          aria-label="Langue"
          value={langue}
          onChange={(e) => {
            setChargement(true);
            setPage(1);
            setLangue(e.target.value);
          }}
        >
          <option value="">Toutes les langues</option>
          <option value="fr">Français</option>
          <option value="en">Anglais</option>
          <option value="es">Espagnol</option>
        </select>

        <button type="submit" className="simple-button">
          Rechercher
        </button>
      </form>

      {/* Chargement et erreurs */}
      {chargement && <p>Chargement des films...</p>}

      {erreur && !chargement && (
        <p className="simple-error">{erreur}</p>
      )}

      {/* Aucun résultat */}
      {!chargement && !erreur && films.length === 0 && (
        <p>Aucun film trouvé.</p>
      )}

      {/* Liste des films */}
      {!chargement && !erreur && (
        <div className="simple-films">
          {films.map((film) => (
            <Link
              to={'/movies/' + film.tmdbId}
              className="simple-film"
              key={film.tmdbId}
            >
              {film.posterPath ? (
                <img
                  src={
                    'https://image.tmdb.org/t/p/w342' +
                    film.posterPath
                  }
                  alt={'Affiche de ' + film.title}
                  loading="lazy"
                />
              ) : (
                <div className="simple-no-image">
                  🎬
                </div>
              )}

              <div className="simple-film-info">
                <h2>{film.title}</h2>

                <p>{afficherAnnee(film.releaseDate)}</p>

                {film.voteAverage != null && (
                  <p>
                    ⭐ {film.voteAverage.toFixed(1)} / 10
                  </p>
                )}
              </div>
            </Link>
          ))}
        </div>
      )}

      {/* Pagination */}
      {!chargement && !erreur && totalPages > 1 && (
        <div className="simple-pagination">
          <button
            type="button"
            disabled={page === 1}
            onClick={() => changerPage(page - 1)}
          >
            Précédent
          </button>

          <span>
            Page {page} sur {totalPages}
          </span>

          <button
            type="button"
            disabled={page === totalPages}
            onClick={() => changerPage(page + 1)}
          >
            Suivant
          </button>
        </div>
      )}
    </main>
  );
}
