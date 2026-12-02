
import { Link } from 'react-router';

import KpiSection from '../components/KpiSection';

import {
  GraphiqueQ1,
  GraphiqueQ3,
} from '../components/GraphiquesQ1Q3';

import {
  GraphiqueQ2,
  GraphiqueQ4,
} from '../components/GraphiquesQ2Q4';

export default function DashboardPage() {
  return (
    <main className="dashboard">

      {/* Section d'accueil */}
      <section className="hero">
        <span className="eyebrow">
          MOVIEANALYTICS
        </span>

        <h1>
          Le cinéma raconté
          <br />
          <span>par les données.</span>
        </h1>

        <p>
          Découvrez le cinéma autrement !
          Explorez des milliers de films,
          comparez les notes et les genres,
          et plongez dans les tendances
          qui passionnent les cinéphiles.
        </p>

        <div className="hero-actions">
          <Link
            to="/catalogue"
            className="btn-primary"
          >
            Explorer les films →
          </Link>

          <a
            href="#analyses"
            className="btn-secondary"
          >
            Voir les analyses
          </a>
        </div>
      </section>

      {/* Indicateurs KPI */}
      <section className="dashboard-section">
        <div className="section-heading">
          <div>
            <h2>Vue d'ensemble</h2>
            <p>
              Les indicateurs clés du catalogue
            </p>
          </div>

          <span className="section-tag">
            Statistiques du cinéma
          </span>
        </div>

        <KpiSection />
      </section>

      {/* Graphiques */}
      <section
        id="analyses"
        className="dashboard-section"
      >
        <div className="section-heading">
          <div>
            <h2>
              Explorez les tendances du cinéma
            </h2>

            <p>
              Découvrez les statistiques et tendances
              de notre catalogue de films.
            </p>
          </div>
        </div>

        <div className="charts-grid">

          {/* Graphique Q1 */}
          <article className="chart-card">
            <h3>
              Les genres les plus représentés
            </h3>

            <p>
              Découvrez les genres qui comptent
              le plus de films dans notre catalogue.
            </p>

            <span className="section-tag">
              Données de démonstration
            </span>

            <GraphiqueQ1 />
          </article>

          {/* Graphique Q2 */}
          <article className="chart-card">
            <h3>
              Les langues des films les mieux notés
            </h3>

            <p>
              Comparez les notes moyennes des films
              selon leur langue originale.
            </p>

            <span className="section-tag">
              Données de démonstration
            </span>

            <GraphiqueQ2 />
          </article>

          {/* Graphique Q3 */}
          <article className="chart-card">
            <h3>
              Les genres les mieux notés
            </h3>

            <p>
              Comparez les notes moyennes
              des différents genres de cinéma.
            </p>

            <span className="section-tag">
              Données de démonstration
            </span>

            <GraphiqueQ3 />
          </article>

          {/* Graphique Q4 */}
          <article className="chart-card">
            <h3>
              Popularité et qualité des films
            </h3>

            <p>
              Les films les plus populaires
              sont-ils aussi les mieux notés ?
            </p>

            <span className="section-tag">
              Données de démonstration
            </span>

            <GraphiqueQ4 />
          </article>

        </div>
      </section>

    </main>
  );
}
