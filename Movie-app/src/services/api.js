const API_KEY = "c5cc3975"
const BASE_URL = "http://www.omdbapi.com/"

async function getMovies(searchTerm) {
  try {
    const response = await fetch(`${BASE_URL}?apikey=${API_KEY}&s=${searchTerm}&type=movie`);
    const data = await response.json();

    if (data.Response === "True") {
      console.log("Movies found:", data.Search);
      return data.Search; // array of movies
    } else {
      console.error("Error:", data.Error);
      return [];
    }
  } catch (error) {
    console.error("Request failed:", error);
    return [];
  }
}

export {getMovies}