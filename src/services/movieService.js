
const API_URL = import.meta.env.VITE_API_URL;


export async function getMovies() {
  const response = await fetch(`${API_URL}/movies`);
  if (!response.ok) throw new Error("Αποτυχία φόρτωσης ταινιών");
  return response.json();
}


export async function getGenres() {
  const response = await fetch(`${API_URL}/genres`);
  if (!response.ok) throw new Error("Αποτυχία φόρτωσης ειδών");
  return response.json();
}


export async function createMovie(movieData) {
  const response = await fetch(`${API_URL}/movies`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(movieData),
  });
  if (!response.ok) throw new Error("Αποτυχία δημιουργίας ταινίας");
  return response.json();
}


export async function deleteMovie(id) {
  const response = await fetch(`${API_URL}/movies/${id}`, {
    method: "DELETE",
  });
  if (!response.ok) throw new Error("Αποτυχία διαγραφής ταινίας");
  return response.json();
}


export async function searchMoviesByTitle(searchTerm) {
  const response = await fetch(`${API_URL}/movies?title_like=${searchTerm}`);
  if (!response.ok) throw new Error("Αποτυχία αναζήτησης ταινιών");
  return response.json();
}


export async function getMovieById(id) {
  const response = await fetch(`${API_URL}/movies/${id}?_expand=genre`);
  if (!response.ok) throw new Error("Η ταινία δεν βρέθηκε");
  return response.json();
}


export async function getMovieReviews(movieId) {
  const response = await fetch(`${API_URL}/reviews?movieId=${movieId}`);
  if (!response.ok) throw new Error("Αποτυχία φόρτωσης κριτικών");
  return response.json();
}


export async function createReview(reviewData) {
  const response = await fetch(`${API_URL}/reviews`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(reviewData),
  });
  if (!response.ok) throw new Error("Αποτυχία δημιουργίας κριτικής");
  return response.json();
}


export async function createGenre(genreData) {
  const response = await fetch(`${API_URL}/genres`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(genreData),
  });
  if (!response.ok) throw new Error("Αποτυχία δημιουργίας είδους");
  return response.json();
}


export async function deleteGenre(id) {
  const response = await fetch(`${API_URL}/genres/${id}`, {
    method: "DELETE",
  });
  if (!response.ok) throw new Error("Αποτυχία διαγραφής είδους");
  return response.json();
}


export async function updateMovie(id, movieData) {
  const response = await fetch(`${API_URL}/movies/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(movieData),
  });
  if (!response.ok) throw new Error("Αποτυχία ενημέρωσης ταινίας");
  return response.json();
}


export async function updateGenre(id, genreData) {
  const response = await fetch(`${API_URL}/genres/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(genreData),
  });
  if (!response.ok) throw new Error("Αποτυχία ενημέρωσης είδους");
  return response.json();
}


export async function deleteMovieAndReviews(movieId) {
  const reviewsResponse = await fetch(`${API_URL}/reviews?movieId=${movieId}`);
  const reviews = await reviewsResponse.json();

  
  for (let review of reviews) {
    await fetch(`${API_URL}/reviews/${review.id}`, { method: "DELETE" });
  }

  
  const movieResponse = await fetch(`${API_URL}/movies/${movieId}`, { method: "DELETE" });
  if (!movieResponse.ok) throw new Error("Αποτυχία διαγραφής ταινίας");
  return movieResponse.json();
}

export async function getAllReviews() {
  const response = await fetch(`${API_URL}/reviews`);
  if (!response.ok) throw new Error("Αποτυχία φόρτωσης κριτικών");
  return response.json();
}