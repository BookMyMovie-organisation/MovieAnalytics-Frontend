
export default function CreditsPage() {
    return (
    <main className="simple-page credits-page">
    <div className="simple-card credits-card">
          <h1>Crédits</h1>
  
          <h2>À propos de MovieAnalytics</h2>
          <p>
            MovieAnalytics est un projet scolaire qui permet
            de découvrir des films et de consulter des
            statistiques sur le cinéma.
          </p>
  
          <h2>Source des données</h2>
          <p>
            Les informations sur les films proviennent de
            The Movie Database (TMDB).
          </p>
  
          <p>
            Ce projet utilise l'API TMDB, mais n'est
            ni approuvé ni certifié par TMDB.
          </p>
  
          <p>
            Les données sont utilisées dans un cadre
            non commercial.
          </p>
  
          <a
            href="https://www.themoviedb.org/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Visiter le site de TMDB
          </a>
  
          <h2>Projet scolaire</h2>
          <p>
            Projet réalisé dans le cadre du cours
            420-514 — Collecte et interprétation des données,
            au Cégep Marie-Victorin.
          </p>
        </div>
      </main>
    );
  }
  