
import { Link } from 'react-router';

const kpis = [
  {
    title: 'Films analysés',
    icon: '🎥',
    description: 'Nombre total de films',
  },
  {
    title: 'Note moyenne',
    icon: '⭐',
    description: 'Moyenne des évaluations',
  },
  {
    title: 'Genre dominant',
    icon: '🏆',
    description: 'Genre le plus représenté',
  },
];

const analyses = [
  {
    title: 'Les genres les plus représentés',
    description:
      'Découvrez les genres qui comptent le plus de films dans notre catalogue.',
  },
  {
    title: 'Les langues des films les mieux notés',
    description:
      'Explorez les langues originales des films les mieux évalués.',
  },
  {
    title: 'Les genres les mieux notés',
    description:
      'Comparez les notes moyennes des différents genres de cinéma.',
  },
  {
    title: 'Popularité et qualité des films',
    description:
      'Les films les plus populaires sont-ils aussi les mieux notés ?',
  },
];

export default function DashboardPage() {
  return (
    <main className="dashboard">

      {/* Section d'accueil */}
      <section className="hero">
        <span className="eyebrow">MOVIEANALYTICS</span>

        <h1>
          Le cinéma raconté
          <br />
          <span>par les données.</span>
        </h1>

        <p>
            Découvrez le cinéma autrement ! Explorez des milliers de films,
            comparez les notes et les genres, et plongez dans les tendances
            qui passionnent les cinéphiles.
        </p>

        <div className="hero-actions">
          <Link to="/catalogue" className="btn-primary">
            Explorer les films →
          </Link>

          <a href="#analyses" className="btn-secondary">
            Voir les analyses
          </a>
        </div>
      </section>

      {/* Indicateurs clés */}
      <section className="dashboard-section">
        <div className="section-heading">
          <div>
            <h2>Vue d'ensemble</h2>
            <p>Les indicateurs clés du catalogue</p>
          </div>

          <span className="section-tag">
            Statistiques du cinéma
          </span>
        </div>

        <div className="kpi-grid">
          {kpis.map((kpi) => (
            <article className="kpi-card" key={kpi.title}>
              <span className="kpi-icon">
                {kpi.icon}
              </span>

              <h3>{kpi.title}</h3>

              <div className="kpi-value">—</div>

              <p>{kpi.description}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Graphiques et statistiques */}
      <section
        id="analyses"
        className="dashboard-section"
      >
        <div className="section-heading">
          <div>
            <h2>Explorez les tendances du cinéma</h2>
            <p>
              Découvrez les statistiques et tendances
              de notre catalogue de films.
            </p>
          </div>
        </div>

        <div className="charts-grid">
          {analyses.map((analyse) => (
            <article
              className="chart-card"
              key={analyse.title}
            >
              <div className="chart-card-header">
                <h3>{analyse.title}</h3>
              </div>

              <p>{analyse.description}</p>

              <div
                className="chart-placeholder"
                aria-hidden="true"
              />
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
