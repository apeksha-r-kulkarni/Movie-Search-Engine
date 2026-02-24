let defaultval = "avenger";

document.getElementById("searchbtn")
        .addEventListener("click", findmovie);

function findmovie() {
    let searchmovie = document.getElementById("searchhere");
    let searchval = searchmovie.value.trim();

    if (searchval !== "") {
        defaultval = searchval;
        getMovie();   // 🔥 THIS WAS MISSING
    }
}

async function getMovie() {
    try {
        let response = await fetch(`https://www.omdbapi.com/?s=${defaultval}&apikey=7ce10c9c`);
        let movies = await response.json();

        let omdMovies = document.getElementById("showmoviedetails");
        omdMovies.innerHTML = "";

        if (movies.Response === "False") {
            omdMovies.innerHTML = "<h2>No movies found</h2>";
            return;
        }

        movies.Search.forEach((movie) => {
            omdMovies.innerHTML += `
                <div class="moviecard">
                    <div><h3>${movie.Title}</h3></div>
                    <div class="movieimg">
                        <img src="${movie.Poster === "N/A" ? "./no_image_available.jpg" : movie.Poster}" alt="${movie.Title}">
                    </div>
                    <div>${movie.Year}</div>
                </div>
            `;
        });

    } catch (error) {
        console.error("Error fetching movies:", error);
    }
}

getMovie();  // Default load