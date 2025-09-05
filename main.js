// Gallery functionality
class ImageGallery {
  constructor() {
    this.images = [];
    this.currentImageIndex = 0;
    this.currentFilter = 'all';
    
    this.init();
  }

  init() {
    this.createLightbox();
    this.bindEvents();
    this.loadImages();
    this.setActiveFilter('all');
  }

  // Create lightbox HTML structure
  createLightbox() {
    const lightbox = document.createElement('div');
    lightbox.className = 'lightbox';
    lightbox.innerHTML = `
      <div class="lightbox-content">
        <button class="lightbox-close">&times;</button>
        <button class="lightbox-nav lightbox-prev">&#8249;</button>
        <button class="lightbox-nav lightbox-next">&#8250;</button>
        <img src="" alt="">
        <div class="lightbox-caption"></div>
      </div>
    `;
    document.body.appendChild(lightbox);
    
    this.lightbox = lightbox;
    this.lightboxImg = lightbox.querySelector('img');
    this.lightboxCaption = lightbox.querySelector('.lightbox-caption');
  }

  // Bind all event listeners
  bindEvents() {
    // Filter buttons
    const filterButtons = document.querySelectorAll('.filter-buttons button');
    filterButtons.forEach(button => {
      button.addEventListener('click', (e) => {
        const filter = e.target.getAttribute('data-filter');
        this.filterImages(filter);
        this.setActiveFilter(filter);
      });
    });

    // Gallery images
    const figures = document.querySelectorAll('.gallery figure');
    figures.forEach((figure, index) => {
      figure.addEventListener('click', () => {
        this.openLightbox(index);
      });
    });

    // Lightbox controls
    this.lightbox.querySelector('.lightbox-close').addEventListener('click', () => {
      this.closeLightbox();
    });

    this.lightbox.querySelector('.lightbox-prev').addEventListener('click', () => {
      this.previousImage();
    });

    this.lightbox.querySelector('.lightbox-next').addEventListener('click', () => {
      this.nextImage();
    });

    // Close lightbox when clicking on background
    this.lightbox.addEventListener('click', (e) => {
      if (e.target === this.lightbox) {
        this.closeLightbox();
      }
    });

    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
      if (this.lightbox.classList.contains('active')) {
        switch(e.key) {
          case 'Escape':
            this.closeLightbox();
            break;
          case 'ArrowLeft':
            this.previousImage();
            break;
          case 'ArrowRight':
            this.nextImage();
            break;
        }
      }
    });

    // Handle window resize
    window.addEventListener('resize', () => {
      this.handleResize();
    });
  }

  // Load and process all images
  loadImages() {
    const figures = document.querySelectorAll('.gallery figure');
    this.images = Array.from(figures).map(figure => {
      const img = figure.querySelector('img');
      const caption = figure.querySelector('figcaption');
      const category = figure.getAttribute('data-category');
      
      // Add loading effect
      img.addEventListener('load', () => {
        img.classList.add('loaded');
      });
      
      return {
        src: img.src,
        alt: img.alt,
        caption: caption.textContent,
        category: category,
        element: figure
      };
    });
  }

  // Filter images by category
  filterImages(filter) {
    this.currentFilter = filter;
    const figures = document.querySelectorAll('.gallery figure');
    
    figures.forEach(figure => {
      const category = figure.getAttribute('data-category');
      
      if (filter === 'all' || category === filter) {
        figure.classList.remove('hidden');
        // Add animation delay for staggered effect
        setTimeout(() => {
          figure.style.opacity = '1';
          figure.style.transform = 'translateY(0)';
        }, Math.random() * 200);
      } else {
        figure.classList.add('hidden');
        figure.style.opacity = '0';
        figure.style.transform = 'translateY(20px)';
      }
    });

    // Update visible images array for lightbox navigation
    this.updateVisibleImages();
  }

  // Update the visible images array based on current filter
  updateVisibleImages() {
    if (this.currentFilter === 'all') {
      this.visibleImages = this.images;
    } else {
      this.visibleImages = this.images.filter(img => img.category === this.currentFilter);
    }
  }

  // Set active filter button
  setActiveFilter(filter) {
    const filterButtons = document.querySelectorAll('.filter-buttons button');
    filterButtons.forEach(button => {
      button.classList.remove('active');
      if (button.getAttribute('data-filter') === filter) {
        button.classList.add('active');
      }
    });
  }

  // Open lightbox with specific image
  openLightbox(imageIndex) {
    this.updateVisibleImages();
    
    // Find the correct index in visible images
    const clickedImage = this.images[imageIndex];
    const visibleIndex = this.visibleImages.findIndex(img => img.src === clickedImage.src);
    
    if (visibleIndex !== -1) {
      this.currentImageIndex = visibleIndex;
      this.showImage();
      this.lightbox.classList.add('active');
      document.body.style.overflow = 'hidden'; // Prevent background scrolling
    }
  }

  // Close lightbox
  closeLightbox() {
    this.lightbox.classList.remove('active');
    document.body.style.overflow = ''; // Restore scrolling
  }

  // Show current image in lightbox
  showImage() {
    if (this.visibleImages.length === 0) return;
    
    const currentImage = this.visibleImages[this.currentImageIndex];
    this.lightboxImg.src = currentImage.src;
    this.lightboxImg.alt = currentImage.alt;
    this.lightboxCaption.textContent = currentImage.caption;

    // Update navigation buttons visibility
    const prevBtn = this.lightbox.querySelector('.lightbox-prev');
    const nextBtn = this.lightbox.querySelector('.lightbox-next');
    
    prevBtn.style.display = this.visibleImages.length > 1 ? 'flex' : 'none';
    nextBtn.style.display = this.visibleImages.length > 1 ? 'flex' : 'none';

    // Add loading effect
    this.lightboxImg.style.opacity = '0';
    this.lightboxImg.addEventListener('load', () => {
      this.lightboxImg.style.opacity = '1';
    }, { once: true });
  }

  // Navigate to previous image
  previousImage() {
    if (this.visibleImages.length <= 1) return;
    
    this.currentImageIndex = this.currentImageIndex > 0 
      ? this.currentImageIndex - 1 
      : this.visibleImages.length - 1;
    
    this.showImage();
    this.addNavigationAnimation('prev');
  }

  // Navigate to next image
  nextImage() {
    if (this.visibleImages.length <= 1) return;
    
    this.currentImageIndex = this.currentImageIndex < this.visibleImages.length - 1 
      ? this.currentImageIndex + 1 
      : 0;
    
    this.showImage();
    this.addNavigationAnimation('next');
  }

  // Add smooth transition animation when navigating
  addNavigationAnimation(direction) {
    const content = this.lightbox.querySelector('.lightbox-content');
    content.style.transform = direction === 'next' ? 'translateX(50px)' : 'translateX(-50px)';
    content.style.opacity = '0.7';
    
    setTimeout(() => {
      content.style.transform = 'translateX(0)';
      content.style.opacity = '1';
    }, 100);
  }

  // Handle window resize
  handleResize() {
    // Adjust gallery layout if needed
    const gallery = document.querySelector('.gallery');
    const figures = gallery.querySelectorAll('figure:not(.hidden)');
    
    // Add staggered animation on resize
    figures.forEach((figure, index) => {
      figure.style.transition = `all 0.3s ease ${index * 0.05}s`;
    });
  }
}

