import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Login() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault(); 

    if (username === 'admin' && password === 'admin123') {
      setError('');
      localStorage.setItem('isAdmin', 'true'); 
      navigate('/admin/movies'); 
    } else {
      setError('Λάθος όνομα χρήστη ή κωδικός.');
    }
  };

  return (
    <div style={{ maxWidth: '300px', margin: '0 auto', marginTop: '50px' }}>
      <h2>Σύνδεση Admin</h2>
      <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
        <div>
          <label>Όνομα Χρήστη:</label><br />
          <input 
            type="text" 
            value={username}
            onChange={(e) => setUsername(e.target.value)} 
            style={{ width: '100%', padding: '5px' }}
          />
        </div>
        <div>
          <label>Κωδικός Πρόσβασης:</label><br />
          <input 
            type="password" 
            value={password}
            onChange={(e) => setPassword(e.target.value)} 
            style={{ width: '100%', padding: '5px' }}
          />
        </div>
        {error && <p style={{ color: 'red', margin: '0' }}>{error}</p>}
        <button type="submit" style={{ padding: '10px', cursor: 'pointer' }}>
          Είσοδος
        </button>
      </form>
    </div>
  );
}