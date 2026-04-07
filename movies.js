// Define the Movie class
class Movie {
  // private properties
  #title;
  #cast;
  #description;
  #rating;

  constructor(title, cast, description, rating) {
    this.#title = title;
    this.#cast = cast;
    this.#description = description;
    this.#rating = rating;
  }

  // Method to update rating
  updateRating(newRating) {
    this.#rating = newRating;
  }

  // Method to display info
  displayInfo() {
    const div = document.getElementById("movie-info");

    div.innerHTML += `
      <p><strong>Title:</strong> ${this.#title}</p>
      <p><strong>Cast:</strong> ${this.#cast.join(", ")}</p>
      <p><strong>Description:</strong> ${this.#description}</p>
      <p><strong>Rating:</strong> ${this.#rating}</p>
      <br>
    `;
  }

  // Getter for title (needed for search)
  getTitle() {
    return this.#title;
  }
}

// Create a movie object
let movie1 = new Movie(
  "The Shawshank Redemption",
  ["Tim Robbins", "Morgan Freeman"],
  "Two imprisoned men bond over a number of years, finding redemption.",
  9.3
);

// Display initial info
movie1.displayInfo();

// Create movies array
let movies = [];
movies.push(movie1);

// Function to update rating by title
function updateMovieRating(title, newRating) {
  for (let movie of movies) {
    if (movie.getTitle() === title) {
      movie.updateRating(newRating);

      // Show updated section
      document.getElementById("movie-info").innerHTML += "<h3>Updated Rating:</h3>";
      movie.displayInfo();
    }
  }
}

// Update rating
updateMovieRating("The Shawshank Redemption", 9.5);