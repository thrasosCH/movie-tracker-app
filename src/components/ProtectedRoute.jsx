import { Navigate } from 'react-router-dom';

// Το "children" είναι η σελίδα που προσπαθεί να δει ο χρήστης (π.χ. το AdminMovies)
export default function ProtectedRoute({ children }) {
  // Ελέγχουμε αν υπάρχει το 'isAdmin' στο localStorage
  const isAdmin = localStorage.getItem('isAdmin');

  // Αν δεν είναι admin, τον πετάμε αμέσως πίσω στη σελίδα του Login
  if (!isAdmin) {
    return <Navigate to="/login" />;
  }

  // Αν είναι admin, του επιτρέπουμε να δει τη σελίδα κανονικά
  return children;
}