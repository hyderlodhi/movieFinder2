var input = document.getElementById('search-input')
var resultContainer = document.getElementById('result')


var timeout = null; // for debouncing

input.addEventListener('input', function () {
    clearTimeout(timeout); // cancel previous request
    timeout = setTimeout(() => {
        searchMovie();
    }, 500); // wait 500ms after user stops typing
});

function searchMovie() {
    const query = input.value.trim();
    if (!query) {
        alert("Please enter a movie name!");
        return;
    }
    const apiUrl = `https://www.omdbapi.com/?s=${encodeURIComponent(query)}&apikey=4c08095a`;

    const requestOptions = {
        method: "GET",
        redirect: "follow"
    };

    fetch(apiUrl)
        .then((response) => response.json())

        .then((result) => {
            console.log(result)
            resultContainer.innerHTML = ""
            if (result.Response === "True") {
                result.Search.forEach(item => {
                    resultContainer.innerHTML += `
                        <div class="movie-card">
                            <img src="${item.Poster !== "N/A" ? item.Poster : 'https://via.placeholder.com/200x300?text=No+Image'}" alt="${item.Title}">
                            <h3>${item.Title}</h3>
                            <p>Year: ${item.Year}</p>
                            <p>Type: ${item.Type}</p>
                            <a href="https://www.imdb.com/title/${item.imdbID}" target="_blank">View on IMDb</a>
                        </div>`;
                });
            } else {
                resultContainer.innerHTML = `<p>No movies found for "${query}".</p>`;
            }
        })


        .catch((error) => console.error(error));
}