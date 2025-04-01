document.addEventListener('DOMContentLoaded', function() {
    // Mobile Menu Toggle
    const hamburger = document.querySelector('.hamburger-menu');
    const navLinks = document.querySelector('.nav-links');
    
    if (hamburger) {
        hamburger.addEventListener('click', function() {
            hamburger.classList.toggle('active');
            navLinks.classList.toggle('active');
        });
    }
    
    // Close mobile menu when a link is clicked
    const navItems = document.querySelectorAll('.nav-links a');
    navItems.forEach(item => {
        item.addEventListener('click', function() {
            hamburger.classList.remove('active');
            navLinks.classList.remove('active');
        });
    });
    
    // Header scroll effect
    const header = document.querySelector('header');
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });
    
    // Testimonial slider
    let currentTestimonial = 0;
    const testimonials = document.querySelectorAll('.testimonial');
    const dots = document.querySelectorAll('.dot');
    
    if (dots.length > 0) {
        // Set up initial state
        showTestimonial(currentTestimonial);
        
        // Set up dot click events
        dots.forEach((dot, index) => {
            dot.addEventListener('click', () => {
                showTestimonial(index);
            });
        });
        
        // Auto-rotate testimonials
        setInterval(() => {
            currentTestimonial = (currentTestimonial + 1) % testimonials.length;
            showTestimonial(currentTestimonial);
        }, 6000);
    }
    
    function showTestimonial(index) {
        // Hide all testimonials
        testimonials.forEach(testimonial => {
            testimonial.style.display = 'none';
        });
        
        // Remove active class from all dots
        dots.forEach(dot => {
            dot.classList.remove('active');
        });
        
        // Show the selected testimonial and activate the corresponding dot
        if (testimonials[index]) {
            testimonials[index].style.display = 'block';
            dots[index].classList.add('active');
        }
    }
    
    // FAQ Accordion
    const faqItems = document.querySelectorAll('.faq-item');
    
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        
        question.addEventListener('click', () => {
            // Close all other FAQs
            faqItems.forEach(otherItem => {
                if (otherItem !== item) {
                    otherItem.classList.remove('active');
                }
            });
            
            // Toggle current FAQ
            item.classList.toggle('active');
        });
    });
    
    // Form submission
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(event) {
            event.preventDefault();
            
            // Simulate form submission
            const submitButton = contactForm.querySelector('.submit-button');
            const originalText = submitButton.textContent;
            
            submitButton.textContent = 'Sending...';
            submitButton.disabled = true;
            
            // Simulate an AJAX request
            setTimeout(() => {
                // Create success message
                const successMessage = document.createElement('div');
                successMessage.className = 'form-success';
                successMessage.style.padding = '1rem';
                successMessage.style.marginTop = '1rem';
                successMessage.style.backgroundColor = 'rgba(0, 229, 224, 0.1)';
                successMessage.style.borderRadius = '4px';
                successMessage.style.color = 'var(--primary)';
                successMessage.style.textAlign = 'center';
                successMessage.textContent = 'Your message has been sent successfully! We will get back to you soon.';
                
                // Insert success message after form
                contactForm.appendChild(successMessage);
                
                // Reset form
                contactForm.reset();
                
                // Reset button
                submitButton.textContent = originalText;
                submitButton.disabled = false;
                
                // Remove success message after some time
                setTimeout(() => {
                    successMessage.remove();
                }, 5000);
            }, 1500);
        });
    }
    
    // Animate elements on scroll
    const scrollElements = document.querySelectorAll('[data-aos]');
    
    const elementInView = (el, percentageScroll = 100) => {
        const elementTop = el.getBoundingClientRect().top;
        const elementHeight = el.offsetHeight;
        const windowHeight = window.innerHeight;
        
        return (
            elementTop <= windowHeight * (percentageScroll / 100) &&
            elementTop + elementHeight >= 0
        );
    };
    
    const displayScrollElement = (element) => {
        element.classList.add('aos-animate');
    };
    
    const hideScrollElement = (element) => {
        element.classList.remove('aos-animate');
    };
    
    const handleScrollAnimation = () => {
        scrollElements.forEach((el) => {
            if (elementInView(el, 85)) {
                displayScrollElement(el);
            } else {
                hideScrollElement(el);
            }
        });
    };
    
    // Add animation classes to elements
    scrollElements.forEach((el) => {
        el.classList.add('aos-init');
        el.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
        el.style.opacity = '0';
        
        if (el.dataset.aos === 'fade-up') {
            el.style.transform = 'translateY(50px)';
        } else if (el.dataset.aos === 'zoom-in') {
            el.style.transform = 'scale(0.9)';
        }
        
        // Add delay if specified
        if (el.dataset.aosDelay) {
            el.style.transitionDelay = `${parseInt(el.dataset.aosDelay)}ms`;
        }
    });
    
    window.addEventListener('scroll', () => {
        handleScrollAnimation();
    });
    
    // Trigger on initial load
    handleScrollAnimation();
    
    // Counter animation for stats
    const counters = document.querySelectorAll('.counter');
    const speed = 200;
    
    const animateCounter = () => {
        counters.forEach(counter => {
            if (elementInView(counter.parentElement, 80)) {
                const target = +counter.innerText.replace(/,/g, '').match(/\d+/)[0];
                const count = 0;
                const increment = Math.ceil(target / speed);
                
                if (!counter.classList.contains('animated')) {
                    counter.classList.add('animated');
                    
                    const updateCount = () => {
                        const current = +counter.innerText.replace(/,/g, '').match(/\d+/)[0];
                        if (current < target) {
                            counter.innerText = Math.min(current + increment, target).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",") + (counter.innerText.includes('+') ? '+' : '');
                            setTimeout(updateCount, 1);
                        } else {
                            counter.innerText = target.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",") + (counter.innerText.includes('+') ? '+' : '');
                        }
                    };
                    
                    updateCount();
                }
            }
        });
    };
    
    window.addEventListener('scroll', animateCounter);
    animateCounter(); // Initial check
});
