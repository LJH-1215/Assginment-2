// SearchController - Handles search, filter, and sort operations
class SearchController {
    constructor(movieCollection, movieView) {
        this.movieCollection = movieCollection;
        this.movieView = movieView;
        this.currentMovies = movieCollection.getAllMovies();
        this.currentPage = 1;
        this.itemsPerPage = 6;
        this.currentSearchQuery = '';
        this.currentSortCriteria = 'title-asc';
        this.currentGenreFilter = 'all';
        this.currentYearFilter = 'all';
        
        this.bindEvents();
    }

    bindEvents() {
        // Search button click
        const searchBtn = document.getElementById('search-btn');
        if (searchBtn) {
            searchBtn.addEventListener('click', () => this.performSearch());
        }

        // Search input enter key
        const searchInput = document.getElementById('search-input');
        if (searchInput) {
            searchInput.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    this.performSearch();
                }
            });
        }

        // Sort select change
        const sortSelect = document.getElementById('sort-select');
        if (sortSelect) {
            sortSelect.addEventListener('change', (e) => {
                this.currentSortCriteria = e.target.value;
                this.applyFiltersAndRender();
            });
        }

        // Genre filter change
        const genreFilter = document.getElementById('genre-filter');
        if (genreFilter) {
            genreFilter.addEventListener('change', (e) => {
                this.currentGenreFilter = e.target.value;
                this.applyFiltersAndRender();
            });
        }

        // Year filter change
        const yearFilter = document.getElementById('year-filter');
        if (yearFilter) {
            yearFilter.addEventListener('change', (e) => {
                this.currentYearFilter = e.target.value;
                this.applyFiltersAndRender();
            });
        }

        // Reset filters button
        const resetBtn = document.getElementById('reset-filters');
        if (resetBtn) {
            resetBtn.addEventListener('click', () => this.resetFilters());
        }

        // Pagination page change event
        window.addEventListener('pageChange', (e) => {
            this.currentPage = e.detail.page;
            this.applyFiltersAndRender();
        });
    }

    // Perform search
    performSearch() {
        const searchInput = document.getElementById('search-input');
        if (searchInput) {
            this.currentSearchQuery = searchInput.value.trim();
            this.currentPage = 1; // Reset to first page on new search
            this.applyFiltersAndRender();
        }
    }

    // Apply all filters and render results
    applyFiltersAndRender() {
        // Start with all movies
        let filteredMovies = this.movieCollection.getAllMovies();
        
        // Apply search filter
        if (this.currentSearchQuery) {
            filteredMovies = this.movieCollection.searchMovies(this.currentSearchQuery);
        }
        
        // Apply genre filter
        if (this.currentGenreFilter !== 'all') {
            filteredMovies = filteredMovies.filter(movie => 
                movie.genre === this.currentGenreFilter
            );
        }
        
        // Apply year filter
        if (this.currentYearFilter !== 'all') {
            filteredMovies = filteredMovies.filter(movie => 
                movie.year === parseInt(this.currentYearFilter)
            );
        }
        
        // Apply sorting
        filteredMovies = this.movieCollection.sortMovies.call(
            { movies: filteredMovies },
            this.currentSortCriteria
        );
        
        // Update current movies
        this.currentMovies = filteredMovies;
        
        // Render results
        this.movieView.renderMovieList(
            filteredMovies,
            this.currentPage,
            this.itemsPerPage
        );
    }

    // Reset all filters
    resetFilters() {
        this.currentSearchQuery = '';
        this.currentSortCriteria = 'title-asc';
        this.currentGenreFilter = 'all';
        this.currentYearFilter = 'all';
        this.currentPage = 1;
        
        // Reset form elements
        const searchInput = document.getElementById('search-input');
        const sortSelect = document.getElementById('sort-select');
        const genreFilter = document.getElementById('genre-filter');
        const yearFilter = document.getElementById('year-filter');
        
        if (searchInput) searchInput.value = '';
        if (sortSelect) sortSelect.value = 'title-asc';
        if (genreFilter) genreFilter.value = 'all';
        if (yearFilter) yearFilter.value = 'all';
        
        // Render all movies
        this.currentMovies = this.movieCollection.getAllMovies();
        this.movieView.renderMovieList(
            this.currentMovies,
            this.currentPage,
            this.itemsPerPage
        );
    }

    // Get current state (for debugging)
    getState() {
        return {
            query: this.currentSearchQuery,
            sort: this.currentSortCriteria,
            genre: this.currentGenreFilter,
            year: this.currentYearFilter,
            page: this.currentPage,
            totalMovies: this.currentMovies.length
        };
    }
}