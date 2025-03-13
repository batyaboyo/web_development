/*-------------------------------------------------
  Contact Page JavaScript File
-------------------------------------------------*/

document.addEventListener('DOMContentLoaded', function() {
    // Contact Form Validation and Submission
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form fields
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const phone = document.getElementById('phone').value;
            const company = document.getElementById('company').value;
            const subject = document.getElementById('subject').value;
            const message = document.getElementById('message').value;
            const requestSample = document.getElementById('sample').checked;
            const subscribeNewsletter = document.getElementById('newsletter').checked;
            
            // Basic validation
            if (!name || !email || !subject || !message) {
                showFormError('Please fill in all required fields');
                return;
            }
            
            // Email validation
            if (!isValidEmail(email)) {
                showFormError('Please enter a valid email address');
                return;
            }
            
            // Prepare form data (in a real application, this would be sent to a server)
            const formData = {
                name,
                email,
                phone,
                company,
                subject,
                message,
                requestSample,
                subscribeNewsletter
            };
            
            // Simulate form submission
            submitForm(formData);
        });
    }
    
    // Inquiry Type Selection
    const inquiryLinks = document.querySelectorAll('.inquiry-link');
    
    inquiryLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const subject = this.getAttribute('data-subject');
            const subjectField = document.getElementById('subject');
            
            if (subjectField) {
                subjectField.value = subject;
                
                // Scroll to contact form
                const contactForm = document.querySelector('.contact-form');
                contactForm.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });
    
    // Helper Functions
    function isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }
    
    function showFormError(message) {
        // In a real application, you would show an error message on the form
        alert(message);
    }
    
    function submitForm(formData) {
        // Get the submit button
        const submitBtn = contactForm.querySelector('button[type="submit"]');
        const originalText = submitBtn.textContent;
        
        // Disable button and show loading state
        submitBtn.disabled = true;
        submitBtn.textContent = 'Sending...';
        
        // In a real application, you would make an API call to submit the form
        // For this demo, we'll simulate a successful submission after a delay
        setTimeout(() => {
            // Show success message
            alert('Thank you for your message! We will get back to you soon.');
            
            // Reset form
            contactForm.reset();
            
            // Restore button
            submitBtn.disabled = false;
            submitBtn.textContent = originalText;
        }, 1500);
    }
    
    // Google Map Integration (Placeholder)
    // In a real implementation, you would initialize Google Maps here
    
    function initMap() {
        // This would be replaced with actual Google Maps initialization
        console.log('Map would be initialized here in a real implementation');
    }
    
    // If we had a real map API key, we would call initMap()
    // initMap();
});
