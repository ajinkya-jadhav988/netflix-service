// Same-origin relative path: the ALB Ingress routes /movies to the backend service.
// For local development, use the backend directly. In production, the relative path works via ALB/Ingress.
const API_URL = window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1"
    ? "http://localhost:18080/movies"
    : "/movies";

fetch(API_URL)
  .then(response => response.json())
  .then(data => {
    const moviesDiv = document.getElementById("movies");
    moviesDiv.innerHTML = ""; // clear existing content

    data.forEach(movie => {
      const card = document.createElement("div");
      card.className = "movie-card";

      card.innerHTML = `
        <img src="${movie.imageUrl}" alt="${movie.title}" class="movie-img" />
        <div class="movie-title">${movie.title}</div>
        <div class="movie-genre">${movie.genre}</div>
      `;

      moviesDiv.appendChild(card);
    });
  })
  .catch(err => {
    console.error("Error fetching movies:", err);
  });