// Additional utility functions
class GalleryUtils {
  // Lazy loading for better performance
  static initLazyLoading() {
    const images = document.querySelectorAll('img');
    
    if ('IntersectionObserver' in window) {
      const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const img = entry.target;
            img.src = img.dataset.src || img.src;
            img.classList.remove('lazy');
            observer.unobserve(img);
          }
        });
      });

      images.forEach(img => imageObserver.observe(img));
    }
  }

  // Add loading states
  static addLoadingStates() {
    const figures = document.querySelectorAll('.gallery figure');
    
    figures.forEach(figure => {
      const img = figure.querySelector('img');
      
      img.addEventListener('loadstart', () => {
        figure.classList.add('loading');
      });
      
      img.addEventListener('load', () => {
        figure.classList.remove('loading');
        figure.classList.add('loaded');
      });
      
      img.addEventListener('error', () => {
        figure.classList.remove('loading');
        figure.classList.add('error');
        console.warn(`Failed to load image: ${img.src}`);
      });
    });
  }

  // Add smooth scroll to top functionality
  static addScrollToTop() {
    const scrollBtn = document.createElement('button');
    scrollBtn.innerHTML = '↑';
    scrollBtn.className = 'scroll-to-top';
    scrollBtn.style.cssText = `
      position: fixed;
      bottom: 30px;
      right: 30px;
      width: 50px;
      height: 50px;
      border-radius: 50%;
      background: linear-gradient(45deg, #3498db, #2980b9);
      color: white;
      border: none;
      font-size: 1.5rem;
      cursor: pointer;
      opacity: 0;
      transition: all 0.3s ease;
      z-index: 999;
      box-shadow: 0 4px 15px rgba(52, 152, 219, 0.3);
    `;
    
    document.body.appendChild(scrollBtn);
    
    window.addEventListener('scroll', () => {
      if (window.pageYOffset > 300) {
        scrollBtn.style.opacity = '1';
        scrollBtn.style.transform = 'translateY(0)';
      } else {
        scrollBtn.style.opacity = '0';
        scrollBtn.style.transform = 'translateY(20px)';
      }
    });
    
    scrollBtn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }
}

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
  // Initialize main gallery
  new ImageGallery();
  
  // Initialize utility features
  GalleryUtils.addLoadingStates();
  GalleryUtils.addScrollToTop();
  
  // Add welcome animation
  const gallery = document.querySelector('.gallery');
  const figures = gallery.querySelectorAll('figure');
  
  figures.forEach((figure, index) => {
    figure.style.opacity = '0';
    figure.style.transform = 'translateY(30px)';
    
    setTimeout(() => {
      figure.style.transition = 'all 0.6s ease';
      figure.style.opacity = '1';
      figure.style.transform = 'translateY(0)';
    }, index * 100);
  });
  
  // Add header animation
  const header = document.querySelector('header');
  header.style.transform = 'translateY(-20px)';
  header.style.opacity = '0';
  
  setTimeout(() => {
    header.style.transition = 'all 0.8s ease';
    header.style.transform = 'translateY(0)';
    header.style.opacity = '1';
  }, 200);
});

// Performance optimization: Debounce resize events
function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

// Apply debounced resize handler
window.addEventListener('resize', debounce(() => {
  // Handle any resize-specific logic here
  console.log('Window resized');
}, 250));