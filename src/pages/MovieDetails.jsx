import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getMovieById, getMovieReviews, createReview } from '../services/movieService';

export default function MovieDetails() {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  
  const [newRating, setNewRating] = useState('10');
  const [newComment, setNewComment] = useState('');

  useEffect(() => {
    const fetchMovieData = async () => {
      try {
        setLoading(true);
        const [movieData, reviewsData] = await Promise.all([
          getMovieById(id),
          getMovieReviews(id)
        ]);
        setMovie(movieData);
        setReviews(reviewsData);
      } catch (err) {
        console.error(err);
        setError("Δεν ήταν δυνατή η ανάκτηση των στοιχείων της ταινίας.");
      } finally {
        setLoading(false);
      }
    };
    fetchMovieData();
  }, [id]);

  
  const averageRating = reviews.length > 0 
    ? (reviews.reduce((sum, review) => sum + Number(review.rating), 0) / reviews.length).toFixed(1)
    : '-';

  
  const handleAddReview = async (e) => {
    e.preventDefault();
    if (!newComment.trim()) {
      alert('Παρακαλώ γράψτε ένα σχόλιο.');
      return;
    }

    
    const today = new Date().toISOString().split('T')[0];

    const reviewData = {
      movieId: parseInt(id),
      rating: parseInt(newRating),
      comment: newComment,
      date: today
    };

    try {
      const savedReview = await createReview(reviewData);
      setReviews([...reviews, savedReview]);
      setNewComment('');
      setNewRating('10');
    } catch (err) {
      alert('Υπήρξε πρόβλημα κατά την αποθήκευση της κριτικής.');
      console.error(err);
    }
  };

  if (loading) return <p>Φόρτωση στοιχείων ταινίας...</p>;
  if (error) return <p style={{ color: 'red', fontWeight: 'bold' }}>{error}</p>;
  if (!movie) return <p>Η ταινία δεν βρέθηκε.</p>;

  return (
    <div style={{ padding: '10px', maxWidth: '600px' }}>
      <Link to="/movies" style={{ display: 'inline-block', marginBottom: '20px' }}>
        ← Επιστροφή στις Ταινίες
      </Link>

      <div style={{ display: 'flex', gap: '20px', backgroundColor: '#f9f9f9', padding: '20px', borderRadius: '8px' }}>
        {movie.poster && (
          <img src={movie.poster} alt={movie.title} style={{ width: '150px', borderRadius: '4px', objectFit: 'cover' }} />
        )}
        <div>
          <h2 style={{ margin: '0 0 10px 0' }}>{movie.title}</h2>
          
          {}
          <h3 style={{ margin: '0 0 15px 0', color: '#ff9800' }}>
            Μέσος Όρος: ⭐ {averageRating} / 10
          </h3>

          <p><strong>Έτος:</strong> {movie.year}</p>
          <p><strong>Σκηνοθέτης:</strong> {movie.director || '-'}</p>
          <p><strong>Διάρκεια:</strong> {movie.duration ? `${movie.duration} λεπτά` : '-'}</p>
          <p><strong>Είδος:</strong> <span style={{ backgroundColor: '#ddd', padding: '2px 6px', borderRadius: '3px' }}>
            {movie.genre?.name || movie.genre || "Άγνωστο"}
          </span></p>
        </div>
      </div>

      <div style={{ marginTop: '30px' }}>
        <h3>Κριτικές Χρηστών ({reviews.length})</h3>
        
        {}
        {reviews.length > 0 ? (
          <ul style={{ paddingLeft: '20px' }}>
            {reviews.map((review) => (
              <li key={review.id} style={{ marginBottom: '15px', borderBottom: '1px solid #eee', paddingBottom: '10px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '5px' }}>
                  <span style={{ fontWeight: 'bold', color: '#ff9800' }}>⭐ {review.rating} / 10</span>
                  <span style={{ fontSize: '0.85em', color: '#666' }}>{review.date}</span>
                </div>
                <p style={{ margin: '0', fontStyle: 'italic', color: '#333' }}>"{review.comment}"</p>
              </li>
            ))}
          </ul>
        ) : (
          <p style={{ color: '#666' }}>Δεν υπάρχουν ακόμη κριτικές για αυτή την ταινία.</p>
        )}

        {}
        <div style={{ marginTop: '30px', backgroundColor: '#eef2f3', padding: '20px', borderRadius: '8px' }}>
          <h4>Προσθήκη νέας κριτικής</h4>
          <form onSubmit={handleAddReview} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
            <div>
              <label>Βαθμολογία (1-10): </label>
              <select value={newRating} onChange={(e) => setNewRating(e.target.value)} style={{ padding: '5px' }}>
                {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(num => (
                  <option key={num} value={num}>{num}</option>
                ))}
              </select>
            </div>
            
            <textarea 
              placeholder="Γράψτε το σχόλιό σας εδώ..." 
              value={newComment} 
              onChange={(e) => setNewComment(e.target.value)} 
              rows="3" 
              style={{ width: '100%', padding: '10px', borderRadius: '4px', border: '1px solid #ccc' }}
            />
            
            <button type="submit" style={{ padding: '10px', backgroundColor: '#4CAF50', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' }}>
              Υποβολή Κριτικής
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}