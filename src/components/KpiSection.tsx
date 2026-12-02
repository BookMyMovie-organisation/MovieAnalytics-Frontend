
type Film = {
    note: number;
  };
  
  // Données de démonstration
  // À remplacer par les données de l'API plus tard
  const filmsExemples: Film[] = [
    { note: 7.5 },
    { note: 8.4 },
    { note: 6.9 },
    { note: 8.1 },
    { note: 7.6 },
  ];
  
  export default function KpiSection() {
    const nombreFilms = filmsExemples.length;
  
    let sommeNotes = 0;
    let filmsBienNotes = 0;
  
    for (const film of filmsExemples) {
      sommeNotes = sommeNotes + film.note;
  
      if (film.note >= 8) {
        filmsBienNotes = filmsBienNotes + 1;
      }
    }
  
    let noteMoyenne = 0;
  
    if (nombreFilms > 0) {
      noteMoyenne = sommeNotes / nombreFilms;
    }
  
    return (
      <>
        <p className="section-tag">
          Données de démonstration
        </p>
  
        <div className="kpi-grid">
          <div className="kpi-card">
            <span className="kpi-icon">🎬</span>
            <h3>Films analysés</h3>
            <div className="kpi-value">
              {nombreFilms}
            </div>
            <p>Nombre total de films dans les données</p>
          </div>
  
          <div className="kpi-card">
            <span className="kpi-icon">⭐</span>
            <h3>Note moyenne</h3>
            <div className="kpi-value">
              {noteMoyenne.toFixed(1)} / 10
            </div>
            <p>Moyenne des notes des films</p>
          </div>
  
          <div className="kpi-card">
            <span className="kpi-icon">🏆</span>
            <h3>Films bien notés</h3>
            <div className="kpi-value">
              {filmsBienNotes}
            </div>
            <p>Films ayant une note de 8/10 ou plus</p>
          </div>
        </div>
      </>
    );
  }
  