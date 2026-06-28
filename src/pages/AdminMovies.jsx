import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { createMovie, updateMovie, deleteMovieAndReviews } from '../services/movieService';

export default function AdminMovies({ movies, setMovies, genres }) {
  const navigate = useNavigate();

  const [title, setTitle] = useState('');
  const [year, setYear] = useState('');
  const [director, setDirector] = useState('');
  const [duration, setDuration] = useState('');
  const [genre, setGenre] = useState(genres[0] || '');

  const [editingId, setEditingId] = useState(null);

  const handleEditClick = (movie) => {
    setEditingId(movie.id);
    setTitle(movie.title);
    setYear(movie.year);
    setDirector(movie.director || '');
    setDuration(movie.duration || '');
    
    const genreMapping = { 1: "Drama", 2: "Comedy", 3: "Thriller", 4: "Sci-Fi", 5: "Action", 6: "Animation" };
    setGenre(movie.genre?.name || movie.genre || genreMapping[movie.genreId] || genres[0]);
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setTitle('');
    setYear('');
    setDirector('');
    setDuration('');
    setGenre(genres[0] || '');
  };

  const handleSubmitMovie = async (e) => {
    e.preventDefault();

    if (!title || !year || !genre) {
      alert('Παρακαλώ συμπληρώστε Τίτλο, Έτος και Είδος!');
      return;
    }

    const movieData = {
      title,
      year: parseInt(year),
      director,
      duration: parseInt(duration) || 0,
      genre
    };

    try {
      if (editingId) {
        const updatedMovie = await updateMovie(editingId, movieData);
        setMovies(movies.map(m => m.id === editingId ? updatedMovie : m));
      } else {
        const savedMovie = await createMovie(movieData);
        setMovies([...movies, savedMovie]);
      }
      handleCancelEdit();
    } catch (error) {
      alert('Υπήρξε πρόβλημα κατά την αποθήκευση της ταινίας.');
      console.error(error);
    }
  };

  const handleDeleteMovie = async (idToDelete) => {
    const confirmDelete = window.confirm('Είστε σίγουροι ότι θέλετε να διαγράψετε αυτή την ταινία;');
    if (confirmDelete) {
      try {
        await deleteMovieAndReviews(idToDelete);
        setMovies(movies.filter((movie) => movie.id !== idToDelete));
      } catch (error) {
        alert('Υπήρξε πρόβλημα κατά τη διαγραφή.');
        console.error(error);
      }
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('isAdmin');
    navigate('/login');
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <h2>Διαχείριση Ταινιών (Admin Panel)</h2>
        <button onClick={handleLogout} style={{ padding: '8px 15px', backgroundColor: '#ff4d4d', color: 'white', border: 'none', cursor: 'pointer' }}>
          Αποσύνδεση
        </button>
      </div>

      <div style={{ backgroundColor: editingId ? '#fff3cd' : '#f9f9f9', padding: '20px', borderRadius: '5px', marginBottom: '30px', border: editingId ? '1px solid #ffeeba' : 'none' }}>
        <h3>{editingId ? 'Επεξεργασία Ταινίας' : 'Προσθήκη Νέας Ταινίας'}</h3>
        
        <form onSubmit={handleSubmitMovie} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
          <div><label>Τίτλος (Υποχρεωτικό):</label><br /><input type="text" value={title} onChange={(e) => setTitle(e.target.value)} style={{ width: '100%', padding: '5px' }} /></div>
          <div><label>Έτος Κυκλοφορίας (Υποχρεωτικό):</label><br /><input type="number" value={year} onChange={(e) => setYear(e.target.value)} style={{ width: '100%', padding: '5px' }} /></div>
          <div><label>Σκηνοθέτης:</label><br /><input type="text" value={director} onChange={(e) => setDirector(e.target.value)} style={{ width: '100%', padding: '5px' }} /></div>
          <div><label>Διάρκεια (σε λεπτά):</label><br /><input type="number" value={duration} onChange={(e) => setDuration(e.target.value)} style={{ width: '100%', padding: '5px' }} /></div>
          <div style={{ gridColumn: 'span 2' }}>
            <label>Επιλογή Είδους (Genre):</label><br />
            <select value={genre} onChange={(e) => setGenre(e.target.value)} style={{ width: '100%', padding: '6px' }}>
              {genres.map((g, index) => <option key={index} value={g}>{g}</option>)}
            </select>
          </div>

          <div style={{ gridColumn: 'span 2', display: 'flex', gap: '10px' }}>
            <button type="submit" style={{ flex: '1', padding: '10px', backgroundColor: editingId ? '#ff9800' : '#4CAF50', color: 'white', border: 'none', cursor: 'pointer', fontWeight: 'bold' }}>
              {editingId ? 'Αποθήκευση Αλλαγών' : 'Καταχώρηση Ταινίας'}
            </button>
            {editingId && (
              <button type="button" onClick={handleCancelEdit} style={{ flex: '1', padding: '10px', backgroundColor: '#6c757d', color: 'white', border: 'none', cursor: 'pointer', fontWeight: 'bold' }}>
                Ακύρωση
              </button>
            )}
          </div>
        </form>
      </div>

      <h3>Λίστα Καταχωρημένων Ταινιών</h3>
      <table border="1" cellPadding="10" style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
        <thead>
          <tr style={{ backgroundColor: '#eee' }}>
            <th>Τίτλος</th>
            <th>Έτος</th>
            <th>Σκηνοθέτης</th>
            <th>Είδος</th>
            <th style={{ width: '180px', textAlign: 'center' }}>Ενέργειες</th>
          </tr>
        </thead>
        <tbody>
          {movies.map((movie) => {
            const genreMapping = { 1: "Drama", 2: "Comedy", 3: "Thriller", 4: "Sci-Fi", 5: "Action", 6: "Animation" };
            const displayGenre = movie.genre?.name || movie.genre || genreMapping[movie.genreId] || "Άγνωστο";

            return (
              <tr key={movie.id}>
                <td><strong>{movie.title}</strong></td>
                <td>{movie.year}</td>
                <td>{movie.director || '-'}</td>
                <td><span style={{ backgroundColor: '#ddd', padding: '2px 6px', borderRadius: '3px', fontSize: '0.9em' }}>{displayGenre}</span></td>
                <td style={{ textAlign: 'center', display: 'flex', gap: '5px', justifyContent: 'center' }}>
                  
                  <button onClick={() => handleEditClick(movie)} style={{ backgroundColor: '#2196F3', color: 'white', border: 'none', padding: '5px 10px', borderRadius: '3px', cursor: 'pointer' }}>
                    Επεξεργασία
                  </button>

                  <button onClick={() => handleDeleteMovie(movie.id)} style={{ backgroundColor: '#ff4d4d', color: 'white', border: 'none', padding: '5px 10px', borderRadius: '3px', cursor: 'pointer' }}>
                    Διαγραφή
                  </button>

                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}