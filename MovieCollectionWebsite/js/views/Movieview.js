// MovieView - Handles rendering of movie data to the DOM
class MovieView {
    constructor() {
        // Cache DOM elements that are frequently accessed
        this.cacheElements();
    }

    cacheElements() {
        // Cache common elements
        this.movieListContainer = document.getElementById('movie-list');
        this.featuredContainer = document.getElementById('featured-movies');
        this.similarContainer = document.getElementById('similar-movies');
        this.resultsCount = document.getElementById('results-count');
    }

    // Render movie list
    renderMovieList(movies, currentPage = 1, itemsPerPage = 6) {
        if (!this.movieListContainer) return;
        
        // Calculate pagination
        const totalPages = Math.ceil(movies.length / itemsPerPage);
        const startIndex = (currentPage - 1) * itemsPerPage;
        const endIndex = startIndex + itemsPerPage;
        const paginatedMovies = movies.slice(startIndex, endIndex);
        
        // Clear container
        this.movieListContainer.innerHTML = '';
        
        // Render movies
        paginatedMovies.forEach(movie => {
            const movieCard = this.createMovieCard(movie);
            this.movieListContainer.appendChild(movieCard);
        });
        
        // Update results count
        if (this.resultsCount) {
            this.resultsCount.textContent = `Showing ${paginatedMovies.length} of ${movies.length} movies`;
        }
        
        // Render pagination
        this.renderPagination(movies.length, currentPage, itemsPerPage);
        
        return totalPages;
    }

    // Create movie card HTML with image
    createMovieCard(movie) {
        const card = document.createElement('div');
        card.className = 'movie-card';
        card.dataset.id = movie.id;
        
        const imageUrl = movie.getImageUrl();
        
        card.innerHTML = `
            <div class="movie-card-img">
                <img src="${imageUrl}" alt="${movie.title}" class="movie-poster" onerror="this.src='https://via.placeholder.com/300x400/2c3e50/ffffff?text=IMG+ERROR'">
            </div>
            <div class="movie-card-content">
                <h3 class="movie-card-title">${movie.title}</h3>
                <div class="movie-card-meta">
                    <span class="year-badge">${movie.year}</span>
                    <span class="rating-badge">★ ${movie.rating}</span>
                </div>
                <p><strong>Director:</strong> ${movie.director}</p>
                <div class="genre-tag">${movie.genre}</div>
            </div>
        `;
        
        // Add click event
        card.addEventListener('click', () => {
            window.location.href = `detail.html?id=${movie.id}`;
        });
        
        return card;
    }

    // Render featured movies
    renderFeaturedMovies(movies) {
        if (!this.featuredContainer) return;
        
        this.featuredContainer.innerHTML = '';
        movies.forEach(movie => {
            const movieCard = this.createMovieCard(movie);
            this.featuredContainer.appendChild(movieCard);
        });
    }

    // Render similar movies
    renderSimilarMovies(movies) {
        if (!this.similarContainer) return;
        
        this.similarContainer.innerHTML = '';
        movies.forEach(movie => {
            const movieCard = this.createMovieCard(movie);
            this.similarContainer.appendChild(movieCard);
        });
    }

    // Render pagination
    renderPagination(totalItems, currentPage, itemsPerPage) {
        const paginationContainer = document.getElementById('pagination');
        if (!paginationContainer) return;
        
        const totalPages = Math.ceil(totalItems / itemsPerPage);
        
        // Clear previous pagination
        paginationContainer.innerHTML = '';
        
        // Don't render pagination if only one page
        if (totalPages <= 1) return;
        
        // Previous button
        const prevButton = document.createElement('button');
        prevButton.textContent = '← Previous';
        prevButton.className = 'page-btn';
        prevButton.disabled = currentPage === 1;
        prevButton.addEventListener('click', () => {
            if (currentPage > 1) {
                window.dispatchEvent(new CustomEvent('pageChange', {
                    detail: { page: currentPage - 1 }
                }));
            }
        });
        paginationContainer.appendChild(prevButton);
        
        // Page numbers
        for (let i = 1; i <= totalPages; i++) {
            const pageButton = document.createElement('button');
            pageButton.textContent = i;
            pageButton.className = `page-btn ${i === currentPage ? 'active' : ''}`;
            pageButton.addEventListener('click', () => {
                window.dispatchEvent(new CustomEvent('pageChange', {
                    detail: { page: i }
                }));
            });
            paginationContainer.appendChild(pageButton);
        }
        
        // Next button
        const nextButton = document.createElement('button');
        nextButton.textContent = 'Next →';
        nextButton.className = 'page-btn';
        nextButton.disabled = currentPage === totalPages;
        nextButton.addEventListener('click', () => {
            if (currentPage < totalPages) {
                window.dispatchEvent(new CustomEvent('pageChange', {
                    detail: { page: currentPage + 1 }
                }));
            }
        });
        paginationContainer.appendChild(nextButton);
    }

    // Render movie details
    renderMovieDetails(movie) {
        document.getElementById('movie-title').textContent = movie.title;
        document.getElementById('movie-year').textContent = movie.year;
        document.getElementById('movie-rating').textContent = `★ ${movie.rating}`;
        document.getElementById('movie-genre').textContent = movie.genre;
        document.getElementById('movie-director').textContent = movie.director;
        document.getElementById('movie-cast').textContent = movie.cast.join(', ');
        document.getElementById('movie-duration').textContent = movie.getFormattedDuration();
        document.getElementById('movie-description').textContent = movie.description;
        document.getElementById('movie-review').textContent = movie.review;
        
        // Set poster image
        const poster = document.getElementById('poster-placeholder');
        if (poster) {
            const imageUrl = movie.getImageUrl();
            poster.innerHTML = `<img src="${imageUrl}" alt="${movie.title}" class="movie-poster-detail" onerror="this.src='https://via.placeholder.com/400x600/2c3e50/ffffff?text=${encodeURIComponent(movie.getInitials())}'">`;
        }
    }

    // Update statistics display
    updateStatistics(stats) {
        document.getElementById('total-movies').textContent = stats.totalMovies;
        document.getElementById('total-genres').textContent = stats.totalGenres;
        document.getElementById('avg-rating').textContent = stats.avgRating;
    }

    // Populate filter dropdowns
    populateFilterDropdowns(movieCollection) {
        const genreFilter = document.getElementById('genre-filter');
        const yearFilter = document.getElementById('year-filter');
        
        if (genreFilter) {
            const genres = movieCollection.getAllGenres();
            genres.forEach(genre => {
                const option = document.createElement('option');
                option.value = genre;
                option.textContent = genre;
                genreFilter.appendChild(option);
            });
        }
        
        if (yearFilter) {
            const years = movieCollection.getAllYears();
            years.forEach(year => {
                const option = document.createElement('option');
                option.value = year;
                option.textContent = year;
                yearFilter.appendChild(option);
            });
        }
    }

    // Show loading state
    showLoading(containerId) {
        const container = document.getElementById(containerId);
        if (container) {
            container.innerHTML = '<div class="loading">Loading movies...</div>';
        }
    }

    // Show error state
    showError(containerId, message) {
        const container = document.getElementById(containerId);
        if (container) {
            container.innerHTML = `<div class="error">${message}</div>`;
        }
    }
}