import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { searchMoviesByTitle } from '../services/movieService';


export default function Movies({ movies, genres = [] }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedGenre, setSelectedGenre] = useState(''); // Νέο state για το dropdown
  const [displayedMovies, setDisplayedMovies] = useState(movies);

  
  useEffect(() => {
    const fetchSearchResults = async () => {
      if (searchTerm.trim() === '') {
        setDisplayedMovies(movies);
      } else {
        try {
          const results = await searchMoviesByTitle(searchTerm);
          setDisplayedMovies(results);
        } catch (error) {
          console.error("Σφάλμα κατά την αναζήτηση:", error);
        }
      }
    };
    fetchSearchResults();
  }, [searchTerm, movies]);

  
  const finalMovies = displayedMovies.filter((movie) => {
    if (selectedGenre === '') return true;
    
    
    const genreMapping = { 1: "Drama", 2: "Comedy", 3: "Thriller", 4: "Sci-Fi", 5: "Action", 6: "Animation" };
    const movieGenreText = movie.genre?.name || movie.genre || genreMapping[movie.genreId] || "";
    
    return movieGenreText === selectedGenre;
  });

  return (
    <div>
      <h2>Λίστα Ταινιών</h2>
      <p>Εξερευνήστε τη συλλογή μας με τις μεγαλύτερες επιτυχίες:</p>
      
      {}
      <div style={{ backgroundColor: '#f0f0f0', padding: '15px', borderRadius: '8px', marginBottom: '20px', display: 'flex', gap: '15px' }}>
        <input 
          type="text" 
          placeholder="Αναζήτηση με τίτλο (π.χ. Inception)..." 
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={{ padding: '10px', flex: '1', borderRadius: '4px', border: '1px solid #ccc' }}
        />

        <select 
          value={selectedGenre} 
          onChange={(e) => setSelectedGenre(e.target.value)}
          style={{ padding: '10px', width: '200px', borderRadius: '4px', border: '1px solid #ccc' }}
        >
          <option value="">Όλα τα Είδη</option>
          {genres.map((g, index) => (
            <option key={index} value={g}>{g}</option>
          ))}
        </select>
      </div>
      
      {}
      {finalMovies.length > 0 ? (
        <ul>
          {finalMovies.map((movie) => {
            const genreMapping = { 1: "Drama", 2: "Comedy", 3: "Thriller", 4: "Sci-Fi", 5: "Action", 6: "Animation" };
            const displayGenre = movie.genre?.name || movie.genre || genreMapping[movie.genreId] || "Άγνωστο";

            return (
              <li key={movie.id} style={{ marginBottom: '10px' }}>
                <Link to={`/movies/${movie.id}`} style={{ fontSize: '1.1em', fontWeight: 'bold' }}>
                  {movie.title}
                </Link> 
                {' '}({movie.year}) - <span style={{ backgroundColor: '#e9e9e9', padding: '2px 6px', borderRadius: '4px', fontSize: '0.9em' }}>{displayGenre}</span>
              </li>
            );
          })}
        </ul>
      ) : (
        <p style={{ color: 'red', fontWeight: 'bold' }}>Δεν βρέθηκαν ταινίες με αυτά τα κριτήρια.</p>
      )}
    </div>
  );
}