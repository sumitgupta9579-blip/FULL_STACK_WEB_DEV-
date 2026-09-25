const API_KEY = window.MOVIE_HUB_CONFIG?.API_KEY || "YOUR_API_KEY";
const FAVORITES_KEY = "movieHubFavorites";
const movieForm = document.querySelector("#movieForm");
const movieInput = document.querySelector("#movieInput");
const movieHub = document.querySelector("#movieHub");
const resultsTitle = document.querySelector("#results-title");
const filters = document.querySelector("#filters");
const typeFilter = document.querySelector("#type-filter");
const sortFilter = document.querySelector("#sort-filter");
const loadMoreButton = document.querySelector("#load-more");
const favoritesGrid = document.querySelector("#favorites-grid");
let currentQuery = "";
let currentPage = 1;
let totalResults = 0;
let searchResults = [];

movieForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const query = movieInput.value.trim();
    if (!query) {
        showMessage(movieHub, "Start with a movie title or actor.", "Use the search field above to explore the archive.", "empty");
        return;
    }
    searchMovies(query, 1);
});

async function searchMovies(movieName, page = 1) {
    if (page === 1) {
        currentQuery = movieName;
        currentPage = 1;
        searchResults = [];
        showLoading();
    } else {
        loadMoreButton.disabled = true;
        loadMoreButton.textContent = "Loading...";
    }
    try {
        const url = new URL("https://www.omdbapi.com/");
        url.search = new URLSearchParams({ apikey: API_KEY, s: movieName, page }).toString();
        const response = await fetch(url);
        if (!response.ok) throw new Error("The movie service is unavailable right now.");
        const data = await response.json();
        if (data.Response !== "True") throw new Error(data.Error || "No movies found.");
        searchResults = page === 1 ? data.Search : [...searchResults, ...data.Search];
        totalResults = Number(data.totalResults) || searchResults.length;
        currentPage = page;
        renderResults();
    } catch (error) {
        if (page === 1) showMessage(movieHub, error.message, "Try another title or check your API key and connection.", "error");
        loadMoreButton.hidden = true;
    } finally {
        loadMoreButton.disabled = false;
        loadMoreButton.textContent = "Load more";
    }
}

function renderResults() {
    resultsTitle.textContent = `Results for “${currentQuery}”`;
    filters.hidden = false;
    displayMovies(getFilteredResults(), movieHub);
    loadMoreButton.hidden = searchResults.length >= totalResults || currentPage >= 10;
}

function getFilteredResults() {
    const type = typeFilter.value;
    const sort = sortFilter.value;
    const results = searchResults.filter((movie) => type === "all" || movie.Type === type);
    return [...results].sort((first, second) => {
        if (sort === "title-asc") return first.Title.localeCompare(second.Title);
        if (sort === "title-desc") return second.Title.localeCompare(first.Title);
        if (sort === "year-asc" || sort === "year-desc") {
            const difference = parseInt(first.Year, 10) - parseInt(second.Year, 10);
            return sort === "year-asc" ? difference : -difference;
        }
        return 0;
    });
}

function displayMovies(movies, target) {
    target.innerHTML = "";
    if (!movies.length) {
        showMessage(target, "No matches for this filter.", "Try another type or clear the filters.", "empty");
        return;
    }
    movies.forEach((movie) => target.insertAdjacentHTML("beforeend", movieCardTemplate(movie)));
}

function movieCardTemplate(movie) {
    const favorite = getFavorites().some((item) => item.imdbID === movie.imdbID);
    const poster = movie.Poster && movie.Poster !== "N/A" ? `<img loading="lazy" src="${escapeAttribute(movie.Poster)}" alt="${escapeAttribute(movie.Title)} poster">` : `<div class="poster-placeholder">No poster<br>available</div>`;
    return `<article class="movie-card" data-imdb-id="${escapeAttribute(movie.imdbID)}"><a class="card-poster" href="Movie_details.html?id=${encodeURIComponent(movie.imdbID)}">${poster}<span class="type-badge">${escapeHtml(movie.Type || "Title")}</span></a><div class="card-body"><h3>${escapeHtml(movie.Title)}</h3><p class="card-year">${escapeHtml(movie.Year || "Year unavailable")}</p><div class="card-actions"><a class="text-button" href="Movie_details.html?id=${encodeURIComponent(movie.imdbID)}">View details</a><button class="favorite-button ${favorite ? "is-favorite" : ""}" type="button" data-action="favorite" aria-label="${favorite ? "Remove" : "Add"} ${escapeAttribute(movie.Title)} ${favorite ? "from" : "to"} favorites">${favorite ? "Saved" : "Save"}</button></div></div></article>`;
}

function showLoading() {
    movieHub.innerHTML = `<div class="loading-state"><span class="spinner"></span><p>Scanning the archive...</p></div>${Array.from({ length: 6 }, () => '<div class="skeleton-card"><div class="skeleton-poster"></div><div class="skeleton-line"></div><div class="skeleton-short"></div></div>').join("")}`;
    resultsTitle.textContent = "Finding your next watch";
    filters.hidden = true;
    loadMoreButton.hidden = true;
}

function showMessage(target, title, text, type) {
    target.innerHTML = `<div class="message-state ${type}"><span class="message-icon">${type === "error" ? "!" : "?"}</span><h3>${escapeHtml(title)}</h3><p>${escapeHtml(text)}</p></div>`;
}

function getFavorites() {
    try { return JSON.parse(localStorage.getItem(FAVORITES_KEY)) || []; } catch { return []; }
}

function saveFavorites(favorites) {
    localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
    renderFavorites();
    if (searchResults.length) renderResults();
    document.querySelectorAll(".favorite-count").forEach((count) => { count.textContent = favorites.length; });
}

function renderFavorites() {
    const favorites = getFavorites();
    if (!favorites.length) {
        showMessage(favoritesGrid, "Your watchlist is waiting.", "Your favorite movies will appear here.", "empty");
        return;
    }
    displayMovies(favorites, favoritesGrid);
}

movieHub.addEventListener("click", handleCardAction);
favoritesGrid.addEventListener("click", handleCardAction);
function handleCardAction(event) {
    const favoriteButton = event.target.closest('[data-action="favorite"]');
    if (!favoriteButton) return;
    event.preventDefault();
    const card = favoriteButton.closest(".movie-card");
    const movie = [...searchResults, ...getFavorites()].find((item) => item.imdbID === card.dataset.imdbId);
    if (!movie) return;
    const favorites = getFavorites();
    const index = favorites.findIndex((item) => item.imdbID === movie.imdbID);
    if (index >= 0) favorites.splice(index, 1); else favorites.push(movie);
    saveFavorites(favorites);
}

loadMoreButton.addEventListener("click", () => searchMovies(currentQuery, currentPage + 1));
typeFilter.addEventListener("change", renderResults);
sortFilter.addEventListener("change", renderResults);
document.querySelector(".menu-toggle").addEventListener("click", (event) => {
    const expanded = event.currentTarget.getAttribute("aria-expanded") === "true";
    event.currentTarget.setAttribute("aria-expanded", String(!expanded));
    document.querySelector(".nav-links").classList.toggle("is-open", !expanded);
});

function escapeHtml(value) { return String(value).replace(/[&<>'"]/g, (character) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "'": "&#39;", '"': "&quot;" }[character])); }
function escapeAttribute(value) { return escapeHtml(value); }

renderFavorites();
document.querySelectorAll(".favorite-count").forEach((count) => { count.textContent = getFavorites().length; });