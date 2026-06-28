import { useState, useEffect } from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import { getMovies, getGenres } from './services/movieService';
import Home from './pages/Home';
import Movies from './pages/Movies';
import MovieDetails from './pages/MovieDetails';
import Login from './pages/Login';
import AdminMovies from './pages/AdminMovies';
import AdminGenres from './pages/AdminGenres';
import Statistics from './pages/Statistics';

export default function App() {
  const [movies, setMovies] = useState([]);
  const [genres, setGenres] = useState([]);
  const [loading, setLoading] = useState(true);

  
  useEffect(() => {
    const loadAppData = async () => {
      try {
        const [moviesData, genresData] = await Promise.all([
          getMovies(),
          getGenres()
        ]);
        
        setMovies(moviesData);
        
        
        setGenres(genresData.map(g => g.name || g));
      } catch (error) {
        console.error("Σφάλμα κατά την αρχική φόρτωση των δεδομένων:", error);
      } finally {
        setLoading(false);
      }
    };

    loadAppData();
  }, []);

  if (loading) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', fontFamily: 'Arial' }}>
        <h2>Φόρτωση της βιβλιοθήκης Movie Tracker...</h2>
      </div>
    );
  }

  return (
    <div style={{ fontFamily: 'Arial, sans-serif', margin: '0 auto', maxWidth: '1200px', padding: '20px' }}>
      
      {}
      <header style={{ marginBottom: '20px' }}>
        <h1 style={{ fontSize: '2.5em', margin: '0 0 10px 0' }}>Movie Tracker</h1>
      </header>

      {}
      <nav style={{ 
        display: 'flex', 
        gap: '20px', 
        backgroundColor: '#f8f9fa', 
        padding: '15px', 
        borderRadius: '5px', 
        marginBottom: '30px',
        borderBottom: '2px solid #ddd'
      }}>
        <Link to="/" style={{ textDecoration: 'none', color: '#333', fontWeight: 'bold' }}>Αρχική</Link>
        <Link to="/movies" style={{ textDecoration: 'none', color: '#333', fontWeight: 'bold' }}>Ταινίες</Link>
        <Link to="/statistics" style={{ textDecoration: 'none', color: '#007bff', fontWeight: 'bold' }}> Στατιστικά</Link>
        <Link to="/admin/genres" style={{ textDecoration: 'none', color: 'green', fontWeight: 'bold' }}>Admin Genres</Link>
        <Link to="/admin/movies" style={{ textDecoration: 'none', color: 'green', fontWeight: 'bold' }}>Admin Movies</Link>
      </nav>

      {}
      <main style={{ minHeight: '600px' }}>
        <Routes>
          {}
          <Route path="/" element={<Home />} />
          <Route path="/movies" element={<Movies movies={movies} genres={genres} />} />
          <Route path="/movies/:id" element={<MovieDetails />} />
          <Route path="/login" element={<Login />} />
          
          {}
          <Route path="/admin/movies" element={<AdminMovies movies={movies} setMovies={setMovies} genres={genres} />} />
          <Route path="/admin/genres" element={<AdminGenres genres={genres} setGenres={setGenres} />} />
          
          {}
          <Route path="/statistics" element={<Statistics movies={movies} />} />
        </Routes>
      </main>

      {}
      <footer style={{ marginTop: '5px', textAlign: 'center', color: '#777', fontSize: '0.9em', borderTop: '1px solid #eee', paddingTop: '15px' }}>
        <p>&copy; 2026 Movie Tracker - Ατομικό Project</p>
      </footer>

    </div>
  );
}