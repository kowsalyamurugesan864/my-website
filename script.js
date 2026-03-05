// BrightWeb Institute - Interaction Logic

document.addEventListener('DOMContentLoaded', () => {
    
    // --- Sticky Header ---
    const header = document.getElementById('header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // --- Mobile Menu Toggle ---
    const mobileToggle = document.getElementById('mobile-toggle');
    const navLinks = document.getElementById('nav-links');
    
    mobileToggle.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        const icon = mobileToggle.querySelector('i');
        icon.classList.toggle('fa-bars');
        icon.classList.toggle('fa-times');
    });

    // Close mobile menu when a link is clicked
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            const icon = mobileToggle.querySelector('i');
            icon.classList.add('fa-bars');
            icon.classList.remove('fa-times');
        });
    });

    // --- Counter Animation ---
    const counters = document.querySelectorAll('.counter');
    const speed = 200;

    const startCounters = () => {
        counters.forEach(counter => {
            const updateCount = () => {
                const target = +counter.getAttribute('data-target');
                const count = +counter.innerText;
                const inc = target / speed;

                if (count < target) {
                    counter.innerText = Math.ceil(count + inc);
                    setTimeout(updateCount, 1);
                } else {
                    counter.innerText = target;
                }
            };
            updateCount();
        });
    };

    // Intersection Observer for Counters
    const observerOptions = {
        threshold: 0.5
    };

    const counterObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                startCounters();
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    const placementsSection = document.getElementById('placements');
    if (placementsSection) {
        counterObserver.observe(placementsSection);
    }

    // --- Testimonial Slider ---
    let slideIndex = 1;
    const slides = document.querySelectorAll('.testimonial-slide');
    const dots = document.querySelectorAll('.dot');

    function showSlides(n) {
        if (n > slides.length) { slideIndex = 1; }
        if (n < 1) { slideIndex = slides.length; }
        
        slides.forEach(slide => slide.classList.remove('active'));
        dots.forEach(dot => dot.style.background = '#bbb');
        
        slides[slideIndex - 1].classList.add('active');
        dots[slideIndex - 1].style.background = '#0056b3';
    }

    // Global function for dot clicks
    window.currentSlide = (n) => {
        showSlides(slideIndex = n);
    };

    // Auto Advance
    setInterval(() => {
        slideIndex++;
        showSlides(slideIndex);
    }, 5000);

    // Initial call
    if (slides.length > 0) {
        showSlides(slideIndex);
    }

    // --- Contact Form Validation ---
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            let isValid = true;
            
            // Validation Logic
            const name = document.getElementById('name');
            const email = document.getElementById('email');
            const course = document.getElementById('course');
            const message = document.getElementById('message');
            
            const nameError = document.getElementById('nameError');
            const emailError = document.getElementById('emailError');
            const courseError = document.getElementById('courseError');
            const messageError = document.getElementById('messageError');
            const successMessage = document.getElementById('successMessage');

            // Reset errors
            [nameError, emailError, courseError, messageError].forEach(err => err.innerText = '');
            
            if (name.value.trim() === '') {
                nameError.innerText = 'Name is required';
                isValid = false;
            }
            
            if (email.value.trim() === '') {
                emailError.innerText = 'Email is required';
                isValid = false;
            } else if (!/^\S+@\S+\.\S+$/.test(email.value)) {
                emailError.innerText = 'Please enter a valid email';
                isValid = false;
            }
            
            if (course.value === '') {
                courseError.innerText = 'Please select a course';
                isValid = false;
            }
            
            if (message.value.trim() === '') {
                messageError.innerText = 'Message cannot be empty';
                isValid = false;
            }
            
            if (isValid) {
                // Mock Success
                successMessage.style.display = 'block';
                contactForm.reset();
                setTimeout(() => {
                    successMessage.style.display = 'none';
                }, 5000);
            }
        });
    }

    // --- Smooth Reveal Animation (Intersection Observer) ---
    const revealElements = document.querySelectorAll('.course-card, .about-info, .about-image, .contact-info, .contact-form');
    
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                revealObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    revealElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'all 0.8s ease-out';
        revealObserver.observe(el);
    });
});
