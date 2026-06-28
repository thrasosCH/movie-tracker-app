import { useState, useEffect } from 'react';
import { getAllReviews } from '../services/movieService';

export default function Statistics({ movies }) {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStatsData = async () => {
      try {
        const allReviews = await getAllReviews();
        setReviews(allReviews);
      } catch (error) {
        console.error("Σφάλμα:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchStatsData();
  }, []);

  if (loading) return <p>Υπολογισμός στατιστικών...</p>;

  
  const moviesWithStats = movies.map(movie => {
    const movieReviews = reviews.filter(r => Number(r.movieId) === Number(movie.id));
    const avg = movieReviews.length > 0 
      ? movieReviews.reduce((sum, r) => sum + Number(r.rating), 0) / movieReviews.length 
      : 0;
    return { ...movie, avgRating: Number(avg.toFixed(1)), reviewCount: movieReviews.length };
  });

  
  const top5Movies = [...moviesWithStats]
    .filter(m => m.reviewCount > 0)
    .sort((a, b) => b.avgRating - a.avgRating)
    .slice(0, 5);

  
  const genreStats = {};
  moviesWithStats.forEach(movie => {
    const genreName = movie.genre?.name || movie.genre || "Άγνωστο";
    if (!genreStats[genreName]) genreStats[genreName] = { totalRating: 0, count: 0 };
    
    
    if (movie.avgRating > 0) {
      genreStats[genreName].totalRating += movie.avgRating;
      genreStats[genreName].count += 1;
    }
  });

  return (
    <div style={{ padding: '20px', maxWidth: '800px' }}>
      <h2>Στατιστικά Βιβλιοθήκης</h2>
      
      <div style={{ backgroundColor: '#eef2f3', padding: '15px', borderRadius: '8px', marginBottom: '20px' }}>
        <h3>Συνολική Εικόνα</h3>
        <p><strong>Σύνολο Ταινιών:</strong> {movies.length}</p>
        <p><strong>Σύνολο Κριτικών:</strong> {reviews.length}</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
        {}
        <div style={{ backgroundColor: '#fff8e1', padding: '15px', borderRadius: '8px' }}>
          <h3>🏆 Top 5 Καλύτερες Ταινίες</h3>
          {top5Movies.length > 0 ? (
            <ol style={{ paddingLeft: '20px' }}>
              {top5Movies.map(m => (
                <li key={m.id} style={{ marginBottom: '10px' }}>
                  <strong>{m.title}</strong> - ⭐ {m.avgRating} <span style={{ fontSize: '0.8em', color: '#666' }}>({m.reviewCount} κριτικές)</span>
                </li>
              ))}
            </ol>
          ) : (
            <p>Δεν υπάρχουν αρκετές βαθμολογίες.</p>
          )}
        </div>

        {}
        <div style={{ backgroundColor: '#e3f2fd', padding: '15px', borderRadius: '8px' }}>
          <h3>📊 Μέσος Όρος ανά Είδος</h3>
          <ul style={{ listStyle: 'none', padding: 0 }}>
            {Object.keys(genreStats).map(genre => {
              const stat = genreStats[genre];
              const avg = stat.count > 0 ? (stat.totalRating / stat.count).toFixed(1) : '-';
              return (
                <li key={genre} style={{ padding: '8px 0', borderBottom: '1px solid #bbdefb' }}>
                  <strong>{genre}:</strong> ⭐ {avg}
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </div>
  );
}