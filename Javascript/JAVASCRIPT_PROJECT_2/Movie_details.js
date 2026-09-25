const API_KEY = window.MOVIE_HUB_CONFIG?.API_KEY || "YOUR_API_KEY";
const FAVORITES_KEY = "movieHubFavorites";
const movieDetail = document.querySelector("#movie-detail");
const imdbID = new URLSearchParams(location.search).get("id")?.trim();

if (imdbID) searchMovie(imdbID);
else showDetailMessage("No movie selected", "Return to search and choose a movie to see its details.");

async function searchMovie(movieId) {
    movieDetail.innerHTML = '<div class="detail-loading"><span class="spinner"></span><p>Loading movie details...</p></div>';
    try {
        const url = new URL("https://www.omdbapi.com/");
        url.search = new URLSearchParams({ apikey: API_KEY, i: movieId, plot: "full" }).toString();
        const response = await fetch(url);
        if (!response.ok) throw new Error("The movie service is unavailable right now.");
        const data = await response.json();
        if (data.Response !== "True") throw new Error(data.Error || "Movie not found.");
        displayMovie(data);
    } catch (error) { showDetailMessage("We could not load this movie", error.message); }
}

function displayMovie(data) {
    const poster = data.Poster && data.Poster !== "N/A" ? `<img src="${escapeAttribute(data.Poster)}" alt="${escapeAttribute(data.Title)} poster">` : '<div class="detail-poster-placeholder">No poster available</div>';
    const favorites = getFavorites();
    const isFavorite = favorites.some((movie) => movie.imdbID === data.imdbID);
    document.title = `${data.Title} | Movie Hub`;
    movieDetail.innerHTML = `<article class="detail-layout"><div class="detail-poster">${poster}</div><div class="detail-copy"><p class="eyebrow">Movie details</p><h1>${escapeHtml(data.Title)}</h1><div class="meta-row"><span>${value(data.Year)}</span><span>${value(data.Rated)}</span><span>${value(data.Runtime)}</span></div><div class="detail-actions"><span class="rating-badge">IMDb ${value(data.imdbRating, "-")} / 10</span><button class="secondary-button favorite-detail" type="button">${isFavorite ? "Saved to favorites" : "Add to favorites"}</button><a class="primary-button" href="https://www.imdb.com/title/${encodeURIComponent(data.imdbID)}" target="_blank" rel="noopener noreferrer">View on IMDb &lt;</a></div><section class="plot-section"><h2>Plot overview</h2><p>${value(data.Plot, "No plot summary available.")}</p></section><dl class="info-grid">${infoItem("Genre", data.Genre)}${infoItem("Director", data.Director)}${infoItem("Writer", data.Writer)}${infoItem("Actors", data.Actors)}${infoItem("Language", data.Language)}${infoItem("Country", data.Country)}${infoItem("Released", data.Released)}${infoItem("Awards", data.Awards)}${infoItem("Production", data.Production)}</dl></div></article>`;
    document.querySelector(".favorite-detail").addEventListener("click", () => toggleFavorite(data));
}

function toggleFavorite(movie) {
    const favorites = getFavorites();
    const index = favorites.findIndex((item) => item.imdbID === movie.imdbID);
    if (index >= 0) favorites.splice(index, 1); else favorites.push(movie);
    localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
    displayMovie(movie);
}

function getFavorites() { try { return JSON.parse(localStorage.getItem(FAVORITES_KEY)) || []; } catch { return []; } }
function infoItem(label, content) { return content && content !== "N/A" ? `<div><dt>${label}</dt><dd>${escapeHtml(content)}</dd></div>` : ""; }
function value(content, fallback = "Not available") { return content && content !== "N/A" ? escapeHtml(content) : fallback; }
function showDetailMessage(title, text) { movieDetail.innerHTML = `<div class="message-state error"><span class="message-icon">!</span><h1>${escapeHtml(title)}</h1><p>${escapeHtml(text)}</p><a class="primary-button" href="index.html#search">Back to search</a></div>`; }
function escapeHtml(value) { return String(value).replace(/[&<>'"]/g, (character) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "'": "&#39;", '"': "&quot;" }[character])); }
function escapeAttribute(value) { return escapeHtml(value); }