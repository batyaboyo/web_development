// DOM Elements
document.addEventListener('DOMContentLoaded', function() {
    // Custom Cursor
    const cursor = document.querySelector('.cursor');
    const cursorFollower = document.querySelector('.cursor-follower');
    
    if (cursor && cursorFollower) {
        document.addEventListener('mousemove', function(e) {
            cursor.style.left = e.clientX + 'px';
            cursor.style.top = e.clientY + 'px';
            
            setTimeout(function() {
                cursorFollower.style.left = e.clientX + 'px';
                cursorFollower.style.top = e.clientY + 'px';
            }, 100);
        });
        
        document.addEventListener('mousedown', function() {
            cursor.classList.add('active');
            cursorFollower.classList.add('active');
        });
        
        document.addEventListener('mouseup', function() {
            cursor.classList.remove('active');
            cursorFollower.classList.remove('active');
        });
        
        // Add active class when hovering over links and buttons
        const links = document.querySelectorAll('a, button, .menu-toggle, .card, .tab-btn, .faq-question');
        
        links.forEach(link => {
            link.addEventListener('mouseenter', () => {
                cursor.classList.add('active');
                cursorFollower.classList.add('active');
            });
            
            link.addEventListener('mouseleave', () => {
                cursor.classList.remove('active');
                cursorFollower.classList.remove('active');
            });
        });
    }
    
    // Header Scroll Effect
    const header = document.querySelector('header');
    
    window.addEventListener('scroll', function() {
        if (window.scrollY > 100) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });
    
    // Mobile Menu Toggle
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');
    
    if (menuToggle && navLinks) {
        menuToggle.addEventListener('click', function() {
            navLinks.classList.toggle('active');
            menuToggle.classList.toggle('active');
        });
        
        // Close menu when clicking on a link
        const navItems = document.querySelectorAll('.nav-links a');
        
        navItems.forEach(item => {
            item.addEventListener('click', () => {
                navLinks.classList.remove('active');
                menuToggle.classList.remove('active');
            });
        });
    }
    
    // Stats Counter Animation
    const statNumbers = document.querySelectorAll('.stat-number');
    
    function animateStats() {
        statNumbers.forEach(stat => {
            const target = parseInt(stat.getAttribute('data-target'));
            const duration = 2000; // Animation duration in milliseconds
            const step = target / (duration / 16); // 16ms is roughly one frame at 60fps
            let current = 0;
            
            const updateStat = () => {
                current += step;
                if (current < target) {
                    stat.textContent = Math.floor(current);
                    requestAnimationFrame(updateStat);
                } else {
                    stat.textContent = target;
                }
            };
            
            updateStat();
        });
    }
    
    // Use Intersection Observer to trigger counter animation when visible
    if (statNumbers.length > 0) {
        const statsSection = document.querySelector('.stats-section');
        
        if (statsSection) {
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        animateStats();
                        observer.unobserve(entry.target);
                    }
                });
            }, { threshold: 0.5 });
            
            observer.observe(statsSection);
        }
    }
    
    // Testimonial Carousel
    const testimonials = document.querySelectorAll('.testimonial');
    const dots = document.querySelectorAll('.dot');
    const prevBtn = document.querySelector('.prev-btn');
    const nextBtn = document.querySelector('.next-btn');
    
    if (testimonials.length > 0 && dots.length > 0) {
        let currentIndex = 0;
        
        function showTestimonial(index) {
            testimonials.forEach(testimonial => testimonial.classList.remove('active'));
            dots.forEach(dot => dot.classList.remove('active'));
            
            testimonials[index].classList.add('active');
            dots[index].classList.add('active');
            currentIndex = index;
        }
        
        function nextTestimonial() {
            currentIndex = (currentIndex + 1) % testimonials.length;
            showTestimonial(currentIndex);
        }
        
        function prevTestimonial() {
            currentIndex = (currentIndex - 1 + testimonials.length) % testimonials.length;
            showTestimonial(currentIndex);
        }
        
        // Event listeners for dots, prev and next buttons
        dots.forEach((dot, index) => {
            dot.addEventListener('click', () => showTestimonial(index));
        });
        
        if (prevBtn && nextBtn) {
            prevBtn.addEventListener('click', prevTestimonial);
            nextBtn.addEventListener('click', nextTestimonial);
        }
        
        // Auto slide every 5 seconds
        setInterval(nextTestimonial, 5000);
    }
    
    // Services Tab Navigation
    const tabButtons = document.querySelectorAll('.tab-btn');
    const serviceSections = document.querySelectorAll('.service-section');
    
    if (tabButtons.length > 0 && serviceSections.length > 0) {
        tabButtons.forEach(button => {
            button.addEventListener('click', () => {
                const target = button.getAttribute('data-target');
                
                // Update active tab
                tabButtons.forEach(btn => btn.classList.remove('active'));
                button.classList.add('active');
                
                // Show target section
                serviceSections.forEach(section => section.classList.remove('active'));
                document.getElementById(target).classList.add('active');
            });
        });
        
        // Check if URL has a hash and activate the corresponding tab
        if (window.location.hash) {
            const targetId = window.location.hash.substring(1);
            const targetTab = document.querySelector(`.tab-btn[data-target="${targetId}"]`);
            if (targetTab) {
                targetTab.click();
            }
        }
    }
    
    // FAQ Accordion
    const faqItems = document.querySelectorAll('.faq-item');
    
    if (faqItems.length > 0) {
        faqItems.forEach(item => {
            const question = item.querySelector('.faq-question');
            
            question.addEventListener('click', () => {
                const isActive = item.classList.contains('active');
                
                // Close all FAQs
                faqItems.forEach(faq => faq.classList.remove('active'));
                
                // Open clicked FAQ if it wasn't already open
                if (!isActive) {
                    item.classList.add('active');
                }
            });
        });
    }
    
    // Contact Form Submission
    const contactForm = document.getElementById('contactForm');
    const successMessage = document.getElementById('successMessage');
    const closeSuccessBtn = document.getElementById('closeSuccessMessage');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Simulate form submission
            setTimeout(() => {
                if (successMessage) {
                    successMessage.classList.add('active');
                }
                contactForm.reset();
            }, 1000);
        });
    }
    
    if (closeSuccessBtn && successMessage) {
        closeSuccessBtn.addEventListener('click', () => {
            successMessage.classList.remove('active');
        });
    }
    
    // Add fade-in animations to elements
    const fadeElements = document.querySelectorAll('.hero-content, .hero-image, .card, .about-content, .about-image, .service-feature');
    
    if (fadeElements.length > 0) {
        fadeElements.forEach((element, index) => {
            element.classList.add('fade-in');
            element.classList.add(`delay-${(index % 4) + 1}`);
        });
    }
});

// Disable custom cursor on touch devices
window.addEventListener('touchstart', function() {
    const cursor = document.querySelector('.cursor');
    const cursorFollower = document.querySelector('.cursor-follower');
    
    if (cursor && cursorFollower) {
        cursor.style.display = 'none';
        cursorFollower.style.display = 'none';
    }
});
