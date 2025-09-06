Image Gallery
A beautiful, responsive image gallery with filtering, lightbox functionality, and smooth animations. Built with vanilla HTML, CSS, and JavaScript.
  
Features
•	 Responsive Design: Works perfectly on desktop, tablet, and mobile devices
•	 Category Filtering: Filter images by Nature, Animals, Cities, or view All
•	 Lightbox Gallery: Click any image to view it in full-screen lightbox mode
•	 Keyboard Navigation: Navigate through images using arrow keys and ESC
•	 Smooth Animations: Beautiful hover effects and transitions throughout
•	 Lazy Loading: Optimized performance with intersection observer
•	 Scroll to Top: Convenient scroll-to-top button for better UX
•	 Touch Support: Full touch and swipe support for mobile devices
Technologies Used
•	HTML5: Semantic markup and structure
•	CSS3: Modern styling with Flexbox and Grid
•	JavaScript (ES6+): Interactive functionality and DOM manipulation
•	Google Fonts: Poppins font family for beautiful typography
 Project Structure
image-gallery/
│
├── index.html          # Main HTML file
├── styles.css          # CSS styles and animations
├── main.js             # JavaScript functionality
├── README.md           # Project documentation
│
└── images/             # Image assets folder
    ├── nature1.jpg
    ├── lion.jpg
    ├── newyork.jpg
    ├── montainlake.jpg
    ├── elephant.jpg
    ├── paris.jpg
    ├── forest.jpg
    ├── puppy.jpg
    ├── tokyo.jpg
    ├── flowers.jpg
    ├── cat.jpg
    └── algiers.jpg
 Installation & Setup
1.	Clone the repository
2.	git clone https://github.com/meriem-1342/image-gallery.git
3.	cd image-gallery
4.	Add your images
o	Create an images/ folder in the project root
o	Add your image files matching the names in index.html
o	Or update the image paths in index.html to match your file names
5.	Open in browser
o	Simply open index.html in your web browser
6.	View the gallery
o	Navigate to http://localhost:8000 in your browser
 Customization
Adding New Images
1.	Add your image file to the images/ folder
2.	Add a new <figure> element in index.html:
<figure data-category="your-category">
  <img src="images/your-image.jpg" alt="Description">
  <figcaption>Your Caption</figcaption>
</figure>
3.	Update the filter buttons if you're adding a new category
Adding New Categories
1.	Add a new filter button in the header:
<button data-filter="your-category">Your Category</button>
2.	Make sure your images have the corresponding data-category attribute
Styling Customization
The CSS is well-organized and easy to customize:
•	Colors: Update the color variables in the :root selector
•	Fonts: Change the Google Fonts import and font-family declarations
•	Layout: Modify the grid properties in .gallery
•	Animations: Adjust transition durations and easing functions
 Browser Support
•	 Chrome 60+
•	 Firefox 60+
•	 Safari 12+
•	 Edge 79+
•	 Mobile browsers (iOS Safari, Chrome Mobile)
 Key Features Explained
Lightbox Functionality
•	Click any image to open it in full-screen lightbox
•	Navigate between images using arrow keys or navigation buttons
•	Close with ESC key or clicking outside the image
•	Smooth fade-in animations and transitions
Filtering System
•	Filter images by category (Nature, Animals, Cities, All)
•	Smooth animations when switching between filters
•	Active filter button highlighting
•	Maintains image order within categories
Performance Optimizations
•	Lazy loading with Intersection Observer API
•	Debounced resize events to prevent excessive calculations
•	CSS animations using transform and opacity for better performance
•	Minimal DOM manipulations for smooth interactions
Mobile Experience
•	Responsive grid layout that adapts to screen size
•	Touch-friendly interface with proper touch targets
•	Optimized image sizes and loading
•	Swipe support in lightbox mode
 Acknowledgments
•	Font: Poppins from Google Fonts
•	Icons: Unicode symbols and custom CSS shapes
•	Inspiration: Modern web gallery patterns and UX best practices
 Contact
Brahimi Meriem - @meriem-1342 - bravozouzou@gmail.com
Project Link: https://github.com/meriem-1342/image-gallery
