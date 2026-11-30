
import { useParams } from 'react-router';

export default function MovieDetailPage() {
  const { tmdbId } = useParams();

  return (
    <main>
      <h2>Détail du film</h2>
      <p>Identifiant TMDB : {tmdbId}</p>
    </main>
  );
}
