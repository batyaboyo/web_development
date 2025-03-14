// assets/js/contact.js
document.addEventListener('DOMContentLoaded', function() {
    // Contact Form Submission
    const contactForm = document.getElementById('contact-form');
    const formMessage = document.getElementById('form-message');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const name = document.getElementById('name').value.trim();
            const email = document.getElementById('email').value.trim();
            const subject = document.getElementById('subject').value.trim();
            const message = document.getElementById('message').value.trim();
            
            // Simple validation
            if (name === '' || email === '' || subject === '' || message === '') {
                formMessage.textContent = 'Please fill in all required fields.';
                formMessage.style.color = 'var(--error)';
                return;
            }
            
            // Simulate form submission
            formMessage.textContent = 'Thank you for your message! We will get back to you soon.';
            formMessage.style.color = 'var(--success)';
            
            // Reset form
            contactForm.reset();
            
            // Reset message after 5 seconds
            setTimeout(function() {
                formMessage.textContent = '';
            }, 5000);
        });
    }
    
    // Map Initialization Placeholder
    const mapContainer = document.getElementById('map');
    
    if (mapContainer) {
        mapContainer.innerHTML = `
            <div class="map-overlay">
                <p>Interactive map would be implemented here with the actual coordinates of the Pura Organic office in Kampala.</p>
                <p>For demonstration purposes, this is a placeholder.</p>
            </div>
        `;
    }
    
    // FAQ Toggle
    const faqItems = document.querySelectorAll('.faq-item');
    
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        
        question.addEventListener('click', function() {
            // Close other items
            faqItems.forEach(otherItem => {
                if (otherItem !== item) {
                    otherItem.classList.remove('active');
                    const otherIcon = otherItem.querySelector('.faq-toggle i');
                    otherIcon.className = 'fas fa-plus';
                }
            });
            
            // Toggle active class
            item.classList.toggle('active');
            
            // Change icon
            const icon = item.querySelector('.faq-toggle i');
            if (item.classList.contains('active')) {
                icon.className = 'fas fa-minus';
            } else {
                icon.className = 'fas fa-plus';
            }
        });
    });
});
