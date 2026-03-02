
async function searchMovie() {

    let query = document.getElementById("searchInput").value.trim();

    if(query === "") return;

    let url = `https://imdb.iamidiotareyoutoo.com/search?q=${query}`;

    let response = await fetch(url);
    let data = await response.json();
    console.log("API returned", data);

    // the service returns an object with a `description` array, not `Search`
    let movies = Array.isArray(data.description) ? data.description : [];
    displayMovies(movies);
}


function displayMovies(movies) {

    let container = document.getElementById("movies");
    container.innerHTML = "";

    if (!movies || movies.length === 0) {
        container.innerHTML = "<h2>No movies found</h2>";
        return;
    }

    movies.forEach(movie => {
        // each movie object uses keys prefixed with ‘#’
        container.innerHTML += `
        <div class="movie">
            <img src="${movie['#IMG_POSTER'] || ''}" alt="${movie['#TITLE'] || ''}">
            <h3>${movie['#TITLE'] || 'Unknown'} (${movie['#YEAR'] || 'N/A'})</h3>
            <p>Actors: ${movie['#ACTORS'] || 'N/A'}</p>
            <p><a href="${movie['#IMDB_URL']}" target="_blank">IMDB</a></p>
        </div>
        `;
    });
}