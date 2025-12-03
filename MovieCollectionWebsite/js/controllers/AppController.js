// AppController - Main controller that coordinates the application
class AppController {
    constructor() {
        this.movieCollection = new MovieCollection();
        this.movieView = new MovieView();
        this.searchController = null;
        
        // Page-specific initialization
        this.currentPage = this.getCurrentPage();
    }

    // Get current page name from URL
    getCurrentPage() {
        const path = window.location.pathname;
        const page = path.split('/').pop() || 'index.html';
        return page;
    }

    // Initialize home page
    initHomePage() {
        // Render featured movies
        const featuredMovies = this.movieCollection.getFeaturedMovies();
        this.movieView.renderFeaturedMovies(featuredMovies);
        
        // Update statistics
        const stats = this.movieCollection.getStatistics();
        this.movieView.updateStatistics(stats);
    }

    // Initialize movies page
    initMoviesPage() {
        // Initialize search controller
        this.searchController = new SearchController(
            this.movieCollection,
            this.movieView
        );
        
        // Populate filter dropdowns
        this.movieView.populateFilterDropdowns(this.movieCollection);
        
        // Initial render
        this.searchController.applyFiltersAndRender();
    }

    // Initialize detail page
    initDetailPage() {
        // Get movie ID from URL
        const urlParams = new URLSearchParams(window.location.search);
        const movieId = parseInt(urlParams.get('id')) || 1;
        
        // Get movie details
        const movie = this.movieCollection.getMovieById(movieId);
        
        if (movie) {
            // Render movie details
            this.movieView.renderMovieDetails(movie);
            
            // Render similar movies
            const similarMovies = this.movieCollection.getSimilarMovies(movieId);
            this.movieView.renderSimilarMovies(similarMovies);
        } else {
            // Redirect to movies page if movie not found
            window.location.href = 'movies.html';
        }
    }

    // Initialize about page (no special initialization needed)
    initAboutPage() {
        // About page doesn't require special initialization
        console.log('About page initialized');
    }

    // Main initialization method
    init() {
        // Route to appropriate page initialization
        switch(this.currentPage) {
            case 'index.html':
                this.initHomePage();
                break;
            case 'movies.html':
                this.initMoviesPage();
                break;
            case 'detail.html':
                this.initDetailPage();
                break;
            case 'about.html':
                this.initAboutPage();
                break;
            default:
                console.log('Page not recognized');
        }
    }
}