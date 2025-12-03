# My Movie Collection Website
A personal movie collection website built with vanilla HTML, CSS, and JavaScript following MVC architecture.

### Required Features Implemented:
1. **Clear MVC Separation** - Model, View, Controller properly separated
2. **Custom Models** - Movie and MovieCollection classes
3. **Search Function** - Search movies by title, director, or genre
4. **Sort Function** - Sort by title, year, or rating (ascending/descending)
5. **Filter Function** - Filter by genre and release year
6. **Four HTML Pages** - Home, Movies, Detail, About
7. **Custom CSS** - No frameworks used, all custom styling
8. **Native JavaScript** - No libraries or frameworks

### Additional Features:
- Responsive design (mobile, tablet, desktop)
- Pagination for movie listings
- Statistics display on home page
- Similar movies recommendation
- Email contact links
- W3C validation links

## File Structure
my-movie-collection/
├── index.html # Home page
├── movies.html # Movies listing with search/sort/filter
├── detail.html # Movie details page
├── about.html # About page
├── css/
│ └── style.css # Custom CSS styles
├── js/
│ ├── models/ # Data models
│ │ ├── Movie.js
│ │ └── MovieCollection.js
│ ├── controllers/ # Controllers
│ │ ├── AppController.js
│ │ └── SearchController.js
│ └── views/ # Views
│ └── MovieView.js
└── README.md

## How to Run

1. Download all files into a folder
2. Open `index.html` in any modern web browser
3. No server required - runs entirely client-side

## Pages Overview

### 1. Home Page (`index.html`)
- Welcome message
- Featured movies showcase
- Quick statistics (total movies, genres, average rating)
- Navigation to other pages

### 2. Movies Page (`movies.html`)
- Complete movie listing
- Search functionality
- Sort options (title, year, rating)
- Filter options (genre, year)
- Pagination
- Click any movie to view details

### 3. Detail Page (`detail.html`)
- Complete movie information
- Director, cast, duration
- Plot summary and personal review
- Similar movies recommendations

### 4. About Page (`about.html`)
- Website purpose and features
- Technology stack information
- Contact details
- Validation links

## Technical Implementation

### MVC Architecture
- **Model**: `Movie.js`, `MovieCollection.js` - Handle data and business logic
- **View**: `MovieView.js` - Handle DOM manipulation and rendering
- **Controller**: `AppController.js`, `SearchController.js` - Handle user interactions and application flow

### Search Implementation
- Real-time text search across multiple fields
- Case-insensitive matching
- Combined with filtering and sorting

### CSS Features
- Custom color scheme using CSS variables
- Flexbox and CSS Grid for layouts
- Responsive design with media queries
- Custom animations and transitions
- No external frameworks or libraries

### JavaScript Features
- ES6+ classes and modules
- Event-driven programming
- Custom events for communication
- Error handling and validation

## Browser Compatibility
- Chrome 60+
- Firefox 55+
- Safari 11+
- Edge 79+

## Validation
All HTML pages include links to:
- W3C HTML Validator
- W3C CSS Validator

## Assessment Criteria Coverage

| Requirement | Implementation Status |
|-------------|----------------------|
| MVC Separation | ✅ Complete separation |
| Custom Models | ✅ 2+ custom model classes |
| Search Function | ✅ Full implementation |
| Sort Function | ✅ Multiple sort options |
| Filter Function | ✅ Genre and year filters |
| HTML Pages | ✅ 4 pages (Home + 3 additional) |
| Custom CSS | ✅ No frameworks used |
| Native JavaScript | ✅ No libraries used |
| Page Titles/Meta | ✅ All pages have proper meta tags |
| Validator Links | ✅ Included in footer |
| Email Link | ✅ Fictitious email in footer |

## Sample Data
The website includes 10 sample movies with details including:
- Title, director, year
- Genre, rating (0-10 scale)
- Duration, cast members
- Plot summary and personal review

## Video Demonstration
A video walkthrough demonstrating:
1. Website navigation
2. Search functionality
3. Sorting and filtering
4. MVC architecture explanation
5. Code structure overview

## Submission Package
The submission includes:
1. All HTML, CSS, and JavaScript files
2. Project report (this document)
3. Video demonstration link/URL