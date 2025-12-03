// Movie Model - Represents a single movie
class Movie {
    constructor(id, title, director, year, genre, rating, duration, cast, description, review, image = null) {
        this.id = id;
        this.title = title;
        this.director = director;
        this.year = year;
        this.genre = genre;
        this.rating = rating;
        this.duration = duration;
        this.cast = cast || [];
        this.description = description;
        this.review = review;
        this.image = image;
    }
    // Get formatted duration string
    getFormattedDuration() {
        const hours = Math.floor(this.duration / 60);
        const minutes = this.duration % 60;
        return hours > 0 ? `${hours}h ${minutes}m` : `${minutes}m`;
    }
    // Get star rating display
    getStarRating() {
        return '★'.repeat(Math.floor(this.rating)) + '☆'.repeat(5 - Math.floor(this.rating));
    }
    // Check if movie matches search query
    matchesSearch(query) {
        const searchStr = query.toLowerCase();
        return (
            this.title.toLowerCase().includes(searchStr) ||
            this.director.toLowerCase().includes(searchStr) ||
            this.genre.toLowerCase().includes(searchStr) ||
            this.cast.some(actor => actor.toLowerCase().includes(searchStr))
        );
    }
    // Get movie initials for placeholder
    getInitials() {
        const words = this.title.split(' ');
        let initials = '';
        
        for (let word of words) {
            if (word.length > 0 && initials.length < 2) {
                initials += word[0].toUpperCase();
            }
        }
        
        return initials || 'MV';
    }
    // Get image URL - with fallback to placeholder
    getImageUrl() {
        if (this.image) {
            return this.image;
        }
        // Generate colored placeholder based on movie ID
        const colors = ['2c3e50', '3498db', 'e74c3c', '27ae60', 'f39c12', '9b59b6', '34495e', '1abc9c'];
        const color = colors[this.id % colors.length];
        const initials = this.getInitials();
        return `https://via.placeholder.com/300x400/${color}/ffffff?text=${encodeURIComponent(initials)}`;
    }
}