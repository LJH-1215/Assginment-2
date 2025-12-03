// MovieCollection Model - Manages the collection of movies
class MovieCollection {
    constructor() {
        this.movies = this.loadSampleMovies();
    }
    // Load sample movie data with images
    loadSampleMovies() {
        return [
            new Movie(
                1,
                "The Shawshank Redemption",
                "Frank Darabont",
                1994,
                "Drama",
                9.3,
                142,
                ["Tim Robbins", "Morgan Freeman", "Bob Gunton"],
                "Two imprisoned men bond over a number of years, finding solace and eventual redemption through acts of common decency.",
                "A masterpiece of storytelling with incredible performances.",
                "https://m.media-amazon.com/images/M/MV5BNDE3ODcxYzMtY2YzZC00NmNlLWJiNDMtZDViZWM2MzIxZDYwXkEyXkFqcGdeQXVyNjAwNDUxODI@._V1_FMjpg_UX1000_.jpg"
            ),
            new Movie(
                2,
                "The Godfather",
                "Francis Ford Coppola",
                1972,
                "Crime",
                9.2,
                175,
                ["Marlon Brando", "Al Pacino", "James Caan"],
                "The aging patriarch of an organized crime dynasty transfers control to his reluctant son.",
                "The perfect blend of crime drama and family saga.",
                "https://m.media-amazon.com/images/M/MV5BM2MyNjYxNmUtYTAwNi00MTYxLWJmNWYtYzZlODY3ZTk3OTFlXkEyXkFqcGdeQXVyNzkwMjQ5NzM@._V1_FMjpg_UX1000_.jpg"
            ),
            new Movie(
                3,
                "The Dark Knight",
                "Christopher Nolan",
                2008,
                "Action",
                9.0,
                152,
                ["Christian Bale", "Heath Ledger", "Aaron Eckhart"],
                "Batman faces the Joker, a criminal mastermind who seeks to undermine order and create chaos in Gotham.",
                "Heath Ledger's Joker is one of cinema's greatest performances.",
                "https://m.media-amazon.com/images/M/MV5BMTMxNTMwODM0NF5BMl5BanBnXkFtZTcwODAyMTk2Mw@@._V1_FMjpg_UX1000_.jpg"
            ),
            new Movie(
                4,
                "Pulp Fiction",
                "Quentin Tarantino",
                1994,
                "Crime",
                8.9,
                154,
                ["John Travolta", "Uma Thurman", "Samuel L. Jackson"],
                "The lives of two mob hitmen, a boxer, and a pair of diner bandits intertwine in four tales of violence and redemption.",
                "Tarantino's masterpiece of non-linear storytelling.",
                "https://m.media-amazon.com/images/M/MV5BNGNhMDIzZTUtNTBlZi00MTRlLWFjM2ItYzViMjE3YzI5MjljXkEyXkFqcGdeQXVyNzkwMjQ5NzM@._V1_FMjpg_UX1000_.jpg"
            ),
            new Movie(
                5,
                "Inception",
                "Christopher Nolan",
                2010,
                "Sci-Fi",
                8.8,
                148,
                ["Leonardo DiCaprio", "Joseph Gordon-Levitt", "Elliot Page"],
                "A thief who steals corporate secrets through dream-sharing technology is given the inverse task of planting an idea into a target's mind.",
                "Mind-bending concept with stunning visual effects.",
                "https://m.media-amazon.com/images/M/MV5BMjAxMzY3NjcxNF5BMl5BanBnXkFtZTcwNTI5OTM0Mw@@._V1_FMjpg_UX1000_.jpg"
            ),
            new Movie(
                6,
                "Parasite",
                "Bong Joon Ho",
                2019,
                "Thriller",
                8.6,
                132,
                ["Song Kang-ho", "Lee Sun-kyun", "Cho Yeo-jeong"],
                "A poor family schemes to become employed by a wealthy family by infiltrating their household.",
                "Brilliant social commentary wrapped in a thriller.",
                "https://m.media-amazon.com/images/M/MV5BYWZjMjk3ZTItODQ2ZC00NTY5LWE0ZDYtZTI3MjcwN2Q5NTVkXkEyXkFqcGdeQXVyODk4OTc3MTY@._V1_FMjpg_UX1000_.jpg"
            ),
            new Movie(
                7,
                "Spirited Away",
                "Hayao Miyazaki",
                2001,
                "Animation",
                8.6,
                125,
                ["Rumi Hiiragi", "Miyu Irino", "Mari Natsuki"],
                "During her family's move to the suburbs, a sullen 10-year-old girl wanders into a world ruled by gods, witches, and spirits.",
                "A beautiful, imaginative masterpiece from Studio Ghibli.",
                "https://m.media-amazon.com/images/M/MV5BMjlmZmI5MDctNDE2YS00YWE0LWE5ZWItZDBhYWQ0NTcxNWRhXkEyXkFqcGdeQXVyMTMxODk2OTU@._V1_FMjpg_UX1000_.jpg"
            ),
            new Movie(
                8,
                "La La Land",
                "Damien Chazelle",
                2016,
                "Musical",
                8.0,
                128,
                ["Ryan Gosling", "Emma Stone", "John Legend"],
                "A jazz pianist falls for an aspiring actress in Los Angeles.",
                "A modern musical that captures the magic of old Hollywood.",
                "https://m.media-amazon.com/images/M/MV5BMzUzNDM2NzM2MV5BMl5BanBnXkFtZTgwNTM3NTg4OTE@._V1_FMjpg_UX1000_.jpg"
            ),
            new Movie(
                9,
                "Get Out",
                "Jordan Peele",
                2017,
                "Horror",
                7.7,
                104,
                ["Daniel Kaluuya", "Allison Williams", "Catherine Keener"],
                "A young African-American visits his white girlfriend's parents for the weekend, where his simmering uneasiness about their reception of him eventually reaches a boiling point.",
                "Smart social horror that redefines the genre.",
                "https://m.media-amazon.com/images/M/MV5BMjUxMDQwNjcyNl5BMl5BanBnXkFtZTgwNzcwMzc0MTI@._V1_FMjpg_UX1000_.jpg"
            ),
            new Movie(
                10,
                "Everything Everywhere All at Once",
                "Daniel Kwan, Daniel Scheinert",
                2022,
                "Adventure",
                7.8,
                139,
                ["Michelle Yeoh", "Stephanie Hsu", "Ke Huy Quan"],
                "An aging Chinese immigrant is swept up in an insane adventure, where she alone can save the world by exploring other universes connecting with the lives she could have led.",
                "An absurd, emotional, and wildly creative cinematic experience.",
                "https://m.media-amazon.com/images/M/MV5BYTdiOTIyZTQtNmQ1OS00NjZlLWIyMTgtYzk5Y2M3ZDVmMDk1XkEyXkFqcGdeQXVyMTAzMDg4NzU0._V1_FMjpg_UX1000_.jpg"
            )
        ];
    }
    // Get all movies
    getAllMovies() {
        return this.movies;
    }
    // Get movie by ID
    getMovieById(id) {
        return this.movies.find(movie => movie.id === id);
    }
    // Search movies
    searchMovies(query) {
        if (!query) return this.movies;
        return this.movies.filter(movie => movie.matchesSearch(query));
    }
    // Sort movies
    sortMovies(criteria) {
        const sortedMovies = [...this.movies];
        
        switch(criteria) {
            case 'title-asc':
                return sortedMovies.sort((a, b) => a.title.localeCompare(b.title));
            case 'title-desc':
                return sortedMovies.sort((a, b) => b.title.localeCompare(a.title));
            case 'year-asc':
                return sortedMovies.sort((a, b) => a.year - b.year);
            case 'year-desc':
                return sortedMovies.sort((a, b) => b.year - a.year);
            case 'rating-desc':
                return sortedMovies.sort((a, b) => b.rating - a.rating);
            case 'rating-asc':
                return sortedMovies.sort((a, b) => a.rating - b.rating);
            default:
                return sortedMovies;
        }
    }
    // Filter movies by genre
    filterByGenre(genre) {
        if (genre === 'all') return this.movies;
        return this.movies.filter(movie => movie.genre === genre);
    }
    // Filter movies by year range
    filterByYear(year) {
        if (year === 'all') return this.movies;
        return this.movies.filter(movie => movie.year === parseInt(year));
    }
    // Get all unique genres
    getAllGenres() {
        const genres = this.movies.map(movie => movie.genre);
        return [...new Set(genres)];
    }
    // Get all unique years
    getAllYears() {
        const years = this.movies.map(movie => movie.year);
        return [...new Set(years)].sort((a, b) => b - a);
    }
    // Get featured movies (first 3)
    getFeaturedMovies() {
        return this.movies.slice(0, 3);
    }
    // Get similar movies (by genre)
    getSimilarMovies(currentMovieId, limit = 3) {
        const currentMovie = this.getMovieById(currentMovieId);
        if (!currentMovie) return [];
        
        return this.movies
            .filter(movie => movie.id !== currentMovieId && movie.genre === currentMovie.genre)
            .slice(0, limit);
    }
    // Get statistics
    getStatistics() {
        const totalMovies = this.movies.length;
        const totalGenres = this.getAllGenres().length;
        const avgRating = this.movies.reduce((sum, movie) => sum + movie.rating, 0) / totalMovies;
        
        return {
            totalMovies,
            totalGenres,
            avgRating: avgRating.toFixed(1)
        };
    }
}