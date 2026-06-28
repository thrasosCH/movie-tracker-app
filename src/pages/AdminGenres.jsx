import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getGenres, createGenre, deleteGenre, updateGenre } from '../services/movieService';

export default function AdminGenres({ genres, setGenres }) {
  const navigate = useNavigate();
  const [newGenreName, setNewGenreName] = useState('');
  const [fullGenres, setFullGenres] = useState([]);

  
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    const loadGenres = async () => {
      try {
        const data = await getGenres();
        setFullGenres(data);
      } catch (error) {
        console.error("Σφάλμα φόρτωσης ειδών:", error);
      }
    };
    loadGenres();
  }, []);

  
  const handleEditClick = (genre) => {
    setEditingId(genre.id);
    setNewGenreName(genre.name);
  };

 
  const handleCancelEdit = () => {
    setEditingId(null);
    setNewGenreName('');
  };

  
  const handleSubmitGenre = async (e) => {
    e.preventDefault();
    if (!newGenreName.trim()) {
      alert('Παρακαλώ γράψτε το όνομα του είδους!');
      return;
    }

    try {
      if (editingId) {
        
        const updatedGenre = await updateGenre(editingId, { name: newGenreName });

        
        const oldGenreName = fullGenres.find(g => g.id === editingId)?.name;

        
        setFullGenres(fullGenres.map(g => g.id === editingId ? updatedGenre : g));
        
        
        setGenres(genres.map(name => name === oldGenreName ? updatedGenre.name : name));

        
      } else {
        const savedGenre = await createGenre({ name: newGenreName });
        setFullGenres([...fullGenres, savedGenre]);
        setGenres([...genres, savedGenre.name]);
      }

      
      handleCancelEdit();
    } catch (error) {
      alert('Υπήρξε πρόβλημα κατά την αποθήκευση του είδους.');
      console.error(error);
    }
  };

  const handleDeleteGenre = async (idToDelete, nameToDelete) => {
    const confirmDelete = window.confirm(`Είστε σίγουροι ότι θέλετε να διαγράψετε το είδος "${nameToDelete}";`);
    
    if (confirmDelete) {
      try {
        await deleteGenre(idToDelete);
        setFullGenres(fullGenres.filter(g => g.id !== idToDelete));
        setGenres(genres.filter(name => name !== nameToDelete));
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
        <h2>Διαχείριση Ειδών (Admin Genres)</h2>
        <button onClick={handleLogout} style={{ padding: '8px 15px', backgroundColor: '#ff4d4d', color: 'white', border: 'none', cursor: 'pointer' }}>
          Αποσύνδεση
        </button>
      </div>

      {}
      <div style={{ backgroundColor: editingId ? '#fff3cd' : '#f9f9f9', padding: '20px', borderRadius: '5px', marginBottom: '30px', border: editingId ? '1px solid #ffeeba' : 'none' }}>
        <h3>{editingId ? 'Επεξεργασία Είδους' : 'Προσθήκη Νέου Είδους'}</h3>
        <form onSubmit={handleSubmitGenre} style={{ display: 'flex', gap: '15px', alignItems: 'flex-end' }}>
          <div style={{ flex: '1' }}>
            <label>Όνομα Είδους:</label><br />
            <input 
              type="text" 
              value={newGenreName} 
              onChange={(e) => setNewGenreName(e.target.value)} 
              style={{ width: '100%', padding: '8px', marginTop: '5px' }} 
              placeholder="π.χ. Horror"
            />
          </div>
          
          <button type="submit" style={{ padding: '10px 20px', backgroundColor: editingId ? '#ff9800' : '#4CAF50', color: 'white', border: 'none', cursor: 'pointer', fontWeight: 'bold' }}>
            {editingId ? 'Αποθήκευση' : 'Καταχώρηση'}
          </button>
          
          {editingId && (
            <button type="button" onClick={handleCancelEdit} style={{ padding: '10px 20px', backgroundColor: '#6c757d', color: 'white', border: 'none', cursor: 'pointer', fontWeight: 'bold' }}>
              Ακύρωση
            </button>
          )}
        </form>
      </div>

      {}
      <h3>Λίστα Καταχωρημένων Ειδών</h3>
      <table border="1" cellPadding="10" style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
        <thead>
          <tr style={{ backgroundColor: '#eee' }}>
            <th>ID</th>
            <th>Όνομα Είδους</th>
            <th style={{ width: '180px', textAlign: 'center' }}>Ενέργειες</th>
          </tr>
        </thead>
        <tbody>
          {fullGenres.map((genre) => (
            <tr key={genre.id}>
              <td>{genre.id}</td>
              <td><strong>{genre.name}</strong></td>
              <td style={{ textAlign: 'center', display: 'flex', gap: '5px', justifyContent: 'center' }}>
                
                {}
                <button onClick={() => handleEditClick(genre)} style={{ backgroundColor: '#2196F3', color: 'white', border: 'none', padding: '5px 10px', borderRadius: '3px', cursor: 'pointer' }}>
                  Επεξεργασία
                </button>

                <button onClick={() => handleDeleteGenre(genre.id, genre.name)} style={{ backgroundColor: '#ff4d4d', color: 'white', border: 'none', padding: '5px 10px', borderRadius: '3px', cursor: 'pointer' }}>
                  Διαγραφή
                </button>

              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}