// assets/js/gallery.js
document.addEventListener('DOMContentLoaded', function() {
    // Gallery Filter
    const filterButtons = document.querySelectorAll('.gallery-filter .filter-btn');
    const galleryItems = document.querySelectorAll('.gallery-item');
    const emptyMessage = document.getElementById('gallery-empty-message');
    
    // Initialize all items visible
    function showAllItems() {
        galleryItems.forEach(item => {
            item.style.display = 'block';
        });
        if (emptyMessage) {
            emptyMessage.style.display = 'none';
        }
    }
    
    // Check if any items are visible
    function checkVisibleItems() {
        let visibleCount = 0;
        
        galleryItems.forEach(item => {
            if (item.style.display !== 'none') {
                visibleCount++;
            }
        });
        
        if (visibleCount === 0 && emptyMessage) {
            emptyMessage.style.display = 'block';
        } else if (emptyMessage) {
            emptyMessage.style.display = 'none';
        }
    }
    
    // Filter gallery by category
    function filterGallery(category) {
        galleryItems.forEach(item => {
            if (category === 'all' || item.dataset.category === category) {
                item.style.display = 'block';
            } else {
                item.style.display = 'none';
            }
        });
        
        checkVisibleItems();
    }
    
    // Set active filter button
    function setActiveButton(target) {
        filterButtons.forEach(btn => {
            btn.classList.remove('active');
        });
        target.classList.add('active');
    }
    
    // Filter button click event
    if (filterButtons.length > 0) {
        filterButtons.forEach(button => {
            button.addEventListener('click', function() {
                const category = this.dataset.filter;
                setActiveButton(this);
                filterGallery(category);
            });
        });
    }
    
    // Lightbox Gallery
    const lightbox = document.querySelector('.lightbox');
    const lightboxImage = document.getElementById('lightbox-image');
    const lightboxCaption = document.querySelector('.lightbox-caption');
    const lightboxClose = document.querySelector('.lightbox-close');
    const lightboxPrev = document.querySelector('.lightbox-prev');
    const lightboxNext = document.querySelector('.lightbox-next');
    const galleryZoomLinks = document.querySelectorAll('.gallery-zoom');
    
    if (lightbox && galleryZoomLinks.length > 0) {
        let currentImageIndex = 0;
        let visibleImages = [];
        
        // Function to open lightbox
        function openLightbox(index) {
            // Get all visible gallery items
            visibleImages = Array.from(galleryItems).filter(item => item.style.display !== 'none');
            
            // Set current image
            const imageElement = visibleImages[index].querySelector('img');
            const captionTitle = visibleImages[index].querySelector('.overlay-content h3').textContent;
            const captionText = visibleImages[index].querySelector('.overlay-content p').textContent;
            
            lightboxImage.src = imageElement.src;
            lightboxImage.alt = imageElement.alt;
            lightboxCaption.textContent = `${captionTitle} - ${captionText}`;
            
            // Show lightbox
            lightbox.classList.add('active');
            document.body.style.overflow = 'hidden';
            
            // Update current index
            currentImageIndex = index;
        }
        
        // Function to close lightbox
        function closeLightbox() {
            lightbox.classList.remove('active');
            document.body.style.overflow = '';
        }
        
        // Function to navigate to previous image
        function prevImage() {
            currentImageIndex = (currentImageIndex - 1 + visibleImages.length) % visibleImages.length;
            openLightbox(currentImageIndex);
        }
        
        // Function to navigate to next image
        function nextImage() {
            currentImageIndex = (currentImageIndex + 1) % visibleImages.length;
            openLightbox(currentImageIndex);
        }
        
        // Event listeners
        galleryZoomLinks.forEach((link, index) => {
            link.addEventListener('click', function(e) {
                e.preventDefault();
                
                // Get the index among visible images
                const visibleItems = Array.from(galleryItems).filter(item => item.style.display !== 'none');
                const visibleIndex = visibleItems.indexOf(this.closest('.gallery-item'));
                
                openLightbox(visibleIndex);
            });
        });
        
        // Close button event
        if (lightboxClose) {
            lightboxClose.addEventListener('click', closeLightbox);
        }
        
        // Navigation events
        if (lightboxPrev) {
            lightboxPrev.addEventListener('click', prevImage);
        }
        
        if (lightboxNext) {
            lightboxNext.addEventListener('click', nextImage);
        }
        
        // Keyboard navigation
        document.addEventListener('keydown', function(e) {
            if (!lightbox.classList.contains('active')) return;
            
            if (e.key === 'Escape') {
                closeLightbox();
            } else if (e.key === 'ArrowLeft') {
                prevImage();
            } else if (e.key === 'ArrowRight') {
                nextImage();
            }
        });
        
        // Close on click outside image
        lightbox.addEventListener('click', function(e) {
            if (e.target === lightbox) {
                closeLightbox();
            }
        });
    }
    
    // Video Modal
    const videoThumbnails = document.querySelectorAll('.play-button');
    const videoModal = document.querySelector('.video-modal');
    const videoPlayer = document.getElementById('video-player');
    const videoClose = document.querySelector('.video-close');
    
    if (videoThumbnails.length > 0 && videoModal) {
        // Function to open video modal
        function openVideoModal(videoId) {
            // Create video iframe placeholder
            videoPlayer.innerHTML = `<div class="video-placeholder">${videoId} video would play here</div>`;
            
            // Show modal
            videoModal.classList.add('active');
            document.body.style.overflow = 'hidden';
        }
        
        // Function to close video modal
        function closeVideoModal() {
            videoModal.classList.remove('active');
            videoPlayer.innerHTML = '';
            document.body.style.overflow = '';
        }
        
        // Event listeners
        videoThumbnails.forEach(thumbnail => {
            thumbnail.addEventListener('click', function() {
                const videoId = this.dataset.videoId;
                openVideoModal(videoId);
            });
        });
        
        // Close button event
        if (videoClose) {
            videoClose.addEventListener('click', closeVideoModal);
        }
        
        // Close on escape key
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape' && videoModal.classList.contains('active')) {
                closeVideoModal();
            }
        });
        
        // Close on click outside
        videoModal.addEventListener('click', function(e) {
            if (e.target === videoModal) {
                closeVideoModal();
            }
        });
    }
    
    // Initialize
    showAllItems();
});
