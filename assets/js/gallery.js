/*-------------------------------------------------
  Gallery JavaScript File
-------------------------------------------------*/

document.addEventListener('DOMContentLoaded', function() {
    // Gallery Filtering
    const filterButtons = document.querySelectorAll('.filter-btn');
    const galleryItems = document.querySelectorAll('.gallery-item');
    
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Remove active class from all buttons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            
            // Add active class to clicked button
            button.classList.add('active');
            
            const filter = button.getAttribute('data-filter');
            
            galleryItems.forEach(item => {
                if (filter === 'all') {
                    item.style.display = 'block';
                } else if (item.classList.contains(filter)) {
                    item.style.display = 'block';
                } else {
                    item.style.display = 'none';
                }
            });
        });
    });
    
    // Gallery Popup/Lightbox
    const galleryPopup = document.querySelector('.gallery-popup');
    const popupImage = galleryPopup.querySelector('.popup-image img');
    const popupTitle = galleryPopup.querySelector('.popup-details h3');
    const popupDescription = galleryPopup.querySelector('.popup-details p');
    const closeButton = galleryPopup.querySelector('.popup-close');
    const prevButton = galleryPopup.querySelector('.popup-prev');
    const nextButton = galleryPopup.querySelector('.popup-next');
    
    const galleryLinks = document.querySelectorAll('.gallery-zoom');
    let currentImageIndex = 0;
    let galleryImages = [];
    
    // Collect all gallery images info
    galleryLinks.forEach((link, index) => {
        const item = link.closest('.gallery-item');
        const img = item.querySelector('img');
        const title = item.querySelector('.overlay-content h3').textContent;
        const description = item.querySelector('.overlay-content p').textContent;
        
        galleryImages.push({
            src: link.getAttribute('href'),
            title: title,
            description: description
        });
        
        // Open popup when clicking on image
        link.addEventListener('click', (e) => {
            e.preventDefault();
            openPopup(index);
        });
    });
    
    function openPopup(index) {
        currentImageIndex = index;
        updatePopupContent();
        galleryPopup.classList.add('active');
        document.body.style.overflow = 'hidden'; // Prevent scrolling
    }
    
    function closePopup() {
        galleryPopup.classList.remove('active');
        document.body.style.overflow = ''; // Enable scrolling
    }
    
    function updatePopupContent() {
        const currentImage = galleryImages[currentImageIndex];
        popupImage.src = currentImage.src;
        popupTitle.textContent = currentImage.title;
        popupDescription.textContent = currentImage.description;
    }
    
    function nextImage() {
        currentImageIndex++;
        if (currentImageIndex >= galleryImages.length) {
            currentImageIndex = 0;
        }
        updatePopupContent();
    }
    
    function prevImage() {
        currentImageIndex--;
        if (currentImageIndex < 0) {
            currentImageIndex = galleryImages.length - 1;
        }
        updatePopupContent();
    }
    
    // Event listeners for popup navigation
    closeButton.addEventListener('click', closePopup);
    nextButton.addEventListener('click', nextImage);
    prevButton.addEventListener('click', prevImage);
    
    // Close popup when clicking outside the image
    galleryPopup.addEventListener('click', (e) => {
        if (e.target === galleryPopup) {
            closePopup();
        }
    });
    
    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
        if (!galleryPopup.classList.contains('active')) return;
        
        if (e.key === 'Escape') {
            closePopup();
        } else if (e.key === 'ArrowRight') {
            nextImage();
        } else if (e.key === 'ArrowLeft') {
            prevImage();
        }
    });
});
